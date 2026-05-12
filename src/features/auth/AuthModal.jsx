"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import ZiphomzLogo from "@/features/home/components/ZiphomzLogo";
import { useAuthModal } from "./AuthModalContext";
import { apiPost } from "@/lib/api";
import { getErrorMessage } from "@/lib/error";
import { useAuth } from "@/context/AuthContext";
import PasswordField from "@/features/ui/PasswordField";

function IconClose() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6 6l12 12M18 6L6 18"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconGoogle() {
  return (
    <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg className="h-5 w-5 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg className="h-5 w-5 text-slate-500" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function DividerOr({ label }) {
  return (
    <div className="relative my-7">
      <div className="absolute inset-0 flex items-center" aria-hidden>
        <div className="w-full border-t border-slate-200" />
      </div>
      <div className="relative flex justify-center text-[12px] font-semibold uppercase tracking-wider text-slate-400">
        <span className="bg-white px-4">{label}</span>
      </div>
    </div>
  );
}

const inputClass =
  "h-12 w-full rounded-xl border border-slate-200 bg-slate-50/80 px-4 text-[15px] font-medium text-slate-900 outline-none transition placeholder:font-normal placeholder:text-slate-400 focus:border-[#1e5af0] focus:bg-white focus:ring-4 focus:ring-[#1e5af0]/12";

