import thumbnail from "../../assets/project-would-you-in.png";
import bookingQuantity from "../../assets/would-you-in/booking-quantity.jpg";
import bookingReceipt from "../../assets/would-you-in/booking-receipt.jpg";
import curationDetail from "../../assets/would-you-in/curation-detail.jpg";
import curationHome from "../../assets/would-you-in/curation-home.jpg";
import curatorProfile from "../../assets/would-you-in/curator-profile.jpg";
import eventDetail from "../../assets/would-you-in/event-detail.jpg";
import nearbyCategory from "../../assets/would-you-in/nearby-category.jpg";
import nearbyList from "../../assets/would-you-in/nearby-list.jpg";
import nearbyMap from "../../assets/would-you-in/nearby-map.jpg";
import type {Project} from "../types";

export const wouldYouIn: Project = {
  title: "Would You In",
  category: "project",
  description: "위치 기반으로 주변 행사를 찾고, 큐레이터가 묶어 소개하는 대학생 문화 서비스",
  highlight: "Java 21 · Spring Boot | 팀 리더 겸 백엔드 개발, 테스트 85개 작성",
  image: thumbnail,
  role: "카카오테크 캠퍼스 2기 Cokaen팀 5인 · 팀 리더 · 기획 · Backend",
  period: "Aug. 2024 – Nov. 2024",
  stack: [
    "Java 21",
    "Spring Boot 3.3",
    "Spring Data JPA",
    "Spring Security (JWT)",
    "MySQL",
    "Swagger (springdoc)",
    "JUnit5",
    "MockMvc",
    "Mockito",
    "Docker",
    "GitHub Actions",
  ],
  links: [{label: "GitHub", href: "https://github.com/ariimo/Would-you-in"}],
  sections: [
    {
      title: "문제와 해결",
      blocks: [
        {
          type: "text",
          text: "공과대학 밴드 동아리에서 보컬로 활동하며 매 학기 소규모 정기공연을 준비했지만, 공연을 홍보할 수 있는 채널은 에브리타임 게시글과 인스타그램 게시물 정도로 제한적이었습니다. 에브리타임에서는 **게시물이 빠르게 묻히고**, 인스타그램은 **주변 지인 외의 관람객에게 도달하기 어려웠습니다.**",
        },
        {
          type: "text",
          text: "소비자 입장에서도 주변에서 열리는 소규모 공연이나 전시, 원데이클래스 등의 정보를 한곳에서 찾기 어려웠고, 뒤늦게 행사를 발견해 이미 종료된 경우도 많았습니다.",
        },
        {
          type: "text",
          text: "이러한 문제를 해결하기 위해 **Would You In(우주인)** 을 기획했습니다. 대학생들이 주변의 소규모 문화행사를 쉽게 발견하고 예매할 수 있도록 돕는 플랫폼으로, 행사 탐색뿐 아니라 지역별 큐레이션 콘텐츠를 통해 다양한 문화생활 정보를 제공하는 것을 목표로 했습니다.",
        },
        {
          type: "text",
          text: "팀 리더이자 기획자로서 서비스 기획과 팀 진행을 주도하고, 백엔드 개발을 담당했습니다.",
        },
      ],
    },
    {
      title: "핵심 기능",
      blocks: [
        {type: "heading", text: "1. 내 주변 문화행사 탐색 (팀원 담당)"},
        {
          type: "list",
          items: [
            "현재 위치와 지도 영역을 기준으로 주변 행사를 거리순으로 탐색",
            "제목 키워드, 행사 카테고리, 전국 16개 시도 기반 필터링",
            "밴드 공연, 연극, 뮤지컬, 전시회, 공예, 축제 등 다양한 행사 탐색 지원",
          ],
        },
        {
          type: "images",
          items: [
            {src: nearbyCategory, alt: "카테고리별 행사 탐색 화면", caption: "카테고리 탐색"},
            {src: nearbyList, alt: "카테고리별 행사 목록 화면", caption: "행사 목록"},
            {src: nearbyMap, alt: "지도에서 주변 행사를 보여주는 화면", caption: "지도로 보기"},
          ],
        },

        {type: "heading", text: "2. 지역별 문화 큐레이션"},
        {
          type: "list",
          items: [
            "큐레이터가 지역별 행사를 묶어 이미지 카드와 해시태그로 소개",
            "큐레이션에서 소개된 행사 상세 페이지로 바로 이동",
            "관심 있는 큐레이터를 좋아요로 저장",
          ],
        },
        {
          type: "images",
          items: [
            {src: curationHome, alt: "거주 지역에 맞춘 큐레이션 홈 화면", caption: "지역 큐레이션"},
            {src: curationDetail, alt: "큐레이션 상세 화면", caption: "큐레이션 상세"},
            {src: curatorProfile, alt: "큐레이터 프로필 화면", caption: "큐레이터 프로필"},
          ],
        },

        {type: "heading", text: "3. 소셜 로그인 및 간편 예매 (팀원 담당)"},
        {
          type: "list",
          items: [
            "Google·Kakao OAuth 기반 소셜 로그인",
            "행사와 예매 수량 선택 및 잔여 좌석 확인",
            "KakaoPay 결제를 통한 간편 예매",
          ],
        },
        {
          type: "images",
          items: [
            {src: eventDetail, alt: "행사 상세 화면", caption: "행사 상세"},
            {src: bookingQuantity, alt: "수량 선택 화면", caption: "수량 선택"},
            {src: bookingReceipt, alt: "예매 내역 화면", caption: "예매 내역"},
          ],
        },

        {type: "heading", text: "4. 예매 기반 리뷰 및 신뢰도"},
        {
          type: "list",
          items: [
            "실제 예매 이력이 있는 사용자만 행사 리뷰 작성 가능",
            "별점과 후기를 통해 행사 경험 공유",
            "행사 상세 페이지와 마이페이지에서 리뷰 조회",
          ],
        },
      ],
    },
    {
      title: "백엔드 설계와 기여",
      blocks: [
        {type: "heading", text: "1. 큐레이션 도메인 설계 및 개발"},
        {type: "text", text: "큐레이션, 큐레이터, 행사 간 연관관계를 설계하고 조회·작성 API를 구현했습니다."},
        {
          type: "list",
          items: [
            "지역별·큐레이터별 큐레이션 조회 API",
            "큐레이션 작성 시 작성자 및 관리자 권한 검증",
            "도메인 간 관계를 고려한 데이터 구조 설계",
          ],
        },

        {type: "heading", text: "2. 리뷰 도메인 개발"},
        {type: "text", text: "예매 이력을 기반으로 리뷰 작성 권한을 검증하고, 리뷰 조회 API를 구현했습니다."},
        {
          type: "list",
          items: [
            "예매 이력 기반 리뷰 작성 가능 여부 검증",
            "리뷰 작성자 권한 검증",
            "Cursor Pagination 기반 리뷰 조회",
          ],
        },

        {type: "heading", text: "3. 좋아요 기능 통합"},
        {type: "text", text: "큐레이터와 호스트에 각각 제공되던 좋아요 기능을 팀원과 함께 공통 API 구조로 개선했습니다."},
        {
          type: "list",
          items: ["대상 유형에 따른 통합 좋아요 API 구현", "사용자별 좋아요 상태 및 전체 좋아요 수 관리"],
        },

        {type: "heading", text: "4. 광고 도메인 개발"},
        {
          type: "list",
          items: ["관리자 권한 기반 광고 등록 및 삭제 API", "광고 노출 기간을 고려한 조회 로직 구현"],
        },

        {type: "heading", text: "5. API 품질 및 성능 개선"},
        {
          type: "list",
          items: [
            "요청·응답 DTO 구조 정비 및 Bean Validation 적용",
            "공통 예외 처리 구조 개선",
            "`JOIN FETCH`를 활용한 JPA N+1 조회 문제 개선",
          ],
        },

        {type: "heading", text: "6. 테스트 코드 작성"},
        {
          type: "text",
          text: "컨트롤러와 서비스 계층의 동작을 검증하기 위해 테스트 환경을 구성하고 **총 85개의 테스트**를 작성했습니다.",
        },
        {
          type: "list",
          items: [
            "JUnit 5, MockMvc, Mockito 기반 테스트",
            "인증 및 테스트 데이터 구성을 위한 공통 테스트 구조 마련",
            "주요 API와 비즈니스 로직의 정상·예외 상황 검증",
          ],
        },
      ],
    },
    {
      title: "결과",
      blocks: [
        {
          type: "list",
          items: ["**기획 우수상** 수상", "Docker 및 GitHub Actions 기반 배포 환경 구성, 서비스 배포 완료 (팀원 담당)"],
        },
      ],
    },
  ],
};
