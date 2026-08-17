import type { AnalysisResult, ImprovementAction, InsightItem } from "./types";

const issuePatterns = [
  { key: "배송/조회", words: ["배송", "조회", "문자", "시작"], area: "운영" as const, action: "배송 상태와 조회 링크를 더 눈에 띄게 안내합니다." },
  { key: "포장 품질", words: ["포장", "박스", "찌그러", "눌려"], area: "제품" as const, action: "박스 완충재와 선물용 포장 기준을 점검합니다." },
  { key: "사이즈/상세 정보", words: ["사이즈", "상세페이지", "비교", "착용샷"], area: "콘텐츠" as const, action: "상세페이지에 비교 이미지, 사이즈 예시, 구매 가이드를 추가합니다." },
  { key: "색상/사진 차이", words: ["색상", "화면", "사진", "어둡"], area: "콘텐츠" as const, action: "실물 색상 안내와 조명별 사진을 보강합니다." },
  { key: "로그인/로딩", words: ["로그인", "멈", "로딩", "느려"], area: "제품" as const, action: "첫 화면 성능과 로그인 실패/대기 상태를 우선 점검합니다." },
  { key: "사용법/메뉴 혼란", words: ["어디", "찾기 어렵", "설명", "직관", "사용법"], area: "콘텐츠" as const, action: "첫 사용자 안내, 메뉴 라벨, 도움말 위치를 개선합니다." },
  { key: "교환/환불 절차", words: ["교환", "환불", "처리", "절차"], area: "운영" as const, action: "교환/환불 절차와 처리 기간을 FAQ와 자동 답변에 고정합니다." },
  { key: "쿠폰/결제 조건", words: ["결제", "쿠폰", "적용", "조건"], area: "운영" as const, action: "결제/쿠폰 조건을 입력 단계에서 명확히 노출합니다." },
];

const negativeWords = ["아쉽", "어렵", "느려", "불안", "복잡", "헷갈", "안 좋", "안 된", "문의", "문제", "오래"];
const positiveWords = ["괜찮", "친절", "유용", "빨랐", "재구매", "깔끔"];

function splitLines(text: string) {
  return text
    .split(/\n|(?<=[.!?。])/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function countMatches(lines: string[], words: string[]) {
  return lines.filter((line) => words.some((word) => line.includes(word))).length;
}

function priority(count: number): InsightItem["priority"] {
  if (count >= 3) return "High";
  if (count === 2) return "Medium";
  return "Low";
}

function fallbackIssues(lines: string[]): InsightItem[] {
  return lines.slice(0, 3).map((line, index) => ({
    title: ["초기 문의 분류 필요", "고객 표현 정리 필요", "반복 질문 후보"][index] ?? "고객 의견",
    evidence: line,
    count: 1,
    priority: "Low",
  }));
}

export function analyzeReviews(text: string): AnalysisResult {
  const lines = splitLines(text);
  const source = lines.length ? lines : ["샘플 또는 고객 텍스트를 입력하면 분석 결과가 이곳에 표시됩니다."];

  const matched = issuePatterns
    .map((pattern) => {
      const related = source.filter((line) => pattern.words.some((word) => line.includes(word)));
      return {
        title: pattern.key,
        evidence: related[0] ?? "관련 문장이 감지되었습니다.",
        count: countMatches(source, pattern.words),
        priority: priority(countMatches(source, pattern.words)),
        area: pattern.area,
        action: pattern.action,
      };
    })
    .filter((item) => item.count > 0)
    .sort((a, b) => b.count - a.count || a.title.localeCompare(b.title));

  const repeatedIssues: InsightItem[] = (matched.length ? matched : fallbackIssues(source)).slice(0, 5).map(({ title, evidence, count, priority }) => ({ title, evidence, count, priority }));

  const painPoints = repeatedIssues.slice(0, 4).map((item) => ({
    ...item,
    title: `${item.title} 불편`,
    evidence: item.evidence.replace(/^고객 [A-Z]: /, ""),
  }));

  const improvements: ImprovementAction[] = matched.slice(0, 5).map((item) => ({
    area: item.area,
    action: item.action,
    reason: `${item.title} 관련 언급이 ${item.count}회 감지되었습니다.`,
  }));

  if (!improvements.length) {
    improvements.push({ area: "운영", action: "입력 텍스트를 문의 유형별로 태깅하고 반복 표현을 수집합니다.", reason: "아직 강한 패턴이 적어 기본 분류부터 필요합니다." });
  }

  const faqs = repeatedIssues.slice(0, 4).map((item) => ({
    question: `${item.title}에 대해 고객에게 어떻게 안내하면 좋을까요?`,
    answerDraft: `문의주셔서 감사합니다. ${item.title} 관련 불편을 줄이기 위해 현재 확인 중이며, 필요한 경우 처리 방법과 예상 일정을 함께 안내드리겠습니다.`,
  }));

  const replyDrafts = faqs.slice(0, 3).map((faq) => faq.answerDraft);
  const negCount = source.filter((line) => negativeWords.some((word) => line.includes(word))).length;
  const posCount = source.filter((line) => positiveWords.some((word) => line.includes(word))).length;
  const detectedTone = negCount > posCount ? "불편/문의 중심" : posCount > negCount ? "긍정+개선 요청 혼합" : "중립/정보 요청 중심";

  return {
    summary: [
      `총 ${source.length}개 문장에서 ${repeatedIssues.length}개의 주요 반복 이슈를 감지했습니다.`,
      `고객 반응은 ${detectedTone}이며, 우선 확인할 영역은 ${repeatedIssues[0]?.title ?? "고객 문의 분류"}입니다.`,
      "FAQ와 답변 초안을 함께 정리해 운영자가 바로 후속 조치할 수 있게 구성했습니다.",
    ],
    repeatedIssues,
    painPoints,
    faqs,
    replyDrafts,
    improvements,
    priorityActions: improvements.slice(0, 3).map((item) => `${item.area}: ${item.action}`),
    meta: {
      lineCount: source.length,
      detectedTone,
      topKeywords: repeatedIssues.map((issue) => issue.title),
    },
  };
}

export function formatReport(result: AnalysisResult) {
  return [
    "Review Insight Miner 분석 리포트",
    "",
    "[요약]",
    ...result.summary.map((item) => `- ${item}`),
    "",
    "[반복 이슈]",
    ...result.repeatedIssues.map((item) => `- ${item.title} (${item.count}회, ${item.priority}): ${item.evidence}`),
    "",
    "[FAQ 후보]",
    ...result.faqs.map((item) => `Q. ${item.question}\nA. ${item.answerDraft}`),
    "",
    "[개선 포인트]",
    ...result.improvements.map((item) => `- ${item.area}: ${item.action} (${item.reason})`),
  ].join("\n");
}