export default function AuthModal() {
  const { open, mode, setMode, closeAuth } = useAuthModal();
  const { login } = useAuth();
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [pending, setPending] = useState(false);

  const onKey = useCallback(
    (e) => {
      if (e.key === "Escape") closeAuth();
    },
    [closeAuth],
  );

  useEffect(() => {
    if (!open) return undefined;
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onKey]);

  if (!open) return null;

  const isLogin = mode === "login";

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center overflow-y-auto p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/55 backdrop-blur-[3px]"
        aria-label="Close"
        onClick={closeAuth}
      />
      <div className="relative flex w-full max-w-[460px] flex-col overflow-hidden rounded-3xl bg-white shadow-[0_25px_80px_-12px_rgba(15,23,42,0.35)] ring-1 ring-slate-900/[0.06] sm:max-w-[480px] max-h-[calc(100dvh-2rem)] sm:max-h-[calc(100dvh-3rem)]">
        <div
          className="h-1.5 w-full bg-gradient-to-r from-teal-500 via-[#1e5af0] to-violet-500"
          aria-hidden
        />
        <div className="relative flex-1 overflow-y-auto px-7 pb-7 pt-6 sm:px-8 sm:pb-8 sm:pt-7">
          <button
            type="button"
            className="absolute right-4 top-5 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
            onClick={closeAuth}
            aria-label="Close dialog"
          >
            <IconClose />
          </button>

          <div className="mb-5 flex flex-col items-center">
            <div className="rounded-2xl bg-gradient-to-br from-slate-50 to-blue-50/80 px-5 py-3 ring-1 ring-slate-100">
              <ZiphomzLogo href={null} large />
            </div>
          </div>

          <h2
            id="auth-modal-title"
            className="text-center text-[23px] font-bold tracking-tight text-slate-900 sm:text-[24px]"
          >
            {isLogin ? "Welcome back" : "Create your account"}
          </h2>
          <p className="mx-auto mt-2 max-w-[320px] text-center text-[14px] leading-relaxed text-slate-500">
            {isLogin
              ? "Sign in to save homes and get alerts for listings you care about."
              : "Join Ziphomz to save searches, shortlist homes, and never miss a listing."}
          </p>

          <form
            className="mt-7 space-y-3"
            onSubmit={async (e) => {
              e.preventDefault();
              if (pending) return;
              setError("");
              setSuccess("");
              const fd = new FormData(e.currentTarget);

              const email = String(fd.get("email") || "").trim();
              const password = String(fd.get("password") || "");
              const role = String(fd.get("role") || "").trim().toLowerCase();

              if (!email) {
                setError(isLogin ? "Please enter your email or phone number." : "Please enter your email address.");
                return;
              }
              if (!password) {
                setError("Please enter your password.");
                return;
              }

              if (!isLogin) {
                const name = String(fd.get("name") || "").trim();
                const phone = String(fd.get("phone") || "").trim();
                const confirm = String(fd.get("confirm") || "");

                if (role !== "user" && role !== "seller") {
                  setError("Please choose a role: Buyer or Seller.");
                  return;
                }
                if (!name) {
                  setError("Please enter your full name.");
                  return;
                }
                if (!phone) {
                  setError("Please enter your phone number.");
                  return;
                }
                if (!confirm) {
                  setError("Please confirm your password.");
                  return;
                }
                if (password !== confirm) {
                  setError("Passwords do not match.");
                  return;
                }
              }

              setPending(true);
              try {
                if (isLogin) {
                  const data = await apiPost("/api/auth/login", { email, password }, { skipLogoutOn401: true });
                  if (data && typeof data.token === "string") {
                    login(data.token);
                  }
                  closeAuth();
                } else {
                  const payload = {
                    name: String(fd.get("name") || "").trim(),
                    email,
                    phone: String(fd.get("phone") || "").trim(),
                    password,
                    role,
                  };
                  await apiPost("/api/auth/register", payload, { skipLogoutOn401: true });
                  setSuccess("Account created. Please log in.");
                  setMode("login");
                  e.currentTarget.reset();
                }
              } catch (err) {
                setError(getErrorMessage(err));
              } finally {
                setPending(false);
              }
            }}
          >
            {error ? (
              <p className="rounded-xl bg-red-50 px-4 py-3 text-[13px] font-semibold text-red-700 ring-1 ring-red-200" role="alert">
                {error}
              </p>
            ) : null}
            {success ? (
              <p
                className="rounded-xl bg-emerald-50 px-4 py-3 text-[13px] font-semibold text-emerald-700 ring-1 ring-emerald-200"
                role="status"
              >
                {success}
              </p>
            ) : null}
            {!isLogin && (
              <fieldset className="rounded-2xl border border-slate-200 bg-white p-3">
                <legend className="px-1 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">
                  I am signing up as
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <label className="group relative">
                    <input
                      type="radio"
                      name="role"
                      value="user"
                      defaultChecked
                      className="peer sr-only"
                      aria-label="Sign up as Buyer"
                    />
                    <span
                      className={[
                        "flex h-11 w-full items-center justify-center rounded-xl border text-[14px] font-extrabold",
                        "transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1e5af0]/30",
                        "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100",
                        "peer-checked:border-[#1e5af0]/40 peer-checked:bg-[#EFF6FF] peer-checked:text-[#1e5af0]",
                      ].join(" ")}
                    >
                      Buyer
                    </span>
                  </label>
                  <label className="group relative">
                    <input
                      type="radio"
                      name="role"
                      value="seller"
                      className="peer sr-only"
                      aria-label="Sign up as Seller"
                    />
                    <span
                      className={[
                        "flex h-11 w-full items-center justify-center rounded-xl border text-[14px] font-extrabold",
                        "transition focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[#1e5af0]/30",
                        "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100",
                        "peer-checked:border-[#1e5af0]/40 peer-checked:bg-[#EFF6FF] peer-checked:text-[#1e5af0]",
                      ].join(" ")}
                    >
                      Seller
                    </span>
                  </label>
                </div>
              </fieldset>
            )}
            {!isLogin && (
              <input
                type="text"
                name="name"
                placeholder="Full name"
                autoComplete="name"
                className={inputClass}
                required
              />
            )}
            <input
              type="text"
              name="email"
              placeholder={isLogin ? "Email or phone number" : "Email address"}
              autoComplete="email"
              className={inputClass}
              required
            />
            {!isLogin && (
              <input
                type="tel"
                name="phone"
                placeholder="Phone (10 digits)"
                autoComplete="tel"
                className={inputClass}
                required
              />
            )}
            <PasswordField
              name="password"
              placeholder="Password"
              autoComplete={isLogin ? "current-password" : "new-password"}
              required
              inputClassName={inputClass}
            />
            {!isLogin && (
              <PasswordField
                name="confirm"
                placeholder="Confirm password"
                autoComplete="new-password"
                required
                inputClassName={inputClass}
              />
            )}
            <button
              type="submit"
              disabled={pending}
              className="mt-2 flex h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#1e5af0] to-[#3b5bdb] text-[15px] font-bold text-white shadow-lg shadow-blue-500/25 transition hover:brightness-[1.03] active:scale-[0.99]"
            >
              {pending ? (isLogin ? "Signing in..." : "Creating account...") : isLogin ? "Log in" : "Sign up"}
            </button>
          </form>

          <div
            className={`mt-4 flex items-center text-[14px] font-semibold ${isLogin ? "justify-between" : "justify-center"}`}
          >
            {isLogin ? (
              <>
                <button
                  type="button"
                  className="text-slate-500 transition hover:text-[#1e5af0]"
                >
                  Forgot password?
                </button>
                <button
                  type="button"
                  className="text-[#1e5af0] transition hover:underline"
                  onClick={() => setMode("signup")}
                >
                  Sign up
                </button>
              </>
            ) : (
              <button
                type="button"
                className="text-[#1e5af0] transition hover:underline"
                onClick={() => setMode("login")}
              >
                Already have an account? Log in
              </button>
            )}
          </div>

          <DividerOr label="Or continue with" />

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[14px] font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              <IconGoogle />
              Google
            </button>
            <button
              type="button"
              className="flex h-11 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[14px] font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
            >
              <IconFacebook />
              Facebook
            </button>
          </div>

          <button
            type="button"
            className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white text-[14px] font-semibold text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            <IconPhone />
            Phone number
          </button>

          <p className="mt-7 text-center text-[12px] leading-relaxed text-slate-400">
            By continuing, you agree to Ziphomz&apos;s{" "}
            <Link href="/terms" className="font-semibold text-slate-600 hover:text-[#1e5af0] hover:underline">
              Terms
            </Link>{" "}
            &{" "}
            <Link href="/privacy" className="font-semibold text-slate-600 hover:text-[#1e5af0] hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
