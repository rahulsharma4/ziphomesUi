"use client";

import { useMemo, useState } from "react";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import { getOtherTools } from "../data/calculatorNav";
import { formatInr, pmt } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

const STAGES = [
  { id: "opt", label: "Option fee", pct: 5 },
  { id: "spa", label: "Sale & purchase agreement", pct: 15 },
  { id: "fd", label: "Foundation work", pct: 10 },
  { id: "rc", label: "Reinforced concrete", pct: 10 },
  { id: "bw", label: "Brick walls", pct: 5 },
  { id: "rf", label: "Roofing / ceiling", pct: 5 },
  { id: "me", label: "MEP / plastering", pct: 5 },
  { id: "cp", label: "Car park / roads / drains", pct: 5 },
  { id: "top", label: "TOP", pct: 25 },
  { id: "csc", label: "CSC", pct: 15 },
];

export default function ProgressiveTool() {
  const [ptype, setPtype] = useState("private");
  const [price, setPrice] = useState("1500000");
  const [tenure, setTenure] = useState(30);
  const [ltv, setLtv] = useState(75);
  const [rate, setRate] = useState(3.2);
  const [useMortgage, setUseMortgage] = useState(true);
  const [firstTimer, setFirstTimer] = useState(true);

  const p = Number(price.replace(/\D/g, "")) || 0;
  const loan = Math.round((p * ltv) / 100);
  const initialPct = 20;
  const initialAmt = Math.round((p * initialPct) / 100);
  const monthly = useMemo(() => pmt(loan, rate, tenure), [loan, rate, tenure]);

  const sidebar = getOtherTools("progressive-payments-calculator");

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Progressive payments calculator", href: "/india/tools/progressive-payments-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[30px] font-bold text-[#0f172a]">Progressive payments calculator</h1>
        <p className="mt-2 text-[15px] text-[#64748B]">
          Typical under-construction payment schedule (illustrative). Actual milestones vary by builder and RERA agreement.
        </p>

        <div className="mt-4 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-3 text-[13px] text-[#1e40af]">
          Payment schedules for resale ready homes differ.{" "}
          <a href="/india/new-launches" className="font-bold underline">
            Browse new launches
          </a>
          .
        </div>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-[#FAFBFC] p-6 shadow-sm md:p-8">
          <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-white p-1">
            <button
              type="button"
              onClick={() => setPtype("affordable")}
              className={`rounded-md px-4 py-2 text-[14px] font-semibold ${
                ptype === "affordable" ? "bg-[#1e5af0] text-white" : "text-[#64748B]"
              }`}
            >
              Affordable housing
            </button>
            <button
              type="button"
              onClick={() => setPtype("private")}
              className={`rounded-md px-4 py-2 text-[14px] font-semibold ${ptype === "private" ? "bg-[#1e5af0] text-white" : "text-[#64748B]"}`}
            >
              Private
            </button>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Purchase price</span>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                <input
                  type="text"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full rounded-lg border border-[#E2E8F0] bg-white py-2.5 pr-3 pl-9 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </div>
            </label>
            <label className="block">
              <span className="text-[13px] font-semibold text-[#334155]">Repayment period (years)</span>
              <input
                type="number"
                min={5}
                max={35}
                value={tenure}
                onChange={(e) => setTenure(Number(e.target.value))}
                className="mt-2 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-[13px] font-semibold text-[#334155]">Loan-to-value: {ltv}%</span>
              <input
                type="range"
                min={0}
                max={75}
                value={ltv}
                onChange={(e) => setLtv(Number(e.target.value))}
                className="mt-2 w-full accent-[#22C55E]"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="text-[13px] font-semibold text-[#334155]">Interest rate: {rate}%</span>
              <input
                type="range"
                min={1}
                max={8}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="mt-2 w-full accent-[#F97316]"
              />
            </label>
          </div>

          <p className="mt-6 text-[14px] text-[#475569]">
            Total amount financed over {tenure} years (loan): <strong>₹ {formatInr(loan)}</strong> · Estimated monthly:{" "}
            <strong>₹ {formatInr(monthly)}</strong> {useMortgage ? "(included in model)" : ""}
          </p>

          <div className="mt-6 flex flex-wrap gap-6 border-t border-[#E8ECF2] pt-6 text-[14px] text-[#475569]">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={useMortgage} onChange={(e) => setUseMortgage(e.target.checked)} className="accent-[#1e5af0]" />
              Use my mortgage repayment
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={firstTimer} onChange={(e) => setFirstTimer(e.target.checked)} className="accent-[#1e5af0]" />
              First-time buyer
            </label>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
            <h2 className="text-[16px] font-bold text-[#0f172a]">1. Initial payment</h2>
            <div className="mx-auto mt-6 flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-[#1e5af0] border-t-[#93C5FD] text-center text-[14px] font-bold text-[#0f172a]">
              ₹ {formatInr(initialAmt)}
            </div>
            <ul className="mt-6 space-y-2 text-[14px] text-[#475569]">
              <li className="flex justify-between border-b border-[#F1F5F9] py-2">
                <span>Option + S&amp;P (illustrative)</span>
                <span className="font-semibold">20%</span>
              </li>
              <li className="flex justify-between py-2">
                <span>Stamp duty / legal (estimate)</span>
                <span className="font-semibold">—</span>
              </li>
            </ul>
          </div>
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm">
            <h2 className="text-[16px] font-bold text-[#0f172a]">2. Subsequent payments by stage</h2>
            <div className="relative mt-6 pl-6">
              <div className="absolute bottom-2 left-[7px] top-2 w-0.5 bg-[#1e5af0]" aria-hidden />
              <ul className="space-y-4">
                {STAGES.map((s) => (
                  <li key={s.id} className="relative flex gap-3">
                    <span className="absolute -left-1 top-1.5 h-3 w-3 rounded-full border-2 border-white bg-[#1e5af0] shadow" />
                    <div>
                      <p className="text-[14px] font-semibold text-[#0f172a]">{s.label}</p>
                      <p className="text-[13px] text-[#64748B]">
                        {s.pct}% · ~₹ {formatInr(Math.round((p * s.pct) / 100))}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <SaveResultBar
          toolSlug="progressive-payments-calculator"
          buildTitle={() => `PPS: ₹${formatInr(p)} · LTV ${ltv}%`}
          inputs={{ ptype, price: p, tenure, ltv, rate, useMortgage, firstTimer }}
          result={{ loan, initialPct, initialAmt, monthly, stages: STAGES }}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-4 text-[15px] leading-relaxed text-[#475569]">
            <h2 className="text-[22px] font-bold text-[#0f172a]">What is the progressive payment scheme?</h2>
            <p>
              For uncompleted private residential projects, instalments are tied to construction milestones instead of paying the full
              loan upfront. Your bank disburses at each stage according to the building plan.
            </p>
          </div>
          <OtherCalculatorsSidebar tools={sidebar} />
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            items={[
              {
                q: "What is the Progressive Payment Scheme (PPS)?",
                a: "A schedule linked to construction stages for buying uncompleted private property from a developer, with payments spread over time.",
              },
              {
                q: "Can I switch payment schemes later?",
                a: "Generally governed by your sale agreement and lender — ask your conveyancer before committing.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
