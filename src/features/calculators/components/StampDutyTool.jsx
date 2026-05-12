"use client";

import { useMemo, useState } from "react";
import ToolBreadcrumbs from "./ToolBreadcrumbs";
import OtherCalculatorsSidebar from "./OtherCalculatorsSidebar";
import CalculatorFAQ from "./CalculatorFAQ";
import ToolCTACards from "./ToolCTACards";
import { getOtherTools } from "../data/calculatorNav";
import { computeAdditionalStampDuty, computeBaseStampDuty, formatInr } from "../lib/moneyMath";
import SaveResultBar from "./SaveResultBar";

export default function StampDutyTool() {
  const [buyer, setBuyer] = useState("individual");
  const [citizen, setCitizen] = useState("sc1");
  const [price, setPrice] = useState("1000000");
  const [showBreakdown, setShowBreakdown] = useState(true);

  const n = Number(price.replace(/\D/g, "")) || 0;
  const baseStamp = useMemo(() => computeBaseStampDuty(n), [n]);
  const additionalStamp = useMemo(() => computeAdditionalStampDuty(n, citizen), [n, citizen]);
  const total = baseStamp + additionalStamp;

  const sidebar = getOtherTools("stamp-duty-calculator");

  return (
    <div className="bg-[#F8FAFC]">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 lg:px-8">
        <ToolBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Stamp duty calculator", href: "/india/tools/stamp-duty-calculator" },
          ]}
        />
        <h1 className="mt-6 text-balance text-[26px] font-bold leading-tight text-[#0f172a] md:text-[32px]">
          Stamp duty calculator (India — illustrative)
        </h1>
        <p className="mt-2 text-[15px] text-[#64748B]">
          Illustrative slabs for planning — verify stamp duty and registration with your state authority at transaction time.
        </p>

        <div className="mt-8 rounded-2xl border border-[#E8ECF2] bg-white p-6 shadow-md md:p-0 md:shadow-lg">
          <div className="flex flex-col md:flex-row">
            <div className="flex-1 p-6 md:p-10">
              <label className="block">
                <span className="text-[13px] font-semibold text-[#334155]">Are you buying as</span>
                <select
                  value={buyer}
                  onChange={(e) => setBuyer(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                >
                  <option value="individual">Individual</option>
                  <option value="entity">Entity / trust</option>
                </select>
              </label>
              <label className="mt-6 block">
                <span className="text-[13px] font-semibold text-[#334155]">Residency &amp; property count</span>
                <select
                  value={citizen}
                  onChange={(e) => setCitizen(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-[#E2E8F0] px-3 py-2.5 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                >
                  <option value="sc1">Resident — 1st residential property</option>
                  <option value="sc2">Resident — 2nd property</option>
                  <option value="sc3">Resident — 3rd+ property</option>
                  <option value="spr1">NRI / OCI — 1st property</option>
                  <option value="spr2">NRI / OCI — 2nd+ property</option>
                  <option value="fr1">Foreign national (non-OCI)</option>
                </select>
              </label>
              <label className="mt-6 block">
                <span className="text-[13px] font-semibold text-[#334155]">Purchase price</span>
                <div className="relative mt-2">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#94A3B8]">₹</span>
                  <input
                    type="text"
                    inputMode="numeric"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full rounded-lg border border-[#E2E8F0] py-2.5 pr-3 pl-9 text-[15px] outline-none focus:ring-2 focus:ring-[#1e5af0]"
                  />
                </div>
              </label>
            </div>
            <div className="border-t border-[#E8ECF2] bg-[#F8FAFC] p-6 md:w-[38%] md:border-t-0 md:border-l md:p-10">
              <p className="text-[13px] font-medium uppercase tracking-wide text-[#64748B]">Total stamp duty payable</p>
              <p className="mt-2 text-[36px] font-extrabold tracking-tight text-[#1e5af0]">₹ {formatInr(total)}</p>
              <button
                type="button"
                onClick={() => setShowBreakdown((v) => !v)}
                className="mt-4 text-[14px] font-semibold text-[#1e5af0] hover:underline"
              >
                {showBreakdown ? "Hide" : "View"} base &amp; additional stamp duty breakdown
              </button>
              {showBreakdown ? (
                <ul className="mt-4 space-y-2 text-[14px] text-[#475569]">
                  <li className="flex justify-between border-b border-[#E8ECF2] py-2">
                    <span>Base stamp duty (illustrative)</span>
                    <span className="font-semibold">₹ {formatInr(baseStamp)}</span>
                  </li>
                  <li className="flex justify-between py-2">
                    <span>Additional stamp duty (illustrative)</span>
                    <span className="font-semibold">₹ {formatInr(additionalStamp)}</span>
                  </li>
                </ul>
              ) : null}
            </div>
          </div>
        </div>

        <SaveResultBar
          toolSlug="stamp-duty-calculator"
          buildTitle={() => `Stamp duty: ₹${formatInr(n)} (${citizen})`}
          inputs={{ buyer, citizen, price: n, showBreakdown }}
          result={{ baseStamp, additionalStamp, total }}
        />

        <ToolCTACards variant="mortgage" />

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_300px]">
          <div className="min-w-0 space-y-6 text-[15px] leading-relaxed text-[#475569]">
            <h2 className="text-[22px] font-bold text-[#0f172a]">How base and additional stamp duty work</h2>
            <p>
              Stamp duty applies on the agreement value or circle rate, whichever is higher in many states. Surcharges for second homes
              or foreign buyers vary — this page uses a simplified illustration only.
            </p>
            <div className="overflow-hidden rounded-xl border border-[#E8ECF2]">
              <table className="w-full text-left text-[14px]">
                <thead className="bg-[#F1F5F9] text-[#475569]">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Portion of price</th>
                    <th className="px-4 py-3 font-semibold">Rate (illustrative)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8ECF2] bg-white">
                  <tr>
                    <td className="px-4 py-2.5">First ₹1,80,000</td>
                    <td className="px-4 py-2.5">1%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">Next ₹1,80,000</td>
                    <td className="px-4 py-2.5">2%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">Next ₹6,40,000</td>
                    <td className="px-4 py-2.5">3%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">Next ₹5,00,000</td>
                    <td className="px-4 py-2.5">4%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2.5">Remainder</td>
                    <td className="px-4 py-2.5">5%</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <OtherCalculatorsSidebar tools={sidebar} />
        </div>

        <div className="mt-14 max-w-[800px]">
          <CalculatorFAQ
            title="Stamp duty FAQs"
            items={[
              {
                q: "When is stamp duty payable?",
                a: "Typically within deadlines stated in your sale documents — your lawyer or conveyancer will advise on exact timelines.",
              },
              {
                q: "Does additional stamp duty apply to my first home?",
                a: "Many first-home resident purchases avoid extra surcharges; second and subsequent homes or foreign buyers may pay higher rates depending on state rules.",
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
