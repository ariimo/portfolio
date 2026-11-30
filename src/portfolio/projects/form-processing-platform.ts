import thumbnail from "../../assets/project-form-platform.png";
import type {Project} from "../types";

export const formProcessingPlatform: Project = {
  title: "Form Processing Platform",
  category: "work",
  description: "금융 신청서 PDF를 LLM으로 매핑하고, LLM 없이 자동으로 채우는 시스템",
  highlight: "AWS Lambda · Bedrock | 6개 carrier, 200개 이상 폼의 매핑·작성 파이프라인",
  image: thumbnail,
  role: "Parsonex 인턴십 · 개인 설계 및 개발",
  period: "Apr. 2026 – Jul. 2026",
  stack: [
    "Python 3.11",
    "AWS Lambda",
    "API Gateway",
    "S3",
    "Aurora (RDS Data API)",
    "Amazon Bedrock (Claude)",
    "Amazon Textract",
    "pypdf",
    "pdfplumber",
    "OpenTofu",
    "GitHub Actions",
  ],
  sections: [
    {
      title: "문제와 해결",
      blocks: [
        {
          type: "text",
          text: "금융 상품 가입 과정에서 에이전트들은 필드가 최대 **300개 이상**인 신청서를 직접 작성해야 했습니다. 수기 입력에 따른 오류가 잦았고, 기존 외부 서비스(LaserApp)는 사용 비용이 증가하는 데다 **사내 고객 DB와 연동되지 않아** 고객 정보를 반복 입력해야 했습니다.",
        },
        {
          type: "text",
          text: "규제 산업(RIA/Broker-Dealer)의 연금·IRA·이체 신청서는 carrier마다 레이아웃과 필드 명명 규칙이 다릅니다. Jackson은 의미 있는 필드명, American Funds는 풍부한 tooltip, Sammons는 `Text1`, `Text42` 같은 의미 없는 이름을 씁니다.",
        },
        {
          type: "text",
          text: "이를 해결하기 위해 Carrier마다 서로 다른 금융 신청서(AcroForm PDF)를 자동으로 분석하고, 사내 고객 데이터 기반으로 작성하는 Form Processing Platform을 설계하고 개발했습니다.",
        },
        {
          type: "callout",
          label: "핵심 설계 원칙",
          text: "LLM은 초기 템플릿 분석과 필드 매핑에만 활용하고, 실제 PDF 작성은 검증된 매핑과 결정론적 엔진으로 수행하도록 분리했습니다.",
        },
        {
          type: "flow",
          stages: [
            {steps: [{name: "PDF 템플릿", detail: "carrier 신청서 (AcroForm)"}]},
            {
              label: "매핑 생성",
              note: "오프라인 · LLM 사용",
              steps: [
                {name: "form-ingest", detail: "spec.json 생성 (필드 인벤토리 + label/tooltip 보강)"},
                {name: "suggest_mapping", detail: "Bedrock(Claude) 호출, 청크 분할"},
                {name: "validate_mapping", detail: "결정론적 검증 · 자동 수정"},
                {name: "사람 검수", detail: "채워진 PDF 시각 확인"},
              ],
            },
            {steps: [{name: "mapping.json", detail: "S3 · status=active"}]},
            {
              label: "서류 작성",
              note: "런타임 · LLM 호출 없음",
              dark: true,
              steps: [
                {name: "payload", detail: "DB의 사용자 데이터"},
                {name: "form-fill", detail: "매핑과 변환 규칙 적용"},
                {name: "채워진 PDF"},
              ],
            },
          ],
        },
      ],
    },
    {
      title: "핵심 기능",
      blocks: [
        {type: "heading", text: "1. PDF 템플릿 분석 및 LLM 기반 필드 매핑"},
        {
          type: "text",
          text: "Carrier마다 다른 PDF 필드 구조와 명명 규칙을 공통 데이터 체계(Canonical Taxonomy)로 변환하는 파이프라인을 구현했습니다.",
        },
        {
          type: "list",
          items: [
            "**Spec Extraction**: AcroForm 메타데이터를 추출해 `spec.json` 생성",
            "**Field Enrichment**: 의미 없는 필드명은 주변 PDF 라벨을 분석하고, Amazon Textract로 추출한 텍스트를 활용해 필드 정보 보강",
            "**LLM Mapping**: AWS Bedrock(Claude)을 활용해 PDF 필드와 사내 고객 데이터 간 매핑(예: `client.first_name`) 제안",
            "**Chunk Processing**: 대형 폼은 청크 단위로 분할합니다. 연관 필드가 청크 경계에서 쪼개지면 중복되거나 불완전한 매핑이 생겨, 필드명 끝의 숫자·점을 제거한 값과 페이지가 같으면 한 그룹으로 묶었습니다.",
            "**검수용 샘플**: 샘플 payload를 함께 생성해 사람이 채워진 PDF를 보고 빠르게 판단하도록 했습니다.",
          ],
        },

        {type: "heading", text: "2. 제약된 Mapping DSL 및 결정론적 PDF 작성 엔진"},
        {
          type: "text",
          text: "LLM이 임의의 실행 로직을 생성하지 않도록 매핑을 `source / targets / transform / options`의 고정 스키마로 정의했습니다.",
        },
        {
          type: "list",
          items: [
            "**10개의 사전 등록된 변환 함수**(`split_digits`, `format_date_mmddyyyy`, `split_phone`, `radio_select` 등)만 허용",
            "검증된 매핑과 사용자 payload를 입력받아 PDF를 작성하는 `form-fill` 엔진 구현",
            "런타임에는 LLM 호출 없이 동일한 입력에 대해 재현 가능한 결과를 생성하도록 설계",
          ],
        },
        {
          type: "mapping",
          title: "매핑 예시",
          columns: ["Payload (canonical source)", "Transform", "PDF 필드 (AcroForm)"],
          passthrough: "그대로",
          rows: [
            {
              source: "client.first_name",
              value: "Jane",
              field: {label: "First name", names: "info.first", text: "Jane"},
            },
            {
              source: "client.ssn",
              value: "123456789",
              transform: "split_digits",
              field: {label: "SSN of IRA owner", names: "ssn.0 … ssn.8", boxes: ["123", "45", "6789"]},
            },
            {
              source: "client.phone",
              value: "5550100199",
              transform: "split_phone",
              field: {label: "Daytime phone", names: "info.areac, info.ph", text: "( 555 )  010-0199"},
            },
            {
              source: "investment.fund.0.one_time_amount",
              value: "5000",
              transform: "currency_format",
              field: {label: "Amount", names: "amt.0", text: "5,000.00", prefix: "$"},
            },
          ],
          caption:
            "American Funds의 Traditional/Roth IRA Application 2쪽 일부를 다시 그린 그림입니다. 필드 이름은 실제 PDF의 것이고, 값은 예시입니다.",
        },
        {
          type: "list",
          items: [
            {
              text: "실제 PDF의 지저분한 케이스를 엔진 수준에서 해결했습니다.",
              items: [
                "칸마다 숫자가 분리된 필드를 위한 `split_groups` 변환 추가",
                "`/AcroForm` 딕셔너리가 누락됐지만 위젯은 있는 PDF 복구",
                "한 매핑이 여러 target을 가리키는 radio/checkbox 전부 채우기",
              ],
            },
          ],
        },

        {type: "heading", text: "3. Failure Taxonomy 기반 Validation Layer"},
        {
          type: "text",
          text: "AI가 생성한 매핑의 오류를 분석하고, 반복되는 오류 패턴을 자동으로 탐지하는 검증 계층을 구현했습니다. 매핑 검수 데이터 **138행**을 분석해 AI 생성 단계의 오류 유형을 분류했습니다.",
        },
        {
          type: "bars",
          title: "검수에서 기록한 오류 유형 (전체 138건)",
          items: [
            {label: "Wrong Source", value: 87},
            {label: "Wrong Transform", value: 23},
            {label: "Unmapped", value: 6},
            {label: "Wrong Mapping", value: 5},
            {label: "Wrong Target", value: 4},
            {label: "Wrong Source + Wrong Transform", value: 4},
            {label: "Missing Mapping", value: 2},
            {label: "기타", value: 7, muted: true},
          ],
          caption: "기타는 AI 생성 단계만의 오류로 분류되지 않은 나머지 7행입니다.",
        },
        {type: "text", text: "분석 결과를 바탕으로 **결정론적 Validation Rule 4개**를 구현해 AI 제안과 사람 검수 사이에 두었습니다."},
        {
          type: "list",
          ordered: true,
          items: [
            "**날짜 transform 누락**: tooltip에 날짜 키워드가 있는데 transform이 없으면 `format_date_mmddyyyy`를 자동 주입합니다.",
            "**이름 필드 분절**: tooltip이 단일 full-name 필드인데 first/last로 쪼개 매핑했다면 full-name 소스로 교체를 제안합니다. tooltip에 “first name”이 명시된 진짜 분리 필드는 오탐 방지를 위해 건너뜁니다.",
            "**중복 target**: 서로 다른 매핑이 같은 PDF 필드를 덮어쓰면 에러로 표시합니다.",
            "**죽은 static value**: 폼에 없는 필드를 가리키는 static value를 에러로 표시합니다.",
          ],
        },
        {
          type: "text",
          text: "`auto_fixed` / `auto_proposed` / `error`로 검증 결과를 구분해 안전한 오류만 자동 수정하고 나머지는 사람의 검수로 전달합니다.",
        },

        {type: "heading", text: "4. Production 서비스화 및 API 설계"},
        {type: "text", text: "분석부터 PDF 작성까지의 파이프라인을 독립적인 AWS Lambda 서비스로 분리했습니다."},
        {
          type: "list",
          items: [
            "`form-ingest`: 템플릿 업로드, Spec 생성 및 S3 저장",
            "`form-fill`: 검증된 매핑과 고객 데이터 기반 PDF 작성",
            "`form-query`: 등록된 템플릿 조회",
            "`form-upload`: 담당자 업로드 처리",
            "폼 상태를 `pending_mapping`에서 `active`로 전이하도록 관리",
            "REST API(`GET /forms`, `POST /forms/{id}/fill`, `POST /forms/upload`)로 폼 조회, 작성, 업로드 기능 제공",
          ],
        },
      ],
    },
    {
      title: "엔지니어링 과제",
      blocks: [
        {type: "heading", text: "Challenge 1. 불완전한 PDF 메타데이터 보완"},
        {
          type: "text",
          text: "Carrier마다 필드명이 `Text1`처럼 의미 없는 경우가 있어 단순한 AcroForm 메타데이터만으로는 필드의 의미를 파악하기 어려웠습니다.",
        },
        {
          type: "text",
          text: "PDF 위젯 좌표 주변의 인쇄된 라벨을 추출하고, Amazon Textract를 통한 텍스트 분석 결과를 결합해 필드 식별 정보를 보강했습니다.",
        },
        {
          type: "list",
          items: [
            "위젯 타입별로 탐색 방향을 달리했습니다(텍스트 필드는 위쪽 우선, 버튼은 오른쪽 우선).",
            "과도하게 긴 라벨은 길이 가드로 폐기합니다.",
            "두 보강이 모두 실패해도 원본 spec을 그대로 반환해, 폼 등록 전체가 실패하지 않도록 했습니다.",
          ],
        },

        {type: "heading", text: "Challenge 2. LLM 매핑 오류의 체계적인 개선"},
        {
          type: "text",
          text: "매핑 검수 데이터에서 반복적인 오류 패턴을 분류하고, 그 결과를 기반으로 4개의 결정론적 Validation Rule을 구현했습니다.",
        },
        {
          type: "text",
          text: "이를 통해 LLM의 출력을 그대로 신뢰하는 대신, **자동 검증과 사람의 검수를 결합한 매핑 파이프라인**을 구축했습니다.",
        },
      ],
    },
    {
      title: "결과",
      blocks: [
        {
          type: "stats",
          items: [
            {value: "6", label: "지원 carrier"},
            {value: "200+", label: "매핑·작성 파이프라인을 구축한 production 폼"},
            {value: "138", label: "분석한 매핑 검수 데이터(행)"},
            {value: "4", label: "반복 오류를 잡는 검증 규칙"},
          ],
        },
        {
          type: "list",
          items: ["LLM 기반 필드 매핑부터 검증, 사람 검수, 결정론적 PDF 작성까지 **End-to-End 자동화 시스템** 구현"],
        },
      ],
    },
  ],
};
