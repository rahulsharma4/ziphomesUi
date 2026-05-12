"use client";

import { useState } from "react";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import { getOtherTools } from "../data/calculatorNav";
import SaveResultBar from "./SaveResultBar";

const RESIDENCY = ["Resident individual", "NRI", "Foreign national"];

export default function EligibilityTool() {
  const [mode, setMode] = useState("family");
  const [mainRes, setMainRes] = useState("Resident individual");
  const [jointRes, setJointRes] = useState("Resident individual");
  const [mainAge, setMainAge] = useState("");
  const [jointAge, setJointAge] = useState("");
  const [income, setIncome] = useState("");
  const [ownership, setOwnership] = useState("none");
  const [subsidizedHomesPriorCount, setSubsidizedHomesPriorCount] = useState("0");
  const [privateBefore, setPrivateBefore] = useState(false);
  const [checked, setChecked] = useState(false);

  const sidebar = getOtherTools("eligibility-calculator");

  const mainAgeN = Number(mainAge);
  const jointAgeN = Number(jointAge);
  const incomeN = Number(income);

  const checks = (() => {
    const items = [];
    const minAgeOk = Number.isFinite(mainAgeN) ? mainAgeN >= 21 : false;
    items.push({
      ok: minAgeOk,
      label: "Main applicant age",
      detail: minAgeOk ? "Meets minimum age (21+)" : "Enter age 21+ (illustrative minimum)",
    });

    if (mode === "family") {
      const jointOk = Number.isFinite(jointAgeN) ? jointAgeN >= 21 : false;
      items.push({
        ok: jointOk,
        label: "Joint applicant age",
        detail: jointOk ? "Meets minimum age (21+)" : "Enter age 21+ for joint applicant",
      });
    }

    const incomeOk = Number.isFinite(incomeN) ? incomeN > 0 : false;
    items.push({
      ok: incomeOk,
      label: "Household income",
      detail: incomeOk ? `Income entered: ₹${incomeN.toLocaleString("en-IN")}/mo` : "Enter monthly income to proceed",
    });

    items.push({
      ok: true,
      label: "Residency",
      detail: mode === "family" ? `${mainRes} + ${jointRes}` : `${mainRes}`,
    });

    const subsidizedCount = parseInt(String(subsidizedHomesPriorCount ?? "0"), 10);
    const subsidizedOk = !Number.isFinite(subsidizedCount) ? true : subsidizedCount === 0;
    items.push({
      ok: subsidizedOk,
      label: "Subsidised / affordable homes",
      detail:
        subsidizedOk
          ? "No prior subsidised ownership (better eligibility for schemes)"
          : "Prior subsidised ownership may restrict some schemes",
    });

    const ownershipNote =
      ownership === "none"
        ? "No existing property"
        : ownership === "sell_next"
          ? "Own a property to sell next"
          : "Own a property to sell later";
    items.push({
      ok: true,
      label: "Ownership context",
      detail: ownershipNote + (privateBefore ? " · owned private property before" : ""),
    });

    const overallOk = items.every((x) => x.ok);
    const grade = overallOk ? "Looks eligible (indicative)" : "Needs details (indicative)";
    const nextSteps = [
      "Use TDSR + EMI-to-income calculators to check loan comfort.",
      "If you’re selling an existing home, plan the timeline with an agent.",
      "Confirm bank policy + local registration rules before committing.",
    ];
    return { items, overallOk, grade, nextSteps };
  })();

  return (
    <div className="bg-[#F4F7F9]">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Eligibility calculator", href: "/india/tools/eligibility-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[28px] font-bold tracking-tight text-[#0f172a] md:text-[34px]">
          Eligibility calculator
        </h1>
        <p className="mt-2 max-w-[640px] text-[15px] text-[#64748B]">
          A quick check of common buying scenarios in India. Results are illustrative — always confirm with your bank and local
          registration rules.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm md:p-10">
          <section>
            <h2 className="text-[17px] font-bold text-[#0f172a]">Your profile</h2>
            <p className="mt-1 text-[13px] text-[#64748B]">Tell us who is applying.</p>

            <div className="mt-5 inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1">
              {["single", "family"].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMode(m)}
                  className={`rounded-md px-5 py-2 text-[14px] font-semibold capitalize transition ${
                    mode === m
                      ? "bg-white text-[#1e5af0] shadow-sm ring-1 ring-[#BFDBFE]"
                      : "text-[#64748B] hover:text-[#334155]"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Main applicant — residency</span>
                <select
                  value={mainRes}
                  onChange={(e) => setMainRes(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
                >
                  {RESIDENCY.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
              </label>
              {mode === "family" ? (
                <label className="block">
                  <span className="text-[13px] font-semibold text-[#334155]">Joint applicant — residency</span>
                  <select
                    value={jointRes}
                    onChange={(e) => setJointRes(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
                  >
                    {RESIDENCY.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </label>
              ) : null}
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Main applicant — age</span>
                <input
                  type="number"
                  min={21}
                  max={99}
                  placeholder="e.g. 30"
                  value={mainAge}
                  onChange={(e) => setMainAge(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
                />
              </label>
              {mode === "family" ? (
                <label className="block">
                  <span className="text-[13px] font-semibold text-[#334155]">Joint applicant — age</span>
                  <input
                    type="number"
                    min={21}
                    max={99}
                    placeholder="e.g. 28"
                    value={jointAge}
                    onChange={(e) => setJointAge(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
                  />
                </label>
              ) : null}
            </div>

            <label className="mt-6 block">
              <span className="text-[13px] font-semibold text-[#334155]">Total household monthly income</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                <input
                  type="number"
                  min={0}
                  placeholder="0"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pr-3 pl-9 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
                />
              </div>
              <span className="mt-1 block text-[12px] text-[#94A3B8]">Use gross income before tax (illustrative).</span>
            </label>
          </section>

          <section className="mt-10 border-t border-[#F1F5F9] pt-10">
            <h2 className="text-[17px] font-bold text-[#0f172a]">Property ownership</h2>
            <div className="mt-4 flex flex-col gap-2">
              {[
                { id: "none", label: "I don't own any property" },
                { id: "sell_next", label: "I own a property to sell next" },
                { id: "sell_later", label: "I own a property to sell later" },
              ].map((o) => (
                <label
                  key={o.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-[14px] font-medium ${
                    ownership === o.id
                      ? "border-[#1e5af0] bg-[#EFF6FF] text-[#1e3a8a]"
                      : "border-[#E8ECF2] bg-[#FAFBFC] text-[#475569]"
                  }`}
                >
                  <input
                    type="radio"
                    name="own"
                    checked={ownership === o.id}
                    onChange={() => setOwnership(o.id)}
                    className="h-4 w-4 accent-[#1e5af0]"
                  />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>

            <label className="mt-6 block">
              <span className="text-[13px] font-semibold text-[#334155]">How many subsidized / affordable homes have you owned?</span>
              <select
                value={subsidizedHomesPriorCount}
                onChange={(e) => setSubsidizedHomesPriorCount(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none ring-[#1e5af0] focus:ring-2"
              >
                <option value="0">None</option>
                <option value="1">One</option>
                <option value="2">Two or more</option>
              </select>
            </label>

            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#E8ECF2] bg-[#FAFBFC] px-4 py-3">
              <input
                type="checkbox"
                checked={privateBefore}
                onChange={(e) => setPrivateBefore(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#1e5af0]"
              />
              <span className="text-[14px] text-[#475569]">
                I have owned private property before (condo, landed, etc.)
              </span>
            </label>
          </section>

          <button
            type="button"
            onClick={() => setChecked(true)}
            className="mt-10 w-full rounded-xl bg-[#1e5af0] py-3.5 text-[16px] font-bold text-white shadow-sm transition hover:bg-[#1a4fd4]"
          >
            Check my eligibility
          </button>
          <p className="mt-4 text-center text-[12px] leading-relaxed text-[#94A3B8]">
            This tool provides general guidance only and does not replace official bank, RERA, or tax assessments.
          </p>
        </div>

        {checked ? (
          <section className="mt-6 overflow-hidden rounded-2xl border border-[#E8ECF2] bg-white shadow-sm">
            <div className="flex flex-col gap-2 border-b border-[#E8ECF2] bg-[#FAFBFC] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-[#216BFF]">Eligibility summary</p>
                <h2 className="mt-1 text-[18px] font-extrabold text-[#0f294a]">{checks.grade}</h2>
              </div>
              <span
                className={
                  checks.overallOk
                    ? "inline-flex rounded-full bg-emerald-50 px-4 py-2 text-[12px] font-extrabold text-emerald-800 ring-1 ring-emerald-100"
                    : "inline-flex rounded-full bg-amber-50 px-4 py-2 text-[12px] font-extrabold text-amber-900 ring-1 ring-amber-100"
                }
              >
                {checks.overallOk ? "OK" : "Check inputs"}
              </span>
            </div>

            <div className="px-5 py-4">
              <div className="grid gap-3 sm:grid-cols-2">
                {checks.items.map((c) => (
                  <div key={c.label} className="rounded-xl border border-[#E8ECF2] bg-white px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-[13px] font-extrabold text-[#0f294a]">{c.label}</div>
                      <span
                        className={
                          c.ok
                            ? "rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700"
                            : "rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-bold text-rose-700"
                        }
                      >
                        {c.ok ? "OK" : "Fix"}
                      </span>
                    </div>
                    <p className="mt-1 text-[12px] text-[#64748B]">{c.detail}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 rounded-xl bg-[#EFF6FF] px-4 py-3 text-[13px] text-[#1e40af]">
                <p className="font-bold">Next steps</p>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {checks.nextSteps.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        ) : null}

        <SaveResultBar
          toolSlug="eligibility-calculator"
          buildTitle={() => `Eligibility: ${mode} · income ₹${income || 0}/mo`}
          inputs={{
            mode,
            mainRes,
            jointRes,
            mainAge,
            jointAge,
            income,
            ownership,
            subsidizedHomesPriorCount,
            privateBefore,
          }}
          result={{
            overall_ok: checks.overallOk,
            grade: checks.grade,
            checks: checks.items,
          }}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-12">
          <div className="min-w-0 space-y-8 text-[15px] leading-relaxed text-[#475569]">
            <section>
              <h2 className="text-[20px] font-bold text-[#0f172a]">What is the eligibility calculator?</h2>
              <p className="mt-3">
                It helps you structure basic facts — household profile, income, and existing ownership — before you speak to an
                agent or apply for a loan. Use it as a starting point alongside official schemes and grants.
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-[#0f172a]">Who is this calculator for?</h2>
              <p className="mt-3">
                First-time buyers, upgraders, and families planning a joint purchase. If your situation involves decoupling,
                trusts, or overseas assets, seek personalised advice.
              </p>
            </section>
            <section>
              <h2 className="text-[20px] font-bold text-[#0f172a]">Does current ownership affect my next purchase?</h2>
              <p className="mt-3">
                Yes — outstanding loans, stamp duty surcharges, and builder or society lock-in rules can all interact. Ziphomz surfaces the next best
                step: confirm numbers with your bank and adviser.
              </p>
            </section>
          </div>
          <div className="lg:pt-0">
            <OtherCalculatorsSidebar tools={sidebar} />
          </div>
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            items={[
              {
                q: "Is this eligibility result binding?",
                a: "No. It is an educational summary. Eligibility for subsidized, affordable, or private property depends on official rules at the time of application.",
              },
              {
                q: "Can I use this for investment property?",
                a: "You can model income and ownership, but investment purchases have additional stamp duty and loan considerations — verify with a qualified adviser.",
              },
            ]}
          />
        </div>

        <div className="mt-12 border-t border-[#E8ECF2] pt-8">
          <ToolBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              { label: "Eligibility calculator", href: "/india/tools/eligibility-calculator" },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
