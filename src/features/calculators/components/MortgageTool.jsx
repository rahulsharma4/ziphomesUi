"use client";

import { useMemo, useState } from "react";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import { getOtherTools } from "../data/calculatorNav";
import { formatInr, pmt } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

function Donut({ size, stroke, pct, color, trackColor, labelTop, labelCenter }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const dash = (pct / 100) * c;
  return (
    <div className="flex flex-col items-center">
      {labelTop ? <p className="mb-2 text-[13px] font-semibold text-[#64748B]">{labelTop}</p> : null}
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="-rotate-90">
          <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={trackColor} strokeWidth={stroke} />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={color}
            strokeWidth={stroke}
            strokeDasharray={`${dash} ${c - dash}`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[13px] font-bold text-[#0f172a]">{labelCenter}</span>
        </div>
      </div>
    </div>
  );
}

export default function MortgageTool() {
  const [price, setPrice] = useState("500000");
  const [tenure, setTenure] = useState(25);
  const [interest, setInterest] = useState(2.6);
  const [downPct, setDownPct] = useState(25);
  const [extraCosts, setExtraCosts] = useState(false);

  const p = Number(price.replace(/\D/g, "")) || 0;
  const down = Math.round((p * downPct) / 100);
  const loan = Math.max(0, p - down);
  const monthly = useMemo(() => pmt(loan, interest, tenure), [loan, interest, tenure]);
  const loanPct = p > 0 ? Math.round((loan / p) * 100) : 0;

  const sidebar = getOtherTools("mortgage-calculator");

  return (
    <div className="bg-[#FAFBFC]">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Mortgage calculator India", href: "/india/tools/mortgage-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[30px] font-bold text-[#0f172a]">Mortgage calculator India</h1>
        <p className="mt-2 text-[15px] text-[#64748B]">
          Estimate monthly repayments from price, tenure, interest, and downpayment — toggle extras for a fuller cash view.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-lg md:p-10">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Property price</span>
                <div className="relative mt-2">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pr-3 pl-9 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                  />
                </div>
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Tenure: {tenure} years</span>
                <input
                  type="range"
                  min={5}
                  max={35}
                  value={tenure}
                  onChange={(e) => setTenure(Number(e.target.value))}
                  className="mt-2 w-full accent-[#1e5af0]"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Interest: {interest.toFixed(2)}%</span>
                <input
                  type="range"
                  min={0.1}
                  max={10}
                  step={0.05}
                  value={interest}
                  onChange={(e) => setInterest(Number(e.target.value))}
                  className="mt-2 w-full accent-[#22C55E]"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Downpayment: {downPct}%</span>
                <input
                  type="range"
                  min={5}
                  max={95}
                  value={downPct}
                  onChange={(e) => setDownPct(Number(e.target.value))}
                  className="mt-2 w-full accent-[#EC4899]"
                />
              </label>
              <label className="flex cursor-pointer items-center gap-2 text-[14px] text-[#475569]">
                <input
                  type="checkbox"
                  checked={extraCosts}
                  onChange={(e) => setExtraCosts(e.target.checked)}
                  className="accent-[#1e5af0]"
                />
                Include other costs (stamp duty, etc.)
              </label>
            </div>
            <div className="flex flex-col items-center justify-center rounded-xl bg-[#F8FAFC] p-6">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#64748B]">Your mortgage breakdown</p>
              <div className="mt-6 flex flex-wrap justify-center gap-10">
                <Donut
                  size={160}
                  stroke={14}
                  pct={loanPct}
                  color="#1e5af0"
                  trackColor="#E2E8F0"
                  labelTop={`Loan ₹ ${formatInr(loan)}`}
                  labelCenter={`Down ₹ ${formatInr(down)}`}
                />
                <Donut
                  size={160}
                  stroke={14}
                  pct={100}
                  color="#22C55E"
                  trackColor="#E2E8F0"
                  labelTop={`Monthly ₹ ${formatInr(monthly)}`}
                  labelCenter={`₹ ${formatInr(monthly)}/mo`}
                />
              </div>
              {extraCosts ? (
                <p className="mt-4 text-center text-[12px] text-[#64748B]">
                  + estimated stamp duty &amp; fees (speak to a conveyancer for exact figures).
                </p>
              ) : null}
            </div>
          </div>
        </div>

        <SaveResultBar
          toolSlug="mortgage-calculator"
          buildTitle={() => `Mortgage: ₹${formatInr(p)} @ ${interest.toFixed(2)}%`}
          inputs={{ price: p, tenure, interest, downPct, extraCosts }}
          result={{ down, loan, monthly, loanPct }}
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-5 text-[15px] leading-relaxed text-[#475569]">
            <h2 className="text-[22px] font-bold text-[#0f172a]">How this calculator works</h2>
            <p>
              We use a standard amortising loan formula on the borrowed amount (price minus downpayment). Actual packages may include
              lock-in periods, floating spreads, and fees.
            </p>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Set your property price and how much you pay upfront.</li>
              <li>Choose tenure and an indicative interest rate.</li>
              <li>Read off the monthly instalment from the summary donut.</li>
            </ol>
          </div>
          <OtherCalculatorsSidebar tools={sidebar} />
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            title="Mortgage calculator FAQs"
            items={[
              {
                q: "How much can I borrow?",
                a: "Depends on TDSR / EMI-to-income checks, income, and property LTV limits — use our affordability and TDSR tools next.",
              },
              { q: "What is the minimum downpayment?", a: "Regulatory minima depend on loan type and property — confirm with your bank for your scenario." },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
