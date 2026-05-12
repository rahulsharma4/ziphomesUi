"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import { getOtherTools } from "../data/calculatorNav";
import { computeBaseStampDuty, formatInr, loanFromPayment } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

const TDSR = 0.55;

export default function AffordabilityTool() {
  const [joint, setJoint] = useState(false);
  const [income, setIncome] = useState("12000");
  const [age, setAge] = useState("35");
  const [car, setCar] = useState("800");
  const [otherDebt, setOtherDebt] = useState("200");
  const [cash, setCash] = useState("120000");
  const [pfSavings, setPfSavings] = useState("80000");
  const [ptype, setPtype] = useState("condo");
  const [tenure, setTenure] = useState(25);
  const [rate, setRate] = useState("3.5");

  const incBase = Number(income.replace(/\D/g, "")) || 0;
  const inc = joint ? incBase * 2 : incBase;
  const debts = (Number(car.replace(/\D/g, "")) || 0) + (Number(otherDebt.replace(/\D/g, "")) || 0);
  const monthlyCap = Math.max(0, TDSR * inc - debts);
  const maxLoan = useMemo(
    () => loanFromPayment(monthlyCap, Number(rate) || 3.5, tenure),
    [monthlyCap, rate, tenure],
  );
  const cashN = Number(cash.replace(/\D/g, "")) || 0;
  const pfN = Number(pfSavings.replace(/\D/g, "")) || 0;
  const priceGuess = maxLoan + cashN + pfN;
  const baseStampGuess = computeBaseStampDuty(Math.max(0, priceGuess * 0.95));

  const sidebar = getOtherTools("affordability-calculator");

  return (
    <div className="bg-[#F4F7F9]">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "India", href: "/india/sale" },
            { label: "Mortgage", href: "/india/tools/mortgage-calculator" },
            { label: "Affordability calculator", href: "/india/tools/affordability-calculator" },
          ]}
        />
        <h1 className="mt-6 text-[32px] font-bold text-[#0f172a]">Affordability calculator</h1>
        <p className="mt-2 text-[15px] text-[#64748B]">Estimate how much you may borrow after typical TDSR checks (indicative only).</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:items-start">
          <div className="rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-sm md:p-8">
            <div className="inline-flex rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] p-1">
              <button
                type="button"
                onClick={() => setJoint(false)}
                className={`rounded-md px-4 py-2 text-[14px] font-semibold ${!joint ? "bg-white shadow-sm text-[#1e5af0]" : "text-[#64748B]"}`}
              >
                Single
              </button>
              <button
                type="button"
                onClick={() => setJoint(true)}
                className={`rounded-md px-4 py-2 text-[14px] font-semibold ${joint ? "bg-white shadow-sm text-[#1e5af0]" : "text-[#64748B]"}`}
              >
                Joint
              </button>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-2">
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
                <span className="text-[13px] font-semibold text-[#334155]">Age</span>
                <input
                  type="number"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Property type</span>
                <select
                  value={ptype}
                  onChange={(e) => setPtype(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                >
                  <option value="flat">Flat / apartment</option>
                  <option value="condo">Condo / gated community</option>
                  <option value="landed">Independent house / villa</option>
                </select>
              </label>
            </div>

            <h3 className="mt-10 text-[15px] font-bold text-[#0f172a]">Monthly debt repayment</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Car loan monthly</span>
                <input
                  type="text"
                  value={car}
                  onChange={(e) => setCar(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Other monthly debt</span>
                <input
                  type="text"
                  value={otherDebt}
                  onChange={(e) => setOtherDebt(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </label>
            </div>

            <h3 className="mt-10 text-[15px] font-bold text-[#0f172a]">Cash / PF &amp; savings</h3>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Cash on hand</span>
                <input
                  type="text"
                  value={cash}
                  onChange={(e) => setCash(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </label>
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">PF / savings (available)</span>
                <input
                  type="text"
                  value={pfSavings}
                  onChange={(e) => setPfSavings(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                />
              </label>
            </div>

            <h3 className="mt-10 text-[15px] font-bold text-[#0f172a]">Loan assumptions</h3>
            <label className="mt-4 block">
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
            <label className="mt-4 block">
              <span className="text-[13px] font-semibold text-[#334155]">Interest rate (% p.a.)</span>
              <input
                type="text"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="mt-2 w-full max-w-[200px] rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
              />
            </label>

            <div className="mt-10 rounded-xl bg-[#F8FAFC] p-5">
              <p className="text-[12px] font-semibold uppercase tracking-wide text-[#64748B]">Funding mix (illustrative)</p>
              <div className="mt-3 flex h-10 overflow-hidden rounded-lg">
                {(() => {
                  const total = cashN + pfN + maxLoan;
                  const safe = total > 0 ? total : 1;
                  return (
                    <>
                      <div
                        className="flex min-w-0 items-center justify-center bg-[#1e5af0] text-[11px] font-bold text-white"
                        style={{ width: `${(cashN / safe) * 100}%` }}
                      >
                        Cash
                      </div>
                      <div
                        className="flex min-w-0 items-center justify-center bg-[#22C55E] text-[11px] font-bold text-white"
                        style={{ width: `${(pfN / safe) * 100}%` }}
                      >
                        PF
                      </div>
                      <div
                        className="flex min-w-0 items-center justify-center bg-[#94A3B8] text-[11px] font-bold text-white"
                        style={{ width: `${(maxLoan / safe) * 100}%` }}
                      >
                        Loan
                      </div>
                    </>
                  );
                })()}
              </div>
              <table className="mt-4 w-full text-[13px] text-[#475569]">
                <tbody>
                  <tr className="border-b border-[#E8ECF2]">
                    <td className="py-2">Buyer&apos;s Stamp Duty (est.)</td>
                    <td className="py-2 text-right font-semibold">₹ {formatInr(baseStampGuess)}</td>
                  </tr>
                  <tr className="border-b border-[#E8ECF2]">
                    <td className="py-2">Legal fees (placeholder)</td>
                    <td className="py-2 text-right font-semibold">₹ 35,000</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <button
              type="button"
              className="mt-8 w-full rounded-xl bg-[#14B8A6] py-3.5 text-[16px] font-bold text-white shadow-sm hover:bg-[#0D9488]"
            >
              Get home loan
            </button>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24">
            <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-6 shadow-sm">
              <p className="text-[13px] font-medium text-[#1e40af]">Max loan amount you can get (indicative, INR)</p>
              <p className="mt-2 text-[40px] font-extrabold tracking-tight text-[#1e5af0]">₹ {formatInr(maxLoan)}</p>
              <p className="mt-2 text-[13px] text-[#64748B]">Based on {TDSR * 100}% TDSR and your entered debts.</p>
              <button
                type="button"
                className="mt-6 w-full rounded-xl bg-[#1e5af0] py-3 text-[15px] font-bold text-white hover:bg-[#1a4fd4]"
              >
                Get pre-approved
              </button>
            </div>
            <div className="flex gap-4 rounded-2xl border border-[#E8ECF2] bg-white p-4 shadow-sm">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full">
                <Image
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=128&q=80"
                  alt=""
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="text-[14px] font-bold text-[#0f172a]">Mortgage specialist</p>
                <p className="text-[12px] text-[#64748B]">Chat on WhatsApp for indicative packages.</p>
                <button
                  type="button"
                  className="mt-2 rounded-lg border border-[#22C55E] px-3 py-1.5 text-[12px] font-bold text-[#15803D]"
                >
                  WhatsApp
                </button>
              </div>
            </div>
            <OtherCalculatorsSidebar tools={sidebar} />
          </aside>
        </div>

        <SaveResultBar
          toolSlug="affordability-calculator"
          buildTitle={() => `Affordability: max loan ₹${formatInr(maxLoan)}`}
          inputs={{
            joint,
            income: inc,
            age,
            car,
            otherDebt,
            cash: cashN,
            pfSavings: pfN,
            ptype,
            tenure,
            rate,
          }}
          result={{ monthlyCap, maxLoan, priceGuess, baseStampGuess }}
        />

        <div className="mt-16 max-w-[800px] space-y-6 text-[15px] leading-relaxed text-[#475569]">
          <h2 className="text-[22px] font-bold text-[#0f172a]">How to use the affordability calculator</h2>
          <p>
            Enter your gross income and existing commitments first. Then adjust tenure and interest to see how sensitive your max loan
            is to rate moves. Add cash and PF / savings to visualise how much of the purchase might be funded outside the mortgage.
          </p>
        </div>

        <div className="mt-12 max-w-[800px]">
          <CalculatorFAQ
            title="Affordability calculator FAQs"
            items={[
              { q: "What is the maximum loan amount?", a: "It is derived from your TDSR headroom and an assumed interest rate and tenure — your bank’s credit assessment may differ." },
              {
                q: "Does this include subsidised or PMAY loan rules?",
                a: "This model uses a broad TDSR-style cap. Subsidised or special schemes may use different income and LTV rules — check with your lender.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
