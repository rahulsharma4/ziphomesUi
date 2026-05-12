"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import PasswordField from "@/features/ui/PasswordField";

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 text-[15px] font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12";

export default function RegisterPage() {
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const router = useRouter();
  const [role, setRole] = useState("user");

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || "").trim(),
      email: String(fd.get("email") || "").trim(),
      phone: String(fd.get("phone") || "").trim(),
      password: String(fd.get("password") || ""),
      role,
    };
    setPending(true);
    try {
      await apiPost("/api/auth/register", payload, { skipLogoutOn401: true });
      router.push("/login");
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
        <h1 className="text-xl font-bold text-slate-900">Create account</h1>
        {error ? (
          <p className="text-sm text-red-600" role="alert">
            {error}
          </p>
        ) : null}
        <div className="rounded-xl border border-slate-200 bg-white px-4 py-3">
          <p className="text-[12px] font-bold uppercase tracking-wide text-slate-500">I am signing up as</p>
          <div className="mt-2 flex flex-wrap gap-3 text-[14px] font-semibold text-slate-700">
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="role"
                value="user"
                checked={role === "user"}
                onChange={() => setRole("user")}
              />
              Buyer
            </label>
            <label className="inline-flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="role"
                value="seller"
                checked={role === "seller"}
                onChange={() => setRole("seller")}
              />
              Seller
            </label>
          </div>
        </div>
        <input
          name="name"
          type="text"
          required
          autoComplete="name"
          placeholder="Full name"
          className={inputClass}
        />
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className={inputClass}
        />
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          placeholder="Phone (10 digits)"
          className={inputClass}
        />
        <PasswordField
          name="password"
          required
          autoComplete="new-password"
          placeholder="Password"
          inputClassName={inputClass}
        />
        <button
          type="submit"
          disabled={pending}
          className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#1e5af0] to-[#3b5bdb] text-[15px] font-bold text-white shadow-lg shadow-blue-500/25 disabled:opacity-60"
        >
          {pending ? "Creating account..." : "Sign up"}
        </button>
        <p className="text-center text-sm text-slate-600">
          <Link href="/login" className="font-semibold text-[#1e5af0] hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  );
}
