"use client";

import { useState } from "react";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import ToolCTACards from "./ToolCTACards";
import { getOtherTools } from "../data/calculatorNav";
import { formatInr } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

const INCOME_CAP_RATIO = 0.3;

export default function MsrTool() {
  const [mode, setMode] = useState("single");
  const [income, setIncome] = useState("6000");
  const [commit, setCommit] = useState("400");
  const [otherPropertyLoan, setOtherPropertyLoan] = useState(false);
  const [builderLinkedPlan, setBuilderLinkedPlan] = useState(false);

  const inc = Number(income.replace(/\D/g, "")) || 0;
  const c = Number(commit.replace(/\D/g, "")) || 0;
  const limit = Math.max(0, INCOME_CAP_RATIO * inc);
  const maxMonthlyMortgage = Math.max(0, limit - c);

  const sidebar = getOtherTools("msr-calculator");

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "EMI-to-income calculator", href: "/india/tools/msr-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[30px] font-bold text-[#0f172a]">EMI-to-income calculator (illustrative)</h1>
        <p className="mt-2 text-[15px] text-[#64748B]">
          Many lenders use a 30–40% of net or gross income sanity check for home loan EMIs. This page uses a simple 30% illustration — not
          a bank offer.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-white shadow-md md:flex">
          <div className="flex-1 space-y-5 p-6 md:p-10">
            <div>
              <span className="text-[13px] font-semibold text-[#334155]">Eligible individuals</span>
              <div className="mt-2 flex gap-4">
                <label className="flex cursor-pointer items-center gap-2 text-[14px]">
                  <input
                    type="radio"
                    checked={mode === "single"}
                    onChange={() => setMode("single")}
                    className="accent-[#1e5af0]"
                  />
                  Single
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-[14px]">
                  <input
                    type="radio"
                    checked={mode === "joint"}
                    onChange={() => setMode("joint")}
                    className="accent-[#1e5af0]"
                  />
                  Joint
                </label>
              </div>
            </div>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Monthly income (₹)</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                <input
                  type="text"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pr-3 pl-9 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Financial commitment (₹)</span>
              <input
                type="text"
                value={commit}
                onChange={(e) => setCommit(e.target.value)}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>
            <div className="flex flex-col gap-3 border-t border-[#F1F5F9] pt-4">
              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-[#475569]">
                <input
                  type="checkbox"
                  checked={otherPropertyLoan}
                  onChange={(e) => setOtherPropertyLoan(e.target.checked)}
                  className="accent-[#1e5af0]"
                />
                Current home loan on another property?
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-[#475569]">
                <input
                  type="checkbox"
                  checked={builderLinkedPlan}
                  onChange={(e) => setBuilderLinkedPlan(e.target.checked)}
                  className="accent-[#1e5af0]"
                />
                Under-construction (builder-linked plan)?
              </label>
            </div>
          </div>
          <div className="border-t border-[#E8ECF2] bg-[#F8FAFC] p-6 md:w-[40%] md:border-t-0 md:border-l md:p-10">
            <p className="text-[13px] text-[#64748B]">Total monthly income</p>
            <p className="text-[22px] font-bold text-[#0f172a]">₹ {formatInr(inc)}</p>
            <p className="mt-4 text-[13px] text-[#64748B]">EMI headroom (30% illustrative)</p>
            <p className="text-[22px] font-bold text-[#0f172a]">₹ {formatInr(limit)}</p>
            <div className="mt-6 rounded-xl border border-[#E8ECF2] bg-white p-4 shadow-inner">
              <p className="text-[12px] font-medium uppercase tracking-wide text-[#64748B]">Monthly loan instalment (headroom)</p>
              <p className="mt-1 text-[28px] font-extrabold text-[#1D4ED8]">₹ {formatInr(maxMonthlyMortgage)}</p>
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-[#64748B]">
              Based on a 30% of gross monthly income illustration, after other commitments. Not a bank offer.
            </p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <h2 className="text-[22px] font-bold text-[#0f172a]">Wonder if you can afford your dream home?</h2>
        </div>
        <ToolCTACards />

        <SaveResultBar
          toolSlug="msr-calculator"
          buildTitle={() => `EMI cap: ₹${formatInr(maxMonthlyMortgage)} /mo`}
          inputs={{ mode, income: inc, commitments: c, otherPropertyLoan, builderLinkedPlan }}
          result={{ limit, maxMonthlyMortgage, ratio: INCOME_CAP_RATIO }}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-6">
            <section className="text-[15px] leading-relaxed text-[#475569]">
              <h2 className="text-[22px] font-bold text-[#0f172a]">What is an EMI-to-income check?</h2>
              <p className="mt-3">
                Lenders often cap total home loan EMI so it stays within a share of your income, alongside other loans. Rules differ by
                bank, product, and whether the property is ready or under construction.
              </p>
            </section>
            <div className="rounded-2xl bg-[#EBF2FF] p-6 md:p-8">
              <h3 className="text-[18px] font-bold text-[#0f172a]">How to read this illustration?</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-[13px] font-bold text-[#1e5af0]">Fixed income, single</p>
                  <p className="mt-2 font-mono text-[14px] text-[#334155]">Loan ÷ Income ≤ 30%</p>
                  <p className="mt-3 text-green-600">✓ Pass</p>
                </div>
                <div className="rounded-xl bg-white p-4 shadow-sm">
                  <p className="text-[13px] font-bold text-[#1e5af0]">Joint application</p>
                  <p className="mt-2 text-[13px] text-[#64748B]">Combined income &amp; combined loan instalments.</p>
                </div>
              </div>
            </div>
          </div>
          <OtherCalculatorsSidebar tools={sidebar} />
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            items={[
              {
                q: "Is 30% fixed for every loan?",
                a: "No — banks use FOIR, LTV, and credit policy that change over time. Use this page as a rough planning band only.",
              },
              {
                q: "How does this relate to TDSR?",
                a: "Both are debt-to-income style checks. Your lender may apply different percentages for self-employed or variable income.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
