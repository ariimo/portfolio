import thumbnail from "../../assets/project-edge-moe.png";
import type {Project} from "../types";

// Only listed on /nws. Figures are labelled by how they were obtained:
// board measurement, Mac measurement, prediction from the cost model, or not done yet.
export const edgeMoeRuntime: Project = {
  title: "Edge MoE Runtime",
  category: "project",
  description: "필요한 expert만 저장장치에서 읽어, 8GB 엣지 보드에서 모델보다 작은 메모리로 MoE 언어 모델을 추론하는 런타임",
  highlight: "C++ · llama.cpp | 비용 모델 오차 3.4% 이내 · 처리량 3.2배(예측)",
  image: thumbnail,
  role: "2인 팀 · 성능 측정 · 시뮬레이터 · 추론 통합",
  period: "Oct. 2026 –",
  stack: ["C++17", "Python", "llama.cpp", "GGUF", "io_uring", "Orange Pi 5", "cgroup v2", "fio", "RKNN"],
  sections: [
    {
      title: "문제와 해결",
      blocks: [
        {
          type: "text",
          text: "휴대폰급 엣지 SoC(Orange Pi 5, 8GB)에서 **모델보다 작은 메모리 예산으로 MoE 언어 모델을 추론하는 런타임**을 만들고 있습니다. 필요한 expert만 저장장치에서 읽어 와 추론하는 방식입니다. 작은 OLMoE-1B-7B로 정책을 설계하고 검증한 뒤, 더 큰 Qwen3-30B-A3B에서 같은 방식이 통하는지 확인하는 것이 목표입니다.",
        },
        {
          type: "text",
          text: "개발 모델인 OLMoE(약 3.9 GiB)는 보드 메모리에 들어가는 크기라서, cgroup으로 메모리 예산을 512~3072 MiB로 제한해 실험했습니다.",
        },
        {type: "heading", text: "보드 측정으로 병목이 NVMe에서 DRAM으로 읽는 시간임을 확인했습니다"},
        {
          type: "text",
          text: "llama.cpp 기본 방식(mmap + page cache)에서 메모리 예산만 바꿔 쟀습니다. 연산은 같은데 읽기량이 늘수록 처리량이 최대 약 50배 떨어졌습니다.",
        },
        {
          type: "table",
          columns: ["메모리 예산", "토큰당 NVMe 읽기량", "처리량"],
          rows: [
            ["제한 없음", "—", "19.22 tok/s"],
            ["2048 MiB", "173 MiB", "1.98 tok/s"],
            ["512 MiB", "1,007 MiB", "0.38 tok/s"],
          ],
          caption: "보드 실측, OLMoE-1B-7B Q4_K_M",
        },
        {
          type: "list",
          items: [
            "**토큰 시간의 약 89%가 읽기:** '연산 + 읽기'로 나눈 비용 모델이 네 예산 모두에서 실측과 3.4% 안으로 맞았고, 2048 MiB에서는 연산 52 ms, 읽기 약 436 ms였습니다.",
            "**읽기가 연산보다 6배 비쌈:** expert 하나를 읽는 데 9.15 ms, MoE 레이어 하나를 계산하는 데 1.50 ms가 걸렸습니다.",
            "**요청 수가 아니라 대역폭이 병목:** 큐 깊이나 배치를 바꿔도 차이가 1% 미만이었고, 2비트로 줄이면 연산 시간은 그대로인데 읽는 양은 0.58배가 됐습니다.",
          ],
        },
        {type: "text", text: "`토큰 시간 = 계산 시간 + 읽기 시간`"},
        {type: "text", text: "`= 52 ms + (토큰당 읽기량 ÷ expert 크기) × expert 하나 읽는 시간`"},
        {
          type: "takeaway",
          text: "줄여야 할 것은 **읽는 바이트 수**입니다. 이 결론이 정책 설계의 출발점이 됐습니다.",
        },
      ],
    },
    {
      title: "방법과 구조",
      blocks: [
        {
          type: "callout",
          label: "수치 표기 규칙",
          muted: true,
          text: "**보드 실측**은 Orange Pi 5에서 잰 값, **Mac 실측**은 개발 Mac에서 실제 모델로 잰 값, **예측**은 보드에서 검증한 비용 모델로 계산한 값입니다. 아직 하지 않은 일은 따로 표시했습니다.",
        },
        {type: "text", text: "정책은 감으로 정하지 않고, 보드 측정과 시뮬레이션으로 골랐습니다."},
        {
          type: "flow",
          stages: [
            {
              steps: [{name: "보드 측정"}, {name: "비용 모델"}, {name: "trace 수집과 시뮬레이터"}],
            },
            {
              steps: [{name: "품질 평가"}, {name: "런타임 구현"}, {name: "보드 검증"}],
            },
          ],
        },
        {
          type: "list",
          items: [
            "6개 출처(영어·한국어 대화, 코드, 수학, 영어·한국어 문서)의 프롬프트 1,200개로 routing trace를 수집했습니다.",
            "출력이 바뀌지 않는 정책(캐시 축출, 용량 배분, prefetch)은 trace를 재생하는 Python 시뮬레이터로 비교했습니다.",
            "출력이 바뀌는 정책(양자화, routing, miss 처리)은 llama.cpp에 hook을 걸어 실제 모델을 돌리며 품질을 쟀습니다.",
            "논문 8편의 기법을 원문에서 확인해 옵션으로 넣고, 미래를 아는 오라클을 상한으로 두어 남은 여지를 쟀습니다.",
          ],
        },
        {type: "heading", text: "토큰 하나가 MoE 레이어를 지나는 경로"},
        {
          type: "flow",
          stages: [
            {
              label: "expert 선택",
              steps: [
                {name: "router", detail: "expert 8개 선택"},
                {name: "routing 보정", detail: "필요하면 캐시에 있는 expert로 교체"},
                {name: "슬롯 캐시 조회"},
              ],
            },
            {
              via: "조회 결과",
              parallel: true,
              steps: [
                {name: "hit", detail: "바로 계산 (준비된 expert부터)"},
                {name: "miss", detail: "NVMe에서 읽기 → 슬롯에 적재 → 계산"},
              ],
            },
          ],
          caption: "prefetch를 켜면 2레이어 앞 출력으로 다음 expert를 예측해, 이 경로와 별도로 미리 읽어 둡니다.",
        },
        {type: "heading", text: "7개 정책 축과 선택"},
        {
          type: "table",
          columns: ["축", "무엇을 정하나", "비교한 옵션", "선택"],
          rows: [
            [
              "캐시 축출",
              "캐시가 꽉 찼을 때 무엇을 내보낼지",
              "LRU, 감쇠 LFU, ARC, 논문 기반 기법 등 10개 (오라클 상한 포함)",
              "감쇠 LFU (decay 0.99)",
            ],
            [
              "용량 배분",
              "레이어마다 캐시를 얼마나 나눌지",
              "공용 풀, 균등 배분, 활성 분포 기반, miss 곡선 기반 등 7개 (오라클 포함)",
              "miss 곡선 기반 DP 배분 (작은 예산은 활성 분포 기반)",
            ],
            [
              "양자화",
              "expert를 몇 비트로 저장할지",
              "4비트(기준), 3비트, 2비트, expert 단위 혼합, 레이어 단위 혼합",
              "3비트 (속도 우선), 4비트 + imatrix (품질 우선 대안)",
            ],
            [
              "Prefetch 예측",
              "다음 expert를 무엇으로 맞힐지",
              "앞 토큰, 1~2레이어 앞 hidden state, 레이어 간 전이 통계, 오라클",
              "2레이어 앞 출력으로 예측",
            ],
            [
              "Prefetch 제어",
              "예측한 것 중 언제 미리 읽을지",
              "전부 발행, 신뢰도 임계값, 도착 시각 기준, 대역폭 예산",
              "제때 읽기 시작할 수 있을 때만 발행",
            ],
            [
              "Routing",
              "router의 선택을 캐시 쪽으로 바꿀지",
              "원래 routing, 캐시 우선 가중, 경계 expert 교체, 순위 제한",
              "점수 차이 δ 이내면 캐시에 있는 expert로 교체 (δ 0.005)",
            ],
            [
              "Miss 처리",
              "캐시에 없을 때 기다릴지, 대체할지",
              "기다림, 건너뛰기, 저비트 사본, 차순위·유사 expert로 대체 등 7개",
              "기다림",
            ],
          ],
        },
        {
          type: "text",
          text: "prefetch는 이득이 작아 옵션으로 두었고(기본 꺼짐), 준비된 expert부터 계산하는 실행 순서를 추가했습니다.",
        },
      ],
    },
    {
      title: "엔지니어링 과제",
      blocks: [
        {type: "heading", text: "Challenge 1. 연산 장치를 측정으로 고르기"},
        {
          type: "text",
          text: "NPU와 GPU도 보드에서 직접 재 봤습니다. NPU는 혼합 정밀도 타입이 모두 생성 단계에서 실패했고, 코어 3개로 expert를 나눠도 decode에서는 CPU보다 약 2배 느렸습니다. GPU는 모델 전체를 올려도 decode가 CPU의 0.61배, prefill은 0.15~0.40배였습니다. 그래서 연산은 CPU에 두고, 병목인 읽기량을 줄이는 데 집중했습니다.",
        },
        {
          type: "text",
          text: "NPU는 prefill에서 CPU보다 빠를 가능성이 있었지만, 스트리밍한 expert를 NPU 형식으로 변환하는 비용이 커서 한계점으로 남겼습니다.",
        },

        {type: "heading", text: "Challenge 2. 속도와 품질의 맞교환"},
        {
          type: "text",
          text: "3비트 양자화에 캐시 쪽 routing을 더한 구성은 기준 모델 대비 처리량이 3.31 → 10.57 tok/s(예측)로 올랐지만, perplexity는 +3.44%(Mac 실측) 나빠졌습니다. 작업 점수는 MMLU 1,000문항 −0.3 ± 1.2%p, GSM8K 250문항 −0.4 ± 2.6%p로 측정 오차 안이었습니다.",
        },
        {
          type: "text",
          text: "2비트는 perplexity +24.5%로 탈락시켰습니다. 팀 논의 끝에 3비트를 기본 후보로, 4비트 + imatrix(perplexity −1.38%)를 품질 우선 대안으로 두고 둘 다 보드에서 판정하기로 했습니다.",
        },

        {type: "heading", text: "Challenge 3. 기준선과 시뮬레이터의 읽기량이 어긋났을 때"},
        {
          type: "text",
          text: "시뮬레이터에 넣는 trace가 맞는지 확인하려고, 보드 측정과 같은 토큰열을 재생했습니다. 2048 MiB 이하에서 시뮬레이터의 읽기량이 실측의 0.46~0.70배로 나왔고, 512 MiB에서는 미리 정한 의심 기준(2배 차이)을 넘었습니다.",
        },
        {
          type: "text",
          text: "예산별로 나눠 보니 3072 MiB에서는 14% 안에서 맞았고, 1024 MiB의 실측 읽기량은 토큰이 쓰는 expert 128개를 전부 읽는 양과 같았습니다. 즉 trace가 아니라 llama.cpp의 page cache가 expert를 거의 재사용하지 못한 것이 원인이었고, 이것이 expert 단위 캐시를 직접 만들 근거가 됐습니다.",
        },
        {
          type: "text",
          text: "작은 예산에서의 시뮬레이터 정확도는 런타임 보드 실측으로 확인할 예정입니다.",
        },
      ],
    },
    {
      title: "결과와 기여",
      blocks: [
        {
          type: "stats",
          items: [
            {value: "≤ 3.4%", label: "비용 모델 오차 (보드 실측과 비교)"},
            {value: "3.2배", label: "처리량 3.31 → 10.57 tok/s, 기준 모델 대비 (예측)"},
            {value: "+3.44%", label: "perplexity (Mac 실측)"},
            {value: "7개 · 8편", label: "정책 축 · 비교한 논문"},
          ],
        },
        {type: "heading", text: "검증 상태"},
        {
          type: "table",
          columns: ["구분", "항목"],
          rows: [
            ["보드 실측", "병목 측정, 비용 모델 검증(llama.cpp 기준선), NPU·GPU 비교"],
            ["Mac 실측", "perplexity, MMLU, GSM8K, prefetch 결정의 참조 구현 대조"],
            ["예측", "정책 조합의 처리량"],
            ["아직 안 함", "런타임의 보드 실측과 배포 구성 확정, Qwen3-30B-A3B 확장"],
          ],
        },
        {type: "heading", text: "기여"},
        {
          type: "list",
          items: [
            "**본인:** 보드 성능 측정과 비용 모델, routing trace 수집과 정책 시뮬레이터, 품질 평가와 정책 결정, llama.cpp에 expert 스트리밍 경로 연결(native routing + 기다림), prefetch 참조 대조와 테스트, 보드 실험 도구(측정 확장, ablation 실행기)",
            "**팀원 담당:** Phase 2 런타임 명세와 설계 문서, 슬롯 캐시와 로더, 축출·routing·실행 순서·prefetch 정책 구현, 첫 보드 벤치마크",
          ],
        },
        {
          type: "text",
          text: "**다음 단계:** 보드에서 정책을 하나씩 켜며 처리량과 품질을 실측해 예측과 대조하고 배포 구성을 확정한 뒤, Qwen3-30B-A3B(17.35 GiB, 예산 5 GiB)로 확장할 예정입니다.",
        },
      ],
    },
  ],
};
