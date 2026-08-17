"use client";

import { useMemo, useState } from "react";
import { analyzeReviews, formatReport } from "../lib/analyzer";
import { sampleData } from "../lib/sampleData";
import type { AnalysisResult, InsightItem, SampleKey } from "../lib/types";

const sampleKeys = Object.keys(sampleData) as SampleKey[];

function PriorityBadge({ value }: { value: InsightItem["priority"] }) {
  const className = value === "High"
    ? "border-amber-200 bg-amber-50 text-amber-700"
    : value === "Medium"
      ? "border-blue-200 bg-blue-50 text-blue-700"
      : "border-slate-200 bg-slate-50 text-slate-600";
  return <span className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold ${className}`}>{value}</span>;
}

function Panel({ title, action, children }: { title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="flex min-h-12 items-center justify-between gap-3 border-b border-slate-100 px-4 py-3">
        <h2 className="text-sm font-semibold text-slate-950">{title}</h2>
        {action}
      </div>
      <div className="p-4">{children}</div>
    </section>
  );
}

function EmptyReport() {
  return (
    <div className="grid h-full min-h-[520px] place-items-center border border-dashed border-slate-300 bg-white">
      <div className="max-w-sm text-center">
        <p className="text-sm font-semibold text-slate-950">분석할 텍스트를 선택하거나 붙여넣으세요.</p>
        <p className="mt-2 text-sm leading-6 text-slate-500">
          샘플 데이터만 눌러도 반복 이슈, FAQ 후보, 답변 초안, 개선 포인트가 생성됩니다.
        </p>
      </div>
    </div>
  );
}

function SummaryRows({ result }: { result: AnalysisResult }) {
  return (
    <div className="grid grid-cols-1 border border-slate-200 bg-white md:grid-cols-3">
      <div className="border-b border-slate-200 p-4 md:border-b-0 md:border-r">
        <p className="text-xs font-medium text-slate-500">Detected tone</p>
        <p className="mt-1 text-lg font-semibold text-slate-950">{result.meta.detectedTone}</p>
      </div>
      <div className="border-b border-slate-200 p-4 md:border-b-0 md:border-r">
        <p className="text-xs font-medium text-slate-500">Analyzed lines</p>
        <p className="mt-1 text-lg font-semibold text-slate-950">{result.meta.lineCount}</p>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-slate-500">Top issue</p>
        <p className="mt-1 text-lg font-semibold text-slate-950">{result.repeatedIssues[0]?.title ?? "-"}</p>
      </div>
    </div>
  );
}

function ResultReport({ result, onCopy, copied }: { result: AnalysisResult; onCopy: () => void; copied: boolean }) {
  return (
    <div className="space-y-4">
      <SummaryRows result={result} />

      <Panel title="Executive summary">
        <ul className="space-y-2">
          {result.summary.map((item) => (
            <li key={item} className="flex gap-2 text-sm leading-6 text-slate-700">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Panel>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <Panel title="Repeated issues">
          <div className="overflow-hidden border border-slate-200">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="border-b border-slate-200 px-3 py-2">Issue</th>
                  <th className="border-b border-slate-200 px-3 py-2">Count</th>
                  <th className="border-b border-slate-200 px-3 py-2">Priority</th>
                </tr>
              </thead>
              <tbody>
                {result.repeatedIssues.map((issue) => (
                  <tr key={issue.title} className="border-b border-slate-100 last:border-0">
                    <td className="px-3 py-3 align-top">
                      <p className="font-medium text-slate-950">{issue.title}</p>
                      <p className="mt-1 max-w-xl text-xs leading-5 text-slate-500">{issue.evidence}</p>
                    </td>
                    <td className="px-3 py-3 align-top text-slate-700">{issue.count}</td>
                    <td className="px-3 py-3 align-top"><PriorityBadge value={issue.priority} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Panel>

        <Panel title="Customer pain points">
          <div className="space-y-2">
            {result.painPoints.map((pain) => (
              <div key={pain.title} className="border border-slate-200 bg-white p-3">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-slate-950">{pain.title}</p>
                  <span className="text-xs text-slate-500">{pain.count} mentions</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">{pain.evidence}</p>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="grid gap-4 xl:grid-cols-2">
        <Panel title="FAQ candidates and reply drafts">
          <div className="space-y-3">
            {result.faqs.map((faq, index) => (
              <article key={faq.question} className="border border-slate-200 bg-white p-3">
                <p className="text-xs font-semibold text-slate-500">FAQ {index + 1}</p>
                <p className="mt-1 text-sm font-medium text-slate-950">Q. {faq.question}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">A. {faq.answerDraft}</p>
              </article>
            ))}
          </div>
        </Panel>

        <Panel title="Improvement actions">
          <div className="space-y-2">
            {result.improvements.map((item) => (
              <div key={`${item.area}-${item.action}`} className="grid gap-2 border border-slate-200 bg-white p-3 md:grid-cols-[72px_1fr]">
                <span className="h-fit rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-center text-xs font-semibold text-slate-700">{item.area}</span>
                <div>
                  <p className="text-sm font-medium text-slate-950">{item.action}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-500">{item.reason}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>

      <div className="sticky bottom-0 flex items-center justify-between gap-3 border border-slate-200 bg-white/95 p-3 backdrop-blur">
        <p className="text-xs text-slate-500">현재 결과는 저장되지 않습니다. 필요한 경우 리포트를 복사해 사용하세요.</p>
        <button onClick={onCopy} className="rounded-md bg-slate-950 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">
          {copied ? "복사 완료" : "결과 복사"}
        </button>
      </div>
    </div>
  );
}

export default function Home() {
  const [text, setText] = useState("");
  const [activeSample, setActiveSample] = useState<SampleKey | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [copied, setCopied] = useState(false);

  const hasText = text.trim().length > 0;
  const reportText = useMemo(() => (result ? formatReport(result) : ""), [result]);

  function loadSample(key: SampleKey) {
    setText(sampleData[key].text);
    setActiveSample(key);
    setResult(analyzeReviews(sampleData[key].text));
    setCopied(false);
  }

  function analyze() {
    if (!hasText) return;
    setResult(analyzeReviews(text));
    setCopied(false);
  }

  async function copyReport() {
    if (!reportText) return;
    try {
      const helper = document.createElement("textarea");
      helper.value = reportText;
      helper.setAttribute("readonly", "true");
      helper.style.position = "fixed";
      helper.style.opacity = "0";
      document.body.appendChild(helper);
      helper.select();
      document.execCommand("copy");
      document.body.removeChild(helper);
    } finally {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f7f9] text-slate-950">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-4 md:flex-row md:items-center md:justify-between lg:px-6">
          <div>
            <div className="flex items-center gap-2">
              <div className="h-2.5 w-2.5 rounded-full bg-blue-600" />
              <p className="text-sm font-semibold text-slate-950">Review Insight Miner</p>
              <span className="rounded border border-slate-200 px-1.5 py-0.5 text-[11px] font-medium text-slate-500">MVP</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">리뷰·댓글·문의에서 반복 이슈와 개선 액션을 추출합니다.</p>
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <span className="rounded border border-slate-200 bg-slate-50 px-2 py-1">No login</span>
            <span className="rounded border border-slate-200 bg-slate-50 px-2 py-1">No crawling</span>
            <span className="rounded border border-slate-200 bg-slate-50 px-2 py-1">Rule analyzer</span>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-4 px-4 py-4 lg:grid-cols-[420px_1fr] lg:px-6">
        <aside className="space-y-4 lg:sticky lg:top-4 lg:h-[calc(100vh-2rem)] lg:overflow-auto">
          <Panel title="Source text">
            <div className="mb-3 grid gap-2">
              {sampleKeys.map((key) => (
                <button
                  key={key}
                  onClick={() => loadSample(key)}
                  className={`border px-3 py-2 text-left text-sm transition ${activeSample === key ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white hover:border-slate-300"}`}
                >
                  <span className="font-medium text-slate-950">{sampleData[key].label}</span>
                  <span className="mt-0.5 block text-xs leading-5 text-slate-500">{sampleData[key].description}</span>
                </button>
              ))}
            </div>
            <textarea
              value={text}
              onChange={(event) => {
                setText(event.target.value);
                setActiveSample(null);
              }}
              placeholder="리뷰, 댓글, 문의 텍스트를 여러 줄로 붙여넣으세요."
              className="min-h-[360px] w-full resize-y border border-slate-300 bg-white p-3 text-sm leading-6 text-slate-800 outline-none placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
            <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
              <button onClick={analyze} disabled={!hasText} className="rounded-md bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300">
                분석 실행
              </button>
              <button
                onClick={() => { setText(""); setResult(null); setActiveSample(null); }}
                className="rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                초기화
              </button>
            </div>
          </Panel>

          <Panel title="Report format">
            <ol className="space-y-2 text-sm text-slate-600">
              <li>1. Executive summary</li>
              <li>2. Repeated issues</li>
              <li>3. Customer pain points</li>
              <li>4. FAQ candidates</li>
              <li>5. Improvement actions</li>
            </ol>
          </Panel>
        </aside>

        <section className="min-w-0">
          <div className="mb-3 flex items-center justify-between border border-slate-200 bg-white px-4 py-3">
            <div>
              <h1 className="text-base font-semibold text-slate-950">Insight report</h1>
              <p className="mt-0.5 text-xs text-slate-500">Dovetail / Enterpret / Productboard식 업무툴 레이아웃 기준</p>
            </div>
            <span className="text-xs text-slate-500">{result ? "Generated" : "Waiting for input"}</span>
          </div>
          {result ? <ResultReport result={result} onCopy={copyReport} copied={copied} /> : <EmptyReport />}
        </section>
      </div>
    </main>
  );
}
