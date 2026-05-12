import { Suspense } from "react";
import { HomeFooter, HomeHeader } from "@/features/home/components";
import NewsArticleClient from "./NewsArticleClient";

export const metadata = {
  title: "News — Ziphomz Insider",
  description: "Read a news article on Ziphomz Insider.",
};

export default function NewsArticlePage() {
  return (
    <div className="min-h-screen bg-white">
      <HomeHeader />
      <Suspense
        fallback={
          <main className="mx-auto max-w-[900px] px-4 py-10 text-[14px] text-[#64748B] sm:px-6 lg:px-8">
            Loading article…
          </main>
        }
      >
        <NewsArticleClient />
      </Suspense>
      <HomeFooter />
    </div>
  );
}

