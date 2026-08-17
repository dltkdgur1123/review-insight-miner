<img src="./docs/assets/readme/01-desktop-report.png" width="100%" alt="Review Insight Miner 데스크톱 분석 리포트 화면" />

# Review Insight Miner

🗓 개발기간 : 2026년 8월  
💬 [Review Insight Miner 데모 보기](https://review-insight-miner.vercel.app)  
📦 [GitHub Repository](https://github.com/dltkdgur1123/review-insight-miner)

> Review Insight Miner는 실제 고객 상담 데이터 없이도 샘플 데이터와 직접 붙여넣기 입력으로 데모할 수 있는 고객 피드백 분석 MVP입니다. 현재 버전은 로그인, 결제, 자동 크롤링, 외부 연동 없이 브라우저에서 규칙 기반 분석 결과를 보여주는 1차 MVP입니다.

<br />

# 목차

1. [프로젝트 소개](#-프로젝트-소개)
2. [주요 기능](#-주요-기능)
3. [기술 스택](#-기술-스택)
4. [디렉토리 구조](#%EF%B8%8F-디렉토리-구조)
5. [검증 및 QA](#-검증-및-qa)
6. [로컬 실행 방법](#-로컬-실행-방법)
7. [MVP 범위 및 확장 계획](#-mvp-범위-및-확장-계획)

<br />

# 📖 프로젝트 소개

`Review Insight Miner`는 리뷰, 댓글, 고객 문의 텍스트를 붙여넣으면 반복 이슈, 고객 불편, FAQ 후보, 답변 초안, 개선 포인트를 자동으로 정리해주는 미니 SaaS MVP입니다.

소규모 쇼핑몰 운영자, 초기 서비스 운영자, CS 담당자는 고객 리뷰와 문의를 직접 읽으며 반복되는 불만과 개선 포인트를 찾아야 합니다. 하지만 데이터가 많아질수록 같은 문의가 반복되는지, 어떤 불편이 우선인지, FAQ로 정리할 질문은 무엇인지 빠르게 판단하기 어렵습니다.

이 프로젝트는 사용자가 텍스트를 직접 붙여넣기만 해도 고객 피드백을 업무용 리포트 형태로 정리해, 제품 개선과 고객 응대에 바로 사용할 수 있는 데모 가능한 MVP를 목표로 만들었습니다.

<br />

# 📝 주요 기능

✅ `리뷰·댓글·문의 텍스트 직접 붙여넣기`  
사용자는 별도 회원가입이나 연동 없이 여러 줄의 고객 피드백 텍스트를 입력할 수 있습니다. 현재 입력값은 브라우저에서만 처리되며 서버에 저장하지 않습니다.

<img src="./docs/assets/readme/01-desktop-report.png" width="80%" alt="Review Insight Miner 입력 및 분석 리포트 화면" />

<br /><br />

✅ `샘플 데이터 3종 제공`  
실제 고객 상담 데이터가 없어도 MVP를 바로 확인할 수 있도록 쇼핑몰 리뷰, 앱/서비스 댓글, 고객 문의/CS 샘플을 제공합니다. 샘플 버튼을 누르면 입력값이 채워지고 분석 결과가 즉시 생성됩니다.

<br /><br />

✅ `반복 이슈 추출`  
배송, 포장, 사이즈, 로그인, 로딩, 사용법, 교환/환불처럼 자주 등장하는 불편 키워드를 감지해 반복 이슈 목록으로 정리합니다.

<br /><br />

✅ `고객 불편 포인트 정리`  
반복 이슈를 고객 입장에서 이해하기 쉽게 정리합니다. 운영자는 어떤 표현이 실제 고객 불편으로 이어지는지 빠르게 확인할 수 있습니다.

<br /><br />

✅ `FAQ 후보와 답변 초안 생성`  
반복되는 문의를 FAQ 질문 형태로 바꾸고, 바로 복사해서 수정할 수 있는 답변 초안을 함께 생성합니다.

<br /><br />

✅ `개선 포인트 제안`  
분석 결과를 제품, 운영, 콘텐츠 관점으로 나누어 개선 액션을 제안합니다. 단순 요약이 아니라 다음에 무엇을 고쳐야 하는지 판단할 수 있도록 구성했습니다.

<br /><br />

✅ `결과 리포트 복사`  
생성된 분석 리포트를 복사해 회의 문서, CS 응대 초안, 제품 개선 메모에 바로 붙여넣을 수 있습니다.

<br /><br />

✅ `모바일 반응형 화면`  
데스크톱뿐 아니라 모바일에서도 샘플 데이터 선택, 텍스트 입력, 분석 결과 확인이 가능하도록 반응형 레이아웃을 구성했습니다.

<img src="./docs/assets/readme/02-mobile-report.png" width="40%" alt="Review Insight Miner 모바일 분석 화면" />

<br />

# ✨ 기술 스택

<br />

<b>Frontend / App</b>
<p align="left">
  <img src="https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=000000" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
</p>

<b>Styling / UI</b>
<p align="left">
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Responsive_UI-111827?style=for-the-badge" alt="Responsive UI" />
</p>

<b>Analysis / QA</b>
<p align="left">
  <img src="https://img.shields.io/badge/Rule_Based_Analyzer-2563EB?style=for-the-badge" alt="Rule Based Analyzer" />
  <img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright" />
  <img src="https://img.shields.io/badge/Build_QA-8B5CF6?style=for-the-badge" alt="Build QA" />
</p>

<br />

# 🗂️ 디렉토리 구조

```text
review-insight-miner/
├─ app/
│  ├─ globals.css                 # 전역 스타일, Tailwind import, 기본 토큰
│  ├─ layout.tsx                  # Next.js metadata/layout
│  └─ page.tsx                    # 입력, 샘플, 분석, 결과 리포트 UI
├─ lib/
│  ├─ analyzer.ts                 # 규칙 기반 분석 함수와 리포트 포맷터
│  ├─ sampleData.ts               # 쇼핑몰/앱/CS 샘플 데이터
│  └─ types.ts                    # 분석 결과 타입 정의
├─ scripts/
│  └─ qa.js                       # Playwright 기반 MVP 동작 QA
├─ docs/
│  └─ assets/readme/              # README 화면 이미지
├─ PROJECT_STRUCTURE.md           # 프로젝트 구조와 검증 상태 문서
├─ package.json
├─ next.config.ts
├─ postcss.config.mjs
└─ tsconfig.json
```

<br />

# ✅ 검증 및 QA

현재 1차 MVP는 다음 기준으로 검증했습니다.

| 항목 | 결과 |
|---|---|
| 샘플 데이터 버튼 클릭 시 결과 생성 | Pass |
| 직접 텍스트 붙여넣기 후 분석 | Pass |
| 반복 이슈, FAQ, 개선 포인트 구분 | Pass |
| 결과 복사 버튼 동작 | Pass |
| 모바일 화면에서 입력/결과 확인 | Pass |
| 브라우저 콘솔 에러 | 없음 |
| 프로덕션 빌드 | Pass |

검증 명령어:

```bash
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm run build
PLAYWRIGHT_BROWSERS_PATH=/opt/data/review-insight-miner/.playwright NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc node scripts/qa.js
```

QA 결과 요약:

```text
sampleButtonShowsResult: true
directPasteAnalysisWorks: true
copyButtonWorks: true
mobileShowsInputAndResult: true
consoleErrors: []
```

<br />

# 🚀 로컬 실행 방법

```bash
git clone <repository-url>
cd review-insight-miner
npm install
npm run dev
```

브라우저에서 아래 주소로 접속합니다.

```text
http://localhost:3000
```

빌드 확인:

```bash
npm run build
npm run start
```

현재 작업 환경에서는 상위 `.npmrc` 설정 이슈를 피하기 위해 아래처럼 실행했습니다.

```bash
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm install
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm run build
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm run start -- -H 0.0.0.0 -p 3001
```

<br />

# 📌 MVP 범위 및 확장 계획

## 1차 MVP에 포함된 것

- 텍스트 직접 붙여넣기
- 샘플 데이터 3종
- 규칙 기반 분석 함수
- 반복 이슈 추출
- 고객 불편 포인트 정리
- FAQ 후보 생성
- 답변 초안 생성
- 제품/운영/콘텐츠 개선 포인트
- 결과 복사
- 모바일 반응형 UI

## 1차 MVP에서 제외한 것

- 로그인
- 결제
- 자동 크롤링
- 외부 리뷰 채널 연동
- 고객사별 저장/히스토리
- 관리자 페이지
- 실제 고객 데이터 사용
- LLM API 연결

## 향후 확장 후보

- LLM API 기반 고급 분석
- Supabase 기반 분석 히스토리 저장
- 로그인/워크스페이스 기능
- CSV/엑셀 업로드
- 리뷰 채널 연동
- 감정 분석 및 이슈 트렌드 시각화
- 팀 공유용 리포트 링크
- 고객 응대 템플릿 관리

<br />

# 🧭 제작 기준

이 프로젝트는 단순한 랜딩페이지 목업이 아니라, 사용자가 샘플 데이터나 직접 붙여넣은 텍스트로 바로 분석 결과를 확인할 수 있는 실제 동작 MVP를 목표로 제작했습니다.

디자인은 초기 AI SaaS 템플릿 느낌을 줄이고, Dovetail, Enterpret, Productboard 같은 실제 고객 피드백 분석 SaaS의 업무툴형 정보 구조를 참고해 리디자인했습니다.
