"use client";

import { useState } from "react";

export default function CalculatorFAQ({ title = "Frequently asked questions", items }) {
  const [open, setOpen] = useState(() => new Set([0]));

  function toggle(i) {
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  return (
    <section className="border-t border-[#E8ECF2] pt-10">
      <h2 className="text-[20px] font-bold text-[#0f172a]">{title}</h2>
      <ul className="mt-4 divide-y divide-[#E8ECF2] rounded-xl border border-[#E8ECF2] bg-white">
        {items.map((item, i) => {
          const isOpen = open.has(i);
          return (
            <li key={item.q}>
              <button
                type="button"
                className="flex w-full items-start justify-between gap-4 px-4 py-4 text-left transition hover:bg-[#F8FAFC] sm:px-5"
                onClick={() => toggle(i)}
                aria-expanded={isOpen}
              >
                <span className="text-[15px] font-semibold text-[#1e293b]">{item.q}</span>
                <span
                  className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#E2E8F0] text-[#1e5af0] transition ${isOpen ? "rotate-45" : ""}`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              {isOpen ? (
                <div className="border-t border-[#F1F5F9] bg-[#FAFBFC] px-4 py-4 text-[14px] leading-relaxed text-[#475569] sm:px-5">
                  {item.a}
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
