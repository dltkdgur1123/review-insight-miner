import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Review Insight Miner",
  description: "리뷰·댓글·문의 텍스트에서 반복 이슈와 개선 포인트를 정리하는 미니 SaaS MVP",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
