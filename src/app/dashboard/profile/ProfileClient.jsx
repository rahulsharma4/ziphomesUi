"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPut } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { buildLoginUrl, useAuth } from "@/context/AuthContext";

export default function ProfileClient() {
  const router = useRouter();
  const { hydrated, isAuthenticated } = useAuth();
  const [status, setStatus] = useState("loading");
  const [errorMessage, setErrorMessage] = useState("");
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(false);
  const [pending, setPending] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (!hydrated) return;
    if (hydrated && !isAuthenticated) {
      const loc = typeof window !== "undefined" ? window.location : null;
      const next = loc ? `${loc.pathname}${loc.search || ""}${loc.hash || ""}` : "";
      router.replace(buildLoginUrl({ next }));
      return;
    }

    let cancelled = false;
    const controller = new AbortController();
    setStatus("loading");
    setErrorMessage("");
    setUser(null);

    apiGet("/api/profile", { signal: controller.signal })
      .then((data) => {
        if (cancelled) return;
        setUser(data.user ?? null);
        setStatus("success");
      })
      .catch((err) => {
        if (cancelled) return;
        if (err && err.name === "AbortError") return;
        setErrorMessage(getErrorMessage(err));
        setStatus("error");
      });

    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [router, hydrated, isAuthenticated]);

  const name = user?.name ?? "—";
  const email = user?.email ?? "—";
  const phone = user?.phone ?? "—";

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-[24px] font-bold text-[#111827] sm:text-[26px]">My Profile</h1>
        <p className="mt-1 text-[14px] text-[#64748B]">Your account details (preview UI).</p>
      </div>

      {status === "loading" ? (
        <p className="text-[14px] font-medium text-[#64748B]">Fetching data...</p>
      ) : status === "error" ? (
        <p className="text-[14px] font-medium text-[#EF4444]">{errorMessage}</p>
      ) : (
        <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm ring-1 ring-black/[0.04] sm:p-8">
          <dl className="grid gap-6 sm:grid-cols-1 sm:max-w-md">
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">Name</dt>
              <dd className="mt-1 text-[16px] font-semibold text-[#111827]">{name}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">Email</dt>
              <dd className="mt-1 text-[16px] font-semibold text-[#111827]">{email}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">Phone</dt>
              <dd className="mt-1 text-[16px] font-semibold text-[#111827]">{phone}</dd>
            </div>
          </dl>
          <div className="mt-8 border-t border-[#F1F5F9] pt-6">
            {!editing ? (
              <button
                type="button"
                onClick={() => {
                  setEditing(true);
                  setSaveError("");
                  setSaveSuccess(false);
                }}
                className="rounded-xl bg-[#216BFF] px-6 py-3 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#1a5ae6]"
              >
                Edit Profile
              </button>
            ) : (
              <form
                className="mt-4 space-y-4 sm:max-w-md"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!user) return;
                  if (pending) return;
                  setPending(true);
                  setSaveError("");
                  setSaveSuccess(false);
                  const fd = new FormData(e.currentTarget);
                  const nextName = String(fd.get("name") ?? "").trim();
                  const nextPhone = String(fd.get("phone") ?? "").replace(/[^0-9]/g, "").slice(-10);
                  try {
                    const updated = await apiPut("/api/profile", { name: nextName, phone: nextPhone });
                    setUser(updated?.user ?? user);
                    setSaveSuccess(true);
                    setEditing(false);
                  } catch (err) {
                    setSaveError(getErrorMessage(err));
                  } finally {
                    setPending(false);
                  }
                }}
              >
                <div>
                  <label className="block text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">
                    Name
                    <input
                      name="name"
                      defaultValue={user?.name ?? ""}
                      className="mt-1 h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] font-semibold text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
                    />
                  </label>
                </div>
                <div>
                  <label className="block text-[12px] font-bold uppercase tracking-wide text-[#94A3B8]">
                    Phone (10 digits)
                    <input
                      name="phone"
                      defaultValue={user?.phone ?? ""}
                      className="mt-1 h-11 w-full rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] px-3 text-[15px] font-semibold text-[#111827] outline-none focus:border-[#216BFF] focus:bg-white focus:ring-2 focus:ring-[#216BFF]/15"
                    />
                  </label>
                </div>
                {saveError ? <p className="text-[13px] font-semibold text-[#EF4444]">{saveError}</p> : null}
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setEditing(false);
                      setSaveError("");
                    }}
                    className="rounded-xl border border-[#E2E8F0] bg-white px-6 py-3 text-[14px] font-bold text-[#334155] shadow-sm transition hover:border-[#216BFF]/35 hover:text-[#216BFF]"
                    disabled={pending}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="rounded-xl bg-[#216BFF] px-6 py-3 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#1a5ae6] disabled:opacity-60"
                    disabled={pending}
                  >
                    {pending ? "Saving..." : "Save"}
                  </button>
                </div>
              </form>
            )}
            {saveSuccess ? (
              <p className="mt-3 text-[13px] font-semibold text-emerald-700">Profile updated.</p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}

