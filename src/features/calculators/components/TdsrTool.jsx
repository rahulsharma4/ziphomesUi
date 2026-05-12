"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import ToolCTACards from "./ToolCTACards";
import { getOtherTools } from "../data/calculatorNav";
import { formatInr, loanFromPayment } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

const TDSR_CAP = 0.55;

export default function TdsrTool() {
  const [applicant, setApplicant] = useState("single");
  const [fixed, setFixed] = useState("8000");
  const [variable, setVariable] = useState("0");
  const [commitments, setCommitments] = useState("500");
  const [showVar, setShowVar] = useState(false);
  const [showAffordableLoanNotes, setShowAffordableLoanNotes] = useState(false);

  const fixedN = Number(fixed.replace(/\D/g, "")) || 0;
  const varN = Number(variable.replace(/\D/g, "")) || 0;
  const comN = Number(commitments.replace(/\D/g, "")) || 0;
  const assessedIncome = fixedN + varN * 0.7;
  const capInstallment = Math.max(0, TDSR_CAP * assessedIncome - comN);
  const maxLoan = useMemo(
    () => loanFromPayment(capInstallment, 3.5, 25),
    [capInstallment],
  );

  const sidebar = getOtherTools("tdsr-calculator");

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "TDSR calculator", href: "/india/tools/tdsr-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[30px] font-bold text-[#0f172a]">TDSR calculator India</h1>
        <p className="mt-2 max-w-[720px] text-[15px] text-[#64748B]">
          Total Debt Servicing Ratio caps monthly debt repayments at 55% of gross monthly income (illustrative — banks apply haircuts
          to variable income).
        </p>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-md md:flex md:p-0">
          <div className="flex-1 space-y-5 md:p-10">
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Apply for a loan as</span>
              <select
                value={applicant}
                onChange={(e) => setApplicant(e.target.value)}
                className="mt-2 w-full max-w-xs rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              >
                <option value="single">Single</option>
                <option value="joint">Joint</option>
              </select>
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Monthly fixed income (₹)</span>
              <input
                type="text"
                inputMode="numeric"
                value={fixed}
                onChange={(e) => setFixed(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Monthly variable income (₹)</span>
              <input
                type="text"
                inputMode="numeric"
                value={variable}
                onChange={(e) => setVariable(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Monthly financial commitments (₹)</span>
              <input
                type="text"
                inputMode="numeric"
                value={commitments}
                onChange={(e) => setCommitments(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>
          </div>
          <div className="mt-6 rounded-xl bg-[#EBF2FF] p-6 md:mt-0 md:flex md:w-[42%] md:flex-col md:justify-between md:rounded-none md:rounded-r-2xl md:p-10">
            <div>
              <p className="text-[13px] text-[#475569]">Monthly instalment limit</p>
              <p className="mt-1 text-[34px] font-extrabold text-[#1e5af0]">₹ {formatInr(capInstallment)}</p>
              <p className="mt-2 text-[13px] text-[#64748B]">
                Approx. max loan (25 yrs @ 3.5%): <strong>₹ {formatInr(maxLoan)}</strong>
              </p>
              <p className="mt-4 text-[12px] leading-relaxed text-[#64748B]">
                Based on {Math.round(TDSR_CAP * 100)}% TDSR on assessed income (fixed + 70% of variable) minus other commitments.
              </p>
            </div>
            <div className="mt-6 rounded-xl border border-white/80 bg-white/90 p-4 shadow-sm">
              <p className="text-[13px] font-semibold text-[#0f172a]">Get the best mortgage rates</p>
              <p className="mt-1 text-[12px] text-[#64748B]">View latest indicative packages when you are ready to apply.</p>
              <a href="/find-agent" className="mt-3 inline-block text-[13px] font-bold text-[#1e5af0] hover:underline">
                View latest mortgage rates →
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-6 text-[14px] text-[#475569]">
          <label className="flex cursor-pointer items-center gap-2">
            <input type="checkbox" checked={showVar} onChange={(e) => setShowVar(e.target.checked)} className="accent-[#1e5af0]" />
            Show components for variable income
          </label>
          <label className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={showAffordableLoanNotes}
              onChange={(e) => setShowAffordableLoanNotes(e.target.checked)}
              className="accent-[#1e5af0]"
            />
            Show affordable / subsidised loan notes
          </label>
        </div>
        {showVar ? (
          <p className="mt-2 text-[13px] text-[#64748B]">
            Assessed variable component used: 70% of ₹ {formatInr(varN)} = ₹ {formatInr(varN * 0.7)}.
          </p>
        ) : null}

        <SaveResultBar
          toolSlug="tdsr-calculator"
          buildTitle={() => `TDSR: cap ₹${formatInr(capInstallment)} /mo`}
          inputs={{
            applicant,
            fixed: fixedN,
            variable: varN,
            commitments: comN,
            assessedIncome,
            showVar,
            showAffordableLoanNotes,
          }}
          result={{ capInstallment, maxLoan }}
        />

        <ToolCTACards />

        <div className="mt-16 rounded-2xl bg-[#EBF2FF] p-6 md:p-10">
          <h2 className="text-[20px] font-bold text-[#0f172a]">How to calculate your TDSR?</h2>
          <p className="mt-2 text-[14px] text-[#475569]">
            Banks compare your monthly debt obligations (including the new mortgage) against gross income, subject to a 55% cap.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {["Fixed income, single", "Variable income, single", "Joint — fixed", "Joint — variable"].map((label) => (
              <div key={label} className="rounded-xl bg-white p-4 shadow-sm">
                <p className="text-[13px] font-bold text-[#1e5af0]">{label}</p>
                <p className="mt-2 text-[13px] text-[#64748B]">Monthly debts ÷ gross income ≤ 55%</p>
                <p className="mt-3 text-[20px]">✓ Pass</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-6 text-[15px] text-[#475569]">
            <h2 className="text-[22px] font-bold text-[#0f172a]">What is TDSR?</h2>
            <p>
              It is a safeguard to ensure borrowers do not over-leverage. Different banks may treat bonuses, rental income, and
              existing loans slightly differently.
            </p>
            <h3 className="text-[18px] font-bold text-[#0f172a]">Read more on TDSR</h3>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&q=80",
                "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80",
                "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400&q=80",
              ].map((src, i) => (
                <article key={src} className="overflow-hidden rounded-xl border border-[#E8ECF2] bg-white shadow-sm">
                  <div className="relative aspect-4/3">
                    <Image src={src} alt="" fill className="object-cover" sizes="200px" />
                  </div>
                  <div className="p-3">
                    <p className="text-[13px] font-bold text-[#0f172a]">Understanding TDSR in 2026 — part {i + 1}</p>
                    <p className="mt-1 text-[11px] text-[#94A3B8]">Guides · Ziphomz</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <OtherCalculatorsSidebar tools={sidebar} />
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            items={[
              { q: "What is TDSR?", a: "A cap on total monthly debt repayments as a share of gross monthly income (typically 55%)." },
              {
                q: "Do Indian banks use a similar debt cap?",
                a: "Lenders use FOIR / LTI style checks; exact haircuts and eligible income differ by bank and product — confirm with your loan officer.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
