"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { login } from "@/context/AuthContext";
import PasswordField from "@/features/ui/PasswordField";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 text-[15px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12";

export default function LoginClient() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const reason = searchParams.get("reason");
  const sessionExpired = reason === "expired";

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      email: String(fd.get("email") || "").trim(),
      password: String(fd.get("password") || ""),
    };
    setPending(true);
    try {
      const data = await apiPost("/api/auth/login", payload, { skipLogoutOn401: true });
      if (data && typeof data.token === "string") {
        login(data.token);
      }
      const next = searchParams.get("next");
      const dest =
        next && typeof next === "string" && next.startsWith("/") && !next.startsWith("//") ? next : "/";
      // Use replace so `reason=expired` doesn't persist in history.
      router.replace(dest);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
      <form
        onSubmit={onSubmit}
        className="w-full max-w-md space-y-3 rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
      >
        <h1 className="text-xl font-bold text-slate-900">Log in</h1>
        {sessionExpired && !error ? (
          <p className="text-sm text-red-600" role="alert">
            Your session expired. Please log in again.
          </p>
        ) : null}
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className={inputClass}
        />
        <PasswordField
          name="password"
          required
          autoComplete="current-password"
          placeholder="Password"
          inputClassName={inputClass}
        />
        <button
          type="submit"
          disabled={pending}
          className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#1e5af0] to-[#3b5bdb] text-[15px] font-bold text-white shadow-lg shadow-blue-500/25 disabled:opacity-60"
        >
          {pending ? "Signing in..." : "Log in"}
        </button>
        <p className="text-center text-sm text-slate-600">
          <Link href="/register" className="font-semibold text-[#1e5af0] hover:underline">
            Create account
          </Link>
        </p>
      </form>
    </div>
  );
}

