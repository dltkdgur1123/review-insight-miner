# Review Insight Miner — PROJECT_STRUCTURE

## Root

`/opt/data/review-insight-miner`

## Purpose

로그인/결제/자동 크롤링 없이, 사용자가 리뷰·댓글·문의 텍스트를 붙여넣으면 반복 이슈, 고객 불편, FAQ 후보, 답변 초안, 개선 포인트를 보여주는 실제 동작 MVP입니다.

## Current MVP scope

- Next.js + TypeScript + Tailwind CSS
- A안 B2B Insight Dashboard 테마 적용
- 샘플 데이터 3종 제공
  - 쇼핑몰 리뷰
  - 앱/서비스 댓글
  - 고객 문의/CS
- 직접 텍스트 붙여넣기
- 규칙 기반 `mock/analyzer` 분석
- 결과 리포트 카드 표시
- 결과 복사 버튼
- 모바일 반응형 레이아웃

## Out of scope for v1

- 로그인
- 결제
- 자동 크롤링
- 외부 리뷰 채널 연동
- 고객사별 저장/히스토리
- 관리자 페이지
- 실제 고객 데이터 사용
- LLM API 직접 연결

## Directory tree

```text
review-insight-miner/
├── app/
│   ├── globals.css        # Tailwind import + A안 테마 전역 스타일
│   ├── layout.tsx         # Next.js metadata/layout
│   └── page.tsx           # MVP 메인 화면, 입력/샘플/분석/결과/복사 UI
├── lib/
│   ├── analyzer.ts        # 규칙 기반 분석 함수 + 리포트 포맷터
│   ├── sampleData.ts      # 데모 샘플 데이터 3종
│   └── types.ts           # 분석 결과/샘플 타입
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── PROJECT_STRUCTURE.md
```

## Important files

### `app/page.tsx`

- 클라이언트 컴포넌트
- 샘플 데이터 버튼 클릭 시 즉시 분석 결과 생성
- 직접 붙여넣기 후 “분석 결과 보기” 가능
- 결과 대시보드 섹션:
  - 핵심 요약
  - 반복 이슈 TOP 5
  - 고객 불편 포인트
  - FAQ 후보 + 답변 초안
  - 개선 포인트
  - 결과 복사

### `lib/analyzer.ts`

- 현재는 LLM 없이 규칙 기반 분석
- 키워드 패턴 기반으로 반복 이슈/우선순위/개선 액션 생성
- 추후 `llmAnalyzer.ts` 또는 `/api/analyze`로 교체하기 쉽게 분리

### `lib/sampleData.ts`

- 실제 고객 데이터 없이 데모 가능한 공개적 예시 데이터
- 1차 MVP 검증용 기본 입력 소스

## Run commands

이 환경에서는 상위 `/opt/data/.npmrc`의 prefix 설정 때문에 npm 실행 시 빈 userconfig를 사용했습니다.

```bash
cd /opt/data/review-insight-miner
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm install
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm run build
NPM_CONFIG_USERCONFIG=/tmp/empty-npmrc npm run dev -- -H 0.0.0.0 -p 3000
```

## Verification status

- `npm install`: 성공
- `npm run build`: 성공
- Playwright QA: 성공
  - 샘플 데이터 버튼 → 결과 표시 확인
  - 직접 붙여넣기 → 분석 결과 확인
  - 결과 복사 버튼 → 복사 완료 상태 확인
  - 모바일 390px 화면 → 입력/결과 표시 확인
  - 콘솔 에러 없음
- QA screenshots:
  - `/opt/data/review-insight-miner/qa-desktop.png`
  - `/opt/data/review-insight-miner/qa-mobile.png`

## Next extension path

```text
lib/analyzer.ts       # v1 mock/rule analyzer
lib/llmAnalyzer.ts    # v2 LLM API 분석기 추가 후보
app/api/analyze/route.ts # v2 서버 분석 API 후보
Supabase              # v2 로그인/저장/히스토리 후보
```

## Handoff reading order

1. `PROJECT_STRUCTURE.md`
2. `lib/types.ts`
3. `lib/sampleData.ts`
4. `lib/analyzer.ts`
5. `app/page.tsx`
