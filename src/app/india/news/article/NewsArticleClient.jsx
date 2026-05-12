"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { apiGet } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function fmtDate(d) {
  const v = d ? new Date(d) : null;
  if (!v || Number.isNaN(v.getTime())) return "";
  return v.toLocaleDateString("en-IN", { year: "numeric", month: "short", day: "2-digit" });
}

export default function NewsArticleClient() {
  const searchParams = useSearchParams();
  const slug = useMemo(() => String(searchParams.get("slug") ?? "").trim(), [searchParams]);

  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [article, setArticle] = useState(null);

  const controllerRef = useRef(null);

  const load = useCallback(async () => {
    if (!slug) {
      setStatus("error");
      setErrorMessage("Missing slug");
      return;
    }

    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const r = await apiGet(`/api/news/${encodeURIComponent(slug)}`, { signal: controller.signal });
      setArticle(r?.article ?? null);
      setStatus("ready");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setStatus("error");
      setErrorMessage(getErrorMessage(err));
    }
  }, [slug]);

  useEffect(() => {
    load();
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [load]);

  const cover = String(article?.cover_image_url ?? "").trim();
  const category = String(article?.category ?? "").trim();
  const tags = useMemo(() => {
    const csv = String(article?.tags_csv ?? "").trim();
    if (!csv) return [];
    return csv
      .split(",")
      .map((x) => x.trim())
      .filter(Boolean)
      .slice(0, 12);
  }, [article]);

  return (
    <main className="bg-white">
      <div className="mx-auto max-w-[900px] px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <Link href="/india/news" className="text-[13px] font-semibold text-[#216BFF] hover:underline">
            ← Back to news
          </Link>
        </div>

        {status === "error" ? (
          <div className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
            {errorMessage || "Could not load article"}
          </div>
        ) : null}

        {status === "loading" ? (
          <div className="mt-6 text-[14px] text-[#64748B]">Loading article…</div>
        ) : null}

        {status === "ready" && article ? (
          <>
            <div className="mt-6">
              {category ? (
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#216BFF]">{category}</p>
              ) : null}
              <h1 className="mt-2 text-[30px] font-bold leading-tight text-[#0f294a] md:text-[40px]">
                {String(article.title ?? "")}
              </h1>
              <p className="mt-3 text-[13px] text-[#64748B]">
                {fmtDate(article?.published_at) || fmtDate(article?.created_at)}
              </p>
            </div>

            {cover ? (
              <div className="relative mt-7 aspect-video overflow-hidden rounded-2xl bg-[#EEF2F7]">
                <Image src={cover} alt="" fill className="object-cover" sizes="100vw" priority />
              </div>
            ) : null}

            {article?.excerpt ? <p className="mt-6 text-[16px] text-[#334155]">{article.excerpt}</p> : null}

            <article className="prose prose-slate mt-8 max-w-none">
              <div dangerouslySetInnerHTML={{ __html: String(article.content_html ?? "") }} />
            </article>

            {tags.length ? (
              <div className="mt-10">
                <h2 className="text-[14px] font-bold text-[#0f294a]">Tags</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {tags.map((t) => (
                    <span key={t} className="rounded-full bg-[#EFF6FF] px-3 py-1.5 text-[13px] font-semibold text-[#216BFF]">
                      #{t}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
          </>
        ) : null}
      </div>
    </main>
  );
}

