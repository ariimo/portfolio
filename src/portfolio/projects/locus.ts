import thumbnail from "../../assets/project-locus.png";
import desktopSearch from "../../assets/locus/desktop-search.jpg";
import duckComment1 from "../../assets/locus/duck-comment-1.jpg";
import duckComment2 from "../../assets/locus/duck-comment-2.jpg";
import duckWalk from "../../assets/locus/duck-walk.jpg";
import homeMap from "../../assets/locus/home-map.jpg";
import infraArchitecture from "../../assets/locus/infra-architecture.jpg";
import linkManage from "../../assets/locus/link-manage.jpg";
import linkPick from "../../assets/locus/link-pick.jpg";
import linkResult from "../../assets/locus/link-result.jpg";
import recordDetail from "../../assets/locus/record-detail.jpg";
import writeForm from "../../assets/locus/write-form.jpg";
import type {Project} from "../types";

export const locus: Project = {
  title: "Locus",
  category: "project",
  description: "생각이 태어난 장소를 기억하고, 그 생각으로 다시 돌아가게 돕는 공간 기반 기록 서비스",
  highlight: "Elasticsearch 검색 API · Outbox 동기화 | 30만 건 부하 테스트 p95 7ms",
  image: thumbnail,
  role: "Naver Boost Camp 10 · 해핑팀 5인 · Backend · Infrastructure",
  period: "Aug. 2025 – Feb. 2026",
  stack: [
    "TypeScript",
    "NestJS",
    "Prisma",
    "PostgreSQL",
    "Elasticsearch",
    "RabbitMQ",
    "Redis",
    "React",
    "Vite",
    "Docker",
    "Nginx",
    "GitHub Actions",
    "Naver Cloud Platform",
  ],
  links: [{label: "GitHub", href: "https://github.com/ariimo/web06-locus"}],
  sections: [
    {
      title: "문제와 해결",
      blocks: [
        {
          type: "text",
          text: "메모 앱에 기록한 생각은 시간이 지나면 쉽게 잊힙니다. 기록을 남긴 당시의 **장소와 맥락**이 사라지기 때문입니다.",
        },
        {
          type: "text",
          text: "Locus는 텍스트, 사진, 태그와 위치 정보를 하나의 기록으로 저장하고, 지도 위에서 과거의 기록을 다시 발견할 수 있도록 하는 위치 기반 기록 서비스입니다.",
        },
        {
          type: "text",
          text: "백엔드와 인프라를 담당하며 검색 시스템, 비동기 데이터 동기화, AI 기능 및 운영 환경을 설계 및 구현했습니다.",
        },
      ],
    },
    {
      title: "핵심 기능",
      blocks: [
        {type: "heading", text: "1. 위치 기반 기록 및 지도 서비스 (팀원 담당)"},
        {
          type: "list",
          items: [
            "현재 위치와 기록 위치를 지도 위에 핀으로 표시하고, 밀집된 기록은 클러스터링",
            "텍스트, 사진, 태그 및 좌표를 하나의 기록으로 관리",
            "지도에서 직접 기록을 생성하거나 장소 검색을 통해 위치 지정",
          ],
        },
        {
          type: "images",
          items: [
            {src: homeMap, alt: "지도 홈 화면", caption: "지도 홈"},
            {src: writeForm, alt: "기록 작성 화면", caption: "기록 작성"},
            {src: recordDetail, alt: "기록 상세 화면", caption: "기록 상세"},
          ],
        },
        {
          type: "text",
          text: "두 기록을 연결하면 지도 위에 관계가 선으로 그려집니다. “같은 자리, 다른 날의 두 생각”을 이어 사유의 흐름을 시각화합니다.",
        },
        {
          type: "images",
          items: [
            {src: linkPick, alt: "연결할 기록 선택 화면", caption: "출발·도착 기록 선택"},
            {src: linkResult, alt: "지도 위에 연결선이 그려진 화면", caption: "지도 위 연결선"},
            {src: linkManage, alt: "연결 관리 화면", caption: "연결 관리"},
          ],
        },

        {type: "heading", text: "2. 키워드 기반 기록 검색 API"},
        {
          type: "text",
          text: "Elasticsearch를 활용해 제목, 본문, 태그, 장소명을 대상으로 검색하고 다양한 조건으로 필터링하는 API를 구현했습니다.",
        },
        {
          type: "flow",
          stages: [
            {
              label: "색인 동기화 (비동기)",
              steps: [
                {name: "기록 생성·수정·삭제", detail: "같은 트랜잭션에서 Outbox 저장"},
                {name: "Publisher", detail: "5초마다 대기 이벤트 발행"},
                {name: "RabbitMQ"},
                {name: "RecordSyncConsumer", detail: "Outbox ID를 문서 버전으로 사용"},
              ],
            },
            {
              via: "색인",
              steps: [{name: "Elasticsearch", detail: "더 낮은 버전의 쓰기는 거절"}],
            },
            {
              label: "검색 요청",
              note: "GET /records/search",
              dark: true,
              via: "조회",
              steps: [
                {name: "Query DSL", detail: "multi_match + 필드 가중치"},
                {name: "필터", detail: "userId · 태그 · 사진 · 즐겨찾기"},
                {name: "정렬", detail: "즐겨찾기 → 관련도 → recordId"},
                {name: "커서 응답", detail: "size+1 조회 · search_after"},
              ],
            },
          ],
          caption: "색인은 이벤트로 비동기 반영해 검색 엔진 장애가 기록 저장에 영향을 주지 않고, 검색 요청은 Elasticsearch만 읽습니다.",
        },
        {
          type: "bars",
          title: "필드별 가중치 (multi_match boost)",
          items: [
            {label: "title", value: 10},
            {label: "tags", value: 5},
            {label: "locationName", value: 3},
            {label: "content", value: 2},
          ],
          caption: "제목에 걸린 기록이 본문에만 걸린 기록보다 위에 오도록 필드마다 가중치를 다르게 두었습니다.",
        },
        {
          type: "list",
          items: [
            "**필터**: 태그, 사진 유무, 즐겨찾기로 결과를 좁힙니다.",
            "**안정적인 정렬**: 즐겨찾기 → 관련도 → `recordId` 순입니다. `recordId`를 마지막 키로 두어 동점에서도 정렬이 안정적입니다.",
            "**Cursor Pagination**: `search_after` 값을 Base64로 인코딩한 커서를 사용하고, `size+1`건을 조회해 다음 페이지 유무를 판단합니다.",
            "**사용자 데이터 격리**: 모든 검색 쿼리에 `userId` 필터를 적용해 타인의 기록이 검색되지 않습니다.",
            "**문서화와 테스트**: 요청/응답 DTO, 에러 코드, Swagger 문서를 정리하고 검색 로직을 단위 테스트(Jest)로 검증했습니다.",
          ],
        },
        {
          type: "images",
          items: [{src: desktopSearch, alt: "데스크톱에서 기록을 검색한 화면"}],
          caption: "데스크톱 검색 화면. 검색 결과 목록과 지도 핀이 한 화면에 나란히 보입니다.",
        },

        {type: "heading", text: "3. AI 오리 코멘트"},
        {
          type: "text",
          text: "최근 기록의 맥락을 바탕으로 마스코트 오리가 **개인화된 츤데레 말풍선**을 건네는 기능입니다. `duck` 모듈 전체(consumer, service, NCP AI 클라이언트, 정책·프롬프트 상수, 예외, Swagger)를 설계·구현했습니다.",
        },
        {
          type: "images",
          items: [
            {src: duckWalk, alt: "지도 위를 돌아다니는 오리", caption: "지도 위를 걷는 오리"},
            {src: duckComment1, alt: "오리가 건넨 말풍선: 이렇게 가만히 있다가, 기록 다 놓친다.", caption: "오리를 누르면 말풍선"},
            {src: duckComment2, alt: "오리가 건넨 말풍선: 오늘도 기록은 네가 해야지, 내가 할 순 없다.", caption: "기록 맥락에 맞춘 멘트"},
          ],
        },
        {
          type: "flow",
          stages: [
            {
              label: "멘트 생성 (비동기)",
              steps: [
                {name: "기록 생성"},
                {name: "Outbox"},
                {name: "RabbitMQ"},
                {name: "DuckConsumer", detail: "RECORD_CREATED만 처리"},
              ],
            },
            {
              via: "카운터 증가",
              steps: [{name: "Redis 카운터 +1", detail: "5건 누적 또는 멘트 풀 없음 → 생성"}],
            },
            {
              via: "컨텍스트 구성",
              steps: [
                {name: "최근 기록 5건 + 닉네임"},
                {
                  name: "NCP CLOVA Studio",
                  detail: "페르소나 프롬프트 + few-shot · JSON 배열 10개",
                },
              ],
            },
            {
              via: "저장",
              steps: [{name: "Redis", detail: "24h TTL"}],
            },
            {
              label: "멘트 조회",
              dark: true,
              via: "조회",
              steps: [{name: "조회 API", detail: "Redis만 읽음"}],
            },
          ],
          caption: "생성은 기록 이벤트를 받아 비동기로 처리하고, 조회 API는 Redis에 저장된 멘트만 읽습니다.",
        },
        {
          type: "list",
          items: [
            "**요청 경로에서 LLM을 분리**했습니다. 조회 API는 Redis만 읽어서 AI 지연이나 장애가 사용자 응답에 영향을 주지 않습니다.",
            "AI 호출 실패, 설정 누락, 응답 파싱 실패 시에는 **기본 멘트 10개로 폴백**합니다.",
            "오리 처리의 실패는 로그만 남기고 삼켜서, 기록 동기화 consumer의 ACK/NACK에 영향을 주지 않습니다.",
          ],
        },

        {type: "heading", text: "4. 알림 · 온보딩 (팀원 담당)"},
        {
          type: "text",
          text: "PWA 설치 환경에서 알림 시간대를 설정하고, 첫 방문 시 온보딩을 안내합니다.",
        },
      ],
    },
    {
      title: "엔지니어링 과제",
      blocks: [
        {type: "heading", text: "Challenge 1. Outbox 패턴을 활용한 DB-Search Index 동기화"},
        {
          type: "text",
          text: "Elasticsearch를 검색 전용 저장소로 도입하면서 PostgreSQL과 Elasticsearch 간 **데이터 정합성 문제**가 발생했습니다.",
        },
        {
          type: "text",
          text: "기록 생성과 Elasticsearch 반영을 동기적으로 처리하면 검색 엔진 장애가 기록 생성 실패로 전파되고, 단순 비동기 이벤트 발행만으로는 장애나 재시작 시 데이터 누락 가능성이 있었습니다.",
        },
        {
          type: "text",
          text: "이를 해결하기 위해 팀원과 Outbox 패턴과 RabbitMQ 기반 동기화 구조를 설계했습니다.",
        },
        {
          type: "list",
          items: [
            "기록과 동기화 이벤트를 하나의 DB 트랜잭션에서 저장",
            "API 서버의 스케줄러가 5초마다 대기 중인 이벤트를 RabbitMQ로 발행",
            "Consumer가 이벤트를 처리해 Elasticsearch 인덱스 갱신",
          ],
        },

        {type: "heading", text: "Challenge 2. 중복·역순 이벤트에 안전한 Elasticsearch 동기화"},
        {
          type: "text",
          text: "프로젝트 종료 후 실패 시나리오를 재검토하면서 이전 이벤트가 나중에 재전달될 경우 **최신 데이터가 과거 상태로 덮어써지는 문제**를 발견했습니다.",
        },
        {
          type: "text",
          text: "또한 수정 이벤트가 생성 이벤트보다 먼저 도착하면 문서가 없어 404가 발생하고 재큐잉이 반복되는 문제가 있었습니다.",
        },
        {
          type: "text",
          text: "이를 해결하기 위해 Outbox ID를 버전 판별 기준으로 사용하고, 변경 트랜잭션 안에서 전체 스냅샷을 생성해 Outbox에 저장하는 방식으로 개선했습니다.",
        },
        {
          type: "list",
          items: [
            "Consumer는 DB를 재조회하지 않고 Outbox에 저장된 스냅샷만으로 Elasticsearch 문서 갱신",
            "최신 버전의 이벤트만 반영하도록 설계",
            "중복, 역순, 삭제 이후 지연된 이벤트 시나리오를 실제 Elasticsearch 환경에서 재현하고 검증",
          ],
        },
        {
          type: "text",
          text: "이를 통해 이벤트 순서를 강제하지 않고도 오래된 이벤트가 최신 검색 데이터를 덮어쓰지 않도록 개선했습니다.",
        },
        {type: "text", text: "동기화가 실패했을 때의 처리도 함께 보완했습니다."},
        {
          type: "list",
          items: [
            "**재시도 상한과 DLQ**: 처리에 실패한 메시지는 지수 백오프로 최대 5회 재시도하고, 그래도 실패하면 DLQ로 옮겨 무한 재처리를 차단",
            "**발행 유실 방지**: 재시도 횟수가 늘지 않던 버그를 고치고, RabbitMQ가 잠시 멈춰도 이벤트를 버리지 않도록 성공할 때까지 재시도 (적게 실패한 이벤트부터 처리)",
            "**순서 어긋남 방지**: 태그만 수정할 때도 기록 행을 잠가 Outbox ID 순서가 실제 변경 순서와 일치하도록 보완",
          ],
        },

        {type: "heading", text: "Challenge 3. 검색 성능"},
        {
          type: "text",
          text: "검색 경험을 위해 Elasticsearch Query DSL(`bool` + `multi_match` + 필터)을 직접 구성하고, 필드별 가중치로 검색 관련도를 개선했습니다.",
        },
        {
          type: "text",
          text: "**부하 테스트**: 운영 구성을 로컬 Docker 환경에서 재현하고 더미 기록 30만 건, 피크 100 req/s 조건으로 5분간 k6 테스트를 진행했습니다.",
        },
        {
          type: "stats",
          items: [
            {value: "30만", label: "더미 기록"},
            {value: "7ms", label: "p95"},
            {value: "17ms", label: "p99"},
            {value: "0건", label: "요청 실패"},
          ],
        },

        {type: "heading", text: "Challenge 4. 운영 인프라 및 CI/CD 구축"},
        {
          type: "list",
          items: [
            {
              text: "운영 환경을 **3대 서버**로 분리해 설계·구축했습니다. 서버 간 통신은 사설 IP 기반입니다.",
              items: [
                "server-01: Nginx + API (80/443)",
                "server-02: Elasticsearch(단일 노드, heap 4GB) + Kibana",
                "server-03: Redis + RabbitMQ (볼륨 영속화)",
              ],
            },
            "API, Nginx, ES용 Dockerfile과 환경별 `docker-compose`를 작성해 서비스를 컨테이너화했습니다.",
            "이미지는 NCR(Naver Container Registry)에 push하고 서버에서 pull하는 방식으로 배포합니다.",
            "개발과 운영 환경을 분리하고, FE 환경변수는 빌드 타임에 Docker build-args로 주입하도록 정리했습니다.",
            "Nginx Reverse Proxy를 구성하고 **정식 배포와 HTTPS 도메인 연결**을 담당했습니다.",
          ],
        },
        {
          type: "images",
          items: [{src: infraArchitecture, alt: "운영 환경 인프라 아키텍처 다이어그램"}],
          caption: "운영 환경 인프라 아키텍처 (Naver Cloud Platform)",
        },
        {
          type: "list",
          items: [
            "**CI** (PR → develop): Turbo로 build·test·lint를 실행하고 Turbo 캐시를 적용했습니다.",
            "**CD** (push → main): Docker Buildx + GitHub Actions 레이어 캐시로 빌드하고, `latest`와 커밋 SHA 태그를 함께 push합니다.",
            "1GB 메모리 서버 제약을 고려해 배포 후 경량 `prisma db push`를 실행합니다.",
          ],
        },
        {
          type: "flow",
          stages: [
            {
              label: "ACG(방화벽) 동적 제어",
              note: "배포 때만 SSH 허용",
              steps: [
                {name: "러너 공인 IP 조회"},
                {name: "SSH(22) 인바운드 추가", detail: "NCP CLI"},
                {name: "SSH 배포"},
                {name: "규칙 회수", detail: "if: always()"},
              ],
            },
          ],
          caption: "배포가 실패해도 규칙이 남지 않도록 회수 단계는 always()로 실행합니다. 상시 SSH 노출을 없앴고, CLI 설치는 캐싱해 실행 시간을 줄였습니다.",
        },

        {type: "heading", text: "장애 대응"},
        {
          type: "list",
          items: [
            "이메일 인증 메일이 오지 않으면 로그인·재전송이 막히던 문제 해결",
            "FE 빌드 시 env를 인식하지 못하던 문제 해결",
            "RabbitMQ 볼륨 설정으로 재시작 시 메시지 유실 방지",
            "Prisma 스키마 네임스페이스 명시 및 DB 동기화 옵션 정리",
          ],
        },
      ],
    },
    {
      title: "결과와 기여",
      blocks: [
        {
          type: "list",
          items: [
            "Locus 서비스의 정식 배포 및 도메인 연결",
            "30만 건의 테스트 데이터와 100 req/s 조건에서 p95 7ms, p99 17ms, 실패 0건 확인",
            "Outbox 기반 비동기 검색 인덱스 동기화 및 실패 시나리오 개선",
            "NCP 운영 인프라와 GitHub Actions CI/CD 구축",
            "검색 API 및 AI 오리 코멘트 기능 설계·구현",
          ],
        },
      ],
    },
  ],
};
