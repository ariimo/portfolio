import thumbnail from "../../assets/project-gmail-smart-pilot.png";
import type {Project} from "../types";

export const gmailSmartPilot: Project = {
  title: "Gmail Smart Pilot",
  category: "work",
  description: "고객 이메일을 분류하고 답장 초안을 써 주는 Gmail Add-on",
  highlight: "재무 상담사 4명 베타테스트 | 이메일 741건 처리, 유료 기능으로 상품화 결정",
  image: thumbnail,
  role: "Parsonex 인턴십 · 개인 설계 및 개발",
  period: "May 2026 – Jun. 2026",
  stack: [
    "Google Apps Script (CardService)",
    "clasp",
    "Python 3.11",
    "AWS Lambda",
    "API Gateway",
    "Amazon Bedrock",
    "Aurora PostgreSQL (RDS Data API)",
    "OpenTofu",
    "GitHub Actions",
  ],
  sections: [
    {
      title: "문제와 해결",
      blocks: [
        {
          type: "text",
          text: "재무 상담사(Representative, 이하 rep)는 고객의 다양한 이메일을 직접 확인하고 답변해야 했습니다. 단순한 정보 요청부터 비서에게 위임할 수 있는 문의, 전문적인 재무 상담까지 이메일마다 처리 방식이 달랐습니다. 이메일을 하나씩 읽고 중요도를 판단한 뒤 답장을 작성하거나 담당자를 지정하는 **반복적인 업무가 주요 병목**이었습니다.",
        },
        {
          type: "text",
          text: "이를 해결하기 위해 Gmail Add-on 기반 AI 어시스턴트인 **Gmail Smart Pilot**을 독립적으로 기획하고 개발했습니다.",
        },
        {
          type: "text",
          text: "이메일 자동 분류, AI 답장 초안 생성, 담당자 위임 기능을 제공하며, rep의 실제 행동을 피드백으로 수집해 개인화와 품질 개선에 활용하도록 설계했습니다.",
        },
        {
          type: "flow",
          stages: [
            {steps: [{name: "Gmail Add-on", detail: "Google Apps Script (CardService) · clasp"}]},
            {
              label: "AWS 백엔드",
              via: "HTTPS + API Key",
              steps: [
                {name: "API Gateway"},
                {
                  name: "Lambda",
                  detail: "Python 3.11",
                  items: [
                    "POST /gmail/classify",
                    "POST /gmail/draft",
                    "POST /gmail/revise",
                    "POST /gmail/feedback",
                  ],
                },
              ],
            },
            {
              parallel: true,
              steps: [
                {name: "Bedrock Claude Haiku 4.5", detail: "Scenario A · 일반 응대"},
                {name: "AI-Assistant Lambda", detail: "Scenario B · 전문 의견 필요"},
                {name: "Aurora PostgreSQL", detail: "RDS Data API"},
              ],
            },
          ],
        },
      ],
    },
    {
      title: "핵심 기능",
      blocks: [
        {type: "heading", text: "1. 이메일 자동 분류 및 담당자 위임"},
        {
          type: "text",
          text: "이메일의 제목, 발신자, 본문과 고객 DB 조회 결과(고객 여부, 가입 시점, RIA 고객 여부)를 바탕으로 이메일을 세 가지 유형으로 분류합니다.",
        },
        {
          type: "list",
          items: [
            "**Focus**: rep의 직접적인 검토와 응대가 필요한 이메일",
            "**Delegate**: 동료에게 위임할 수 있는 이메일",
            "**Low**: 우선순위가 낮은 이메일",
          ],
        },
        {
          type: "text",
          text: "분류 결과는 JSON(`label`, `scenario`, `confidence`)으로 받아 사이드바에 색상 라벨로 보여 줍니다. 담당자별 위임 기준(`delegate_instructions`)은 별도 설정으로 관리해 개인의 업무 방식에 맞게 분류할 수 있도록 했습니다.",
        },

        {type: "heading", text: "2. 시나리오 기반 LLM 라우팅 및 답장 초안 생성"},
        {type: "text", text: "이메일의 성격에 따라 서로 다른 모델과 생성 파이프라인을 사용하도록 설계했습니다."},
        {
          type: "list",
          items: [
            "**일반 응대**: Claude Haiku 4.5를 AWS Bedrock으로 호출해 빠르고 경제적으로 초안 생성",
            "**전문 의견 필요**: 사내 AI-Assistant Lambda를 호출해 rep별 페르소나와 고객의 재무 프로필(순자산, 소득, 세율)을 반영한 초안 생성",
            "초안에는 서명을 넣지 않고, Gmail이 rep 본인의 서명을 붙이도록 했습니다.",
          ],
        },

        {type: "heading", text: "3. AI 초안 수정 및 위임 UI"},
        {
          type: "text",
          text: "Google Apps Script `CardService` 기반 Gmail Add-on으로 설정, 분류 결과, 초안, 위임 선택, 홈 카드를 구현했습니다.",
        },
        {
          type: "list",
          items: [
            "이메일 분류 결과 확인",
            "답장 초안 생성 및 수정(단어 수 표시, Edit & Send)",
            "Shorter / More Formal 원클릭 수정",
            "다중 담당자 선택 및 위임",
            "API URL·Key는 Script Properties로, rep별 설정은 User Properties로 분리해 관리",
          ],
        },

        {type: "heading", text: "4. 사용자 행동 기반 피드백 루프"},
        {type: "text", text: "rep의 초안 사용 행동을 네 가지 유형으로 기록합니다."},
        {type: "code", text: "sent_as_is / sent_edited / discarded / delegated"},
        {type: "text", text: "수집한 행동 데이터를 이후 생성 및 분류 과정에 반영하도록 구현했습니다."},
        {
          type: "list",
          items: [
            "**문체 개인화**: 승인된 답장의 최근 사례(최대 3개)를 Few-shot 예시로 활용하고, 폐기된 초안을 부정적 예시로 반영합니다. 다른 고객의 사실이 섞이지 않도록 “STYLE ONLY”로 명시했습니다.",
            "**분류 개선**: 예측 결과와 실제 rep의 행동이 다른 사례를 추출해 분류 프롬프트에 교정 예시로 활용합니다.",
          ],
        },

        {type: "heading", text: "5. 안전성 및 컴플라이언스 가드레일"},
        {type: "text", text: "금융 업무 특성을 고려해 초안 생성 이후 별도의 검증 단계를 구현했습니다."},
        {
          type: "list",
          items: [
            "**Prompt Injection 방어**: 외부 이메일을 신뢰할 수 없는 데이터로 취급",
            "**위험 요소 탐지**: 계좌번호, 송금 요청, 의심 URL 등을 찾아 rep에게 경고",
            "**민감정보 유출 방지**: 고객의 순자산·소득·세율이 초안에 포함되면 1회 재생성하고, 그래도 남으면 `[redacted]`로 치환",
            "**규정 검토**: FINRA 2210, SEC Marketing Rule 및 사내 WSP 기반 규칙으로 초안을 검토하고, 위반 소견은 rep의 확인을 받도록 처리",
            "**감사 로그**: 검토 및 확인 내역 기록",
          ],
        },
      ],
    },
    {
      title: "사용자 피드백과 개선",
      blocks: [
        {
          type: "text",
          text: "실제 **재무 상담사 4명**을 대상으로 베타테스트를 진행하며, 사용자별 업무 방식과 AI 기능 사용 과정에서 발견된 불편 사항을 수집했습니다. 피드백을 바탕으로 위임 및 답장 작성 경험을 개선했습니다.",
        },
        {
          type: "table",
          columns: ["사용자 피드백", "개선 사항"],
          rows: [
            ["담당자마다 위임 기준이 다름", "rep별 위임 기준을 DB 설정으로 분리"],
            ["여러 담당자에게 위임하고 싶음", "다중 위임 대상 선택 UI 추가"],
            ["초안 생성 없이 바로 위임하고 싶음", "분류 카드에서 즉시 위임 가능하도록 개선"],
            ["AI 문체가 실제 사용자와 다름", "프롬프트 개선 및 원클릭 문체 수정 기능 추가"],
            ["서명이 잘못 삽입됨", "Gmail 기본 서명을 활용하도록 변경"],
          ],
        },
        {
          type: "text",
          text: "이 과정에서 AI 초안 생성뿐 아니라 담당자 지정과 위임 과정도 사용자의 업무 흐름에 맞게 간소화하는 데 집중했습니다.",
        },
      ],
    },
    {
      title: "결과",
      blocks: [
        {
          type: "stats",
          items: [
            {value: "4명", label: "베타테스트 재무 상담사"},
            {value: "741", label: "처리한 이메일(건)"},
            {value: "72", label: "생성한 AI 답장 초안(건)"},
            {value: "93%", label: "이메일 분류 평균 신뢰도"},
          ],
        },
        {type: "text", text: "초안 수정 후 발송 24건, 폐기 15건, 위임 8건의 사용자 행동을 기록했습니다."},
        {type: "heading", text: "유료 구독 기능으로 상품화 결정"},
        {
          type: "text",
          text: "모든 수신 이메일을 대상으로 분류를 수행하는 특성상 지속적인 LLM 호출에 따른 토큰 비용이 발생했습니다. 이에 팀에서는 해당 기능을 **유료 구독 기능**으로 제공하기로 결정했습니다.",
        },
        {
          type: "text",
          text: "인턴십 종료로 추가 사용자 확보 및 장기 사용 데이터 수집에는 참여하지 못했지만, 베타테스터 4명 모두 개선된 기능을 계속 사용하고 싶다는 긍정적인 의사를 밝혔습니다.",
        },
      ],
    },
  ],
};
