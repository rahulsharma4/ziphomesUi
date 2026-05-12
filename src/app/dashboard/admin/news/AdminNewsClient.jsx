"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { apiGet, apiPost, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";

function fmtDate(d) {
  const v = d ? new Date(d) : null;
  if (!v || Number.isNaN(v.getTime())) return "";
  return v.toLocaleString("en-IN", { year: "numeric", month: "short", day: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function TextField({ label, value, onChange, placeholder }) {
  return (
    <label className="block">
      <span className="text-[12px] font-bold text-[#0f294a]">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[14px] outline-none ring-[#216BFF] focus:ring-2"
      />
    </label>
  );
}

function TextAreaField({ label, value, onChange, placeholder, rows = 8 }) {
  return (
    <label className="block">
      <span className="text-[12px] font-bold text-[#0f294a]">{label}</span>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="mt-1 w-full rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[14px] outline-none ring-[#216BFF] focus:ring-2"
      />
    </label>
  );
}

function Modal({ open, title, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/40 p-4">
      <div className="w-full max-w-[900px] overflow-hidden rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between gap-2 border-b border-[#E8ECF2] px-5 py-4">
          <div className="text-[16px] font-extrabold text-[#0f294a]">{title}</div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[13px] font-semibold text-[#0f294a]"
          >
            Close
          </button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}

export default function AdminNewsClient() {
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [rows, setRows] = useState([]);
  const [filter, setFilter] = useState("");

  const [editorOpen, setEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    tags_csv: "",
    cover_image_url: "",
    excerpt: "",
    content_html: "",
  });
  const [saving, setSaving] = useState(false);
  const [uploadingCover, setUploadingCover] = useState(false);

  const controllerRef = useRef(null);

  const load = useCallback(async () => {
    if (controllerRef.current) controllerRef.current.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setStatus("loading");
    setErrorMessage("");

    try {
      const qs = new URLSearchParams();
      if (filter) qs.set("status", filter);
      const r = await apiGet(`/api/admin/news?${qs.toString()}`, { signal: controller.signal });
      setRows(Array.isArray(r?.rows) ? r.rows : []);
      setStatus("ready");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      setStatus("error");
      setErrorMessage(getErrorMessage(err));
    }
  }, [filter]);

  useEffect(() => {
    load();
    return () => {
      if (controllerRef.current) controllerRef.current.abort();
    };
  }, [load]);

  const openCreate = useCallback(() => {
    setEditingId(null);
    setForm({
      title: "",
      slug: "",
      category: "",
      tags_csv: "",
      cover_image_url: "",
      excerpt: "",
      content_html: "<p></p>",
    });
    setEditorOpen(true);
  }, []);

  const openEdit = useCallback(async (id) => {
    setSaving(true);
    setErrorMessage("");
    try {
      const r = await apiGet(`/api/admin/news/${id}`);
      const a = r?.article ?? null;
      if (!a) throw new Error("Article not found");
      setEditingId(Number(a.id));
      setForm({
        title: String(a.title ?? ""),
        slug: String(a.slug ?? ""),
        category: String(a.category ?? ""),
        tags_csv: String(a.tags_csv ?? ""),
        cover_image_url: String(a.cover_image_url ?? ""),
        excerpt: String(a.excerpt ?? ""),
        content_html: String(a.content_html ?? ""),
      });
      setEditorOpen(true);
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }, []);

  const save = useCallback(async () => {
    setSaving(true);
    setErrorMessage("");
    try {
      if (!String(form.title ?? "").trim()) throw new Error("Title is required");
      if (!String(form.content_html ?? "").trim()) throw new Error("Content HTML is required");

      if (editingId) {
        await apiPut(`/api/admin/news/${editingId}`, form);
      } else {
        await apiPost(`/api/admin/news`, form);
      }
      setEditorOpen(false);
      await load();
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setSaving(false);
    }
  }, [editingId, form, load]);

  const uploadCover = useCallback(
    async (file) => {
      if (!file) return;
      setUploadingCover(true);
      setErrorMessage("");
      try {
        const fd = new FormData();
        fd.set("image", file);
        const r = await apiPost("/api/admin/news/upload-image", fd);
        const url = String(r?.url ?? "").trim();
        if (!url) throw new Error("Upload failed");
        setForm((f) => ({ ...f, cover_image_url: url }));
      } catch (err) {
        setErrorMessage(getErrorMessage(err));
      } finally {
        setUploadingCover(false);
      }
    },
    [],
  );

  const setArticleStatus = useCallback(
    async (id, nextStatus) => {
      setSaving(true);
      setErrorMessage("");
      try {
        await apiPut(`/api/admin/news/${id}/status`, { status: nextStatus });
        await load();
      } catch (err) {
        setErrorMessage(getErrorMessage(err));
      } finally {
        setSaving(false);
      }
    },
    [load],
  );

  const publishedCount = useMemo(() => rows.filter((r) => r.status === "published").length, [rows]);
  const draftCount = useMemo(() => rows.filter((r) => r.status === "draft").length, [rows]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[22px] font-extrabold text-[#0f294a]">Admin News</h1>
          <p className="mt-1 text-[13px] text-[#64748B]">
            Create / edit articles, then publish to show on{" "}
            <Link className="font-bold text-[#216BFF] hover:underline" href="/india/news">
              /india/news
            </Link>
            .
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={openCreate}
            className="rounded-xl bg-[#216BFF] px-4 py-2.5 text-[13px] font-extrabold text-white hover:bg-[#1a5ae6]"
          >
            New article
          </button>
          <button
            type="button"
            onClick={load}
            className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[13px] font-bold text-[#0f294a]"
            disabled={status === "loading"}
          >
            Refresh
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setFilter("")}
          className={
            filter === ""
              ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
              : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
          }
        >
          All ({rows.length})
        </button>
        <button
          type="button"
          onClick={() => setFilter("published")}
          className={
            filter === "published"
              ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
              : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
          }
        >
          Published ({publishedCount})
        </button>
        <button
          type="button"
          onClick={() => setFilter("draft")}
          className={
            filter === "draft"
              ? "rounded-full bg-[#111827] px-4 py-2 text-[13px] font-extrabold text-white"
              : "rounded-full border border-black/10 bg-white px-4 py-2 text-[13px] font-semibold text-[#111827] hover:bg-[#F9FAFB]"
          }
        >
          Drafts ({draftCount})
        </button>
      </div>

      {status === "error" ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-[14px] text-red-800">
          {errorMessage || "Could not load admin news"}
        </div>
      ) : null}

      {status === "ready" ? (
        <div className="overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white">
          <div className="grid grid-cols-12 gap-3 border-b border-[#E8ECF2] bg-[#FAFBFC] px-4 py-3 text-[12px] font-bold uppercase tracking-wide text-[#64748B]">
            <div className="col-span-5">Title</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-3">Updated</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          <div className="divide-y divide-[#E8ECF2]">
            {rows.map((a) => (
              <div key={a.id} className="grid grid-cols-12 items-center gap-3 px-4 py-3">
                <div className="col-span-5">
                  <div className="text-[14px] font-extrabold text-[#0f294a]">{a.title}</div>
                  <div className="mt-0.5 text-[12px] text-[#64748B]">
                    slug: <span className="font-semibold">{a.slug}</span>
                    {a.category ? (
                      <>
                        {" "}
                        · <span className="font-semibold">{a.category}</span>
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="col-span-2">
                  <span
                    className={
                      a.status === "published"
                        ? "inline-flex rounded-full bg-green-50 px-3 py-1 text-[12px] font-bold text-green-700"
                        : "inline-flex rounded-full bg-[#F1F5F9] px-3 py-1 text-[12px] font-bold text-[#334155]"
                    }
                  >
                    {a.status}
                  </span>
                </div>
                <div className="col-span-3 text-[12px] text-[#64748B]">{fmtDate(a.updated_at || a.created_at)}</div>
                <div className="col-span-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(a.id)}
                    className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-bold text-[#0f294a]"
                    disabled={saving}
                  >
                    Edit
                  </button>
                  {a.status === "published" ? (
                    <button
                      type="button"
                      onClick={() => setArticleStatus(a.id, "draft")}
                      className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-[12px] font-bold text-[#0f294a]"
                      disabled={saving}
                    >
                      Unpublish
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setArticleStatus(a.id, "published")}
                      className="rounded-lg bg-[#111827] px-3 py-1.5 text-[12px] font-extrabold text-white"
                      disabled={saving}
                    >
                      Publish
                    </button>
                  )}
                </div>
              </div>
            ))}

            {!rows.length ? (
              <div className="px-4 py-10 text-center text-[14px] text-[#64748B]">
                No articles yet. Click <span className="font-bold text-[#0f294a]">New article</span>.
              </div>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-[#E8ECF2] bg-white p-6 text-[14px] text-[#64748B]">Loading…</div>
      )}

      <Modal
        open={editorOpen}
        title={editingId ? `Edit article #${editingId}` : "Create new article"}
        onClose={() => {
          if (!saving) setEditorOpen(false);
        }}
      >
        {errorMessage ? (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-[13px] text-red-800">{errorMessage}</div>
        ) : null}

        <div className="grid gap-4 md:grid-cols-2">
          <TextField label="Title" value={form.title} onChange={(v) => setForm((f) => ({ ...f, title: v }))} placeholder="Article title" />
          <TextField
            label="Slug (optional)"
            value={form.slug}
            onChange={(v) => setForm((f) => ({ ...f, slug: v }))}
            placeholder="auto from title"
          />
          <TextField
            label="Category"
            value={form.category}
            onChange={(v) => setForm((f) => ({ ...f, category: v }))}
            placeholder="e.g. Property news"
          />
          <TextField
            label="Tags (csv)"
            value={form.tags_csv}
            onChange={(v) => setForm((f) => ({ ...f, tags_csv: v }))}
            placeholder="e.g. Mumbai, Rental, Investment"
          />
          <div className="md:col-span-2">
            <div className="flex flex-col gap-2">
              <TextField
                label="Cover image URL"
                value={form.cover_image_url}
                onChange={(v) => setForm((f) => ({ ...f, cover_image_url: v }))}
                placeholder="https://... or upload below"
              />
              <div className="flex flex-wrap items-center gap-2">
                <label className="inline-flex cursor-pointer items-center justify-center rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[13px] font-bold text-[#0f294a]">
                  {uploadingCover ? "Uploading…" : "Upload image"}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    disabled={uploadingCover || saving}
                    onChange={(e) => uploadCover((e.target.files && e.target.files[0]) || null)}
                  />
                </label>
                {form.cover_image_url ? (
                  <button
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, cover_image_url: "" }))}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-2.5 text-[13px] font-bold text-[#0f294a]"
                    disabled={uploadingCover || saving}
                  >
                    Clear
                  </button>
                ) : null}
                <span className="text-[12px] text-[#64748B]">Uploads to local `/uploads/news/...` in dev.</span>
              </div>
            </div>
          </div>
          <div className="md:col-span-2">
            <TextAreaField
              label="Excerpt"
              value={form.excerpt}
              onChange={(v) => setForm((f) => ({ ...f, excerpt: v }))}
              placeholder="Short summary (optional)"
              rows={3}
            />
          </div>
          <div className="md:col-span-2">
            <TextAreaField
              label="Content HTML"
              value={form.content_html}
              onChange={(v) => setForm((f) => ({ ...f, content_html: v }))}
              placeholder="<p>...</p>"
              rows={14}
            />
            <p className="mt-2 text-[12px] text-[#64748B]">
              Tip: HTML paste karo (basic <span className="font-mono">&lt;p&gt;</span>, <span className="font-mono">&lt;h2&gt;</span>,{" "}
              <span className="font-mono">&lt;ul&gt;</span> etc). Frontend safe render karta hai.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-2">
          <div className="text-[12px] text-[#64748B]">
            Public URL:{" "}
            <span className="font-mono">
              /india/news/article?slug={encodeURIComponent(String(form.slug || form.title || ""))}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={save}
              disabled={saving}
              className="rounded-xl bg-[#216BFF] px-5 py-2.5 text-[13px] font-extrabold text-white disabled:opacity-60"
            >
              {saving ? "Saving…" : "Save"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

