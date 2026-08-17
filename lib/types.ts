export type SampleKey = "commerce" | "app" | "cs";

export type InsightItem = {
  title: string;
  evidence: string;
  count: number;
  priority: "High" | "Medium" | "Low";
};

export type FaqItem = {
  question: string;
  answerDraft: string;
};

export type ImprovementAction = {
  area: "제품" | "운영" | "콘텐츠";
  action: string;
  reason: string;
};

export type AnalysisResult = {
  summary: string[];
  repeatedIssues: InsightItem[];
  painPoints: InsightItem[];
  faqs: FaqItem[];
  replyDrafts: string[];
  improvements: ImprovementAction[];
  priorityActions: string[];
  meta: {
    lineCount: number;
    detectedTone: string;
    topKeywords: string[];
  };
};
