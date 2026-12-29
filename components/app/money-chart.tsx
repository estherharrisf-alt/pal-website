"use client";

import { useState } from "react";
import { months } from "@/content/sample/finance";
import { usd } from "@/content/sample/format";

const top = Math.ceil(Math.max(...months.flatMap((m) => [m.income, m.expenses])) / 1000) * 1000;
const steps = Array.from({ length: top / 1000 + 1 }, (_, i) => i * 1000);

export function MoneyChart() {
  const [shown, setShown] = useState<number | null>(null);
  return (
    <figure>
      <figcaption className="mb-4 flex flex-wrap gap-x-6 gap-y-1 text-base">
        <span className="flex items-center gap-2"><i className="size-3.5 rounded-sm bg-dataline" />Income</span>
        <span className="flex items-center gap-2"><i className="size-3.5 rounded-sm bg-red" />Expenses</span>
      </figcaption>
      <div className="relative ml-[3.25rem] h-56 border-b-2 border-navy sm:h-64" onPointerLeave={() => setShown(null)}>
        {steps.slice(1).map((v) => (
          <div key={v} aria-hidden="true" className="absolute inset-x-0 border-t border-line-soft" style={{ bottom: `${(v / top) * 100}%` }}>
            <span className="absolute -left-[3.25rem] -top-3 text-[0.875rem] tabular-nums text-ink2">{usd(v)}</span>
          </div>
        ))}
        <div role="group" aria-label="Income and expenses for each month" className="absolute inset-0 grid grid-cols-12">
          {months.map((m, i) => (
            <button
              key={m.month}
              type="button"
              aria-label={`${m.month}: income ${usd(m.income)}, expenses ${usd(m.expenses)}`}
              onPointerEnter={() => setShown(i)}
              onFocus={() => setShown(i)}
              onBlur={() => setShown(null)}
              onClick={() => setShown(i)}
              className={`relative flex items-end justify-center gap-0.5 transition-colors ${shown === i ? "bg-pale" : ""}`}
            >
              <i className="bar w-[36%] max-w-5 rounded-t-[4px] bg-dataline" style={{ height: `${(m.income / top) * 100}%`, animationDelay: `${i * 25}ms` }} />
              <i className="bar w-[36%] max-w-5 rounded-t-[4px] bg-red" style={{ height: `${(m.expenses / top) * 100}%`, animationDelay: `${i * 25 + 40}ms` }} />
              {shown === i && (
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-1 z-10 w-44 rounded-md bg-navy-deep px-3.5 py-2.5 text-left text-[0.95rem] leading-relaxed text-white ${i < 6 ? "left-full ml-1" : "right-full mr-1"}`}
                >
                  <b className="block">{m.month} 2026</b>
                  <span className="flex justify-between"><span>Income</span><span className="tabular-nums">{usd(m.income)}</span></span>
                  <span className="flex justify-between"><span>Expenses</span><span className="tabular-nums">{usd(m.expenses)}</span></span>
                </span>
              )}
            </button>
          ))}
        </div>
      </div>
      <div aria-hidden="true" className="ml-[3.25rem] mt-1.5 grid grid-cols-12 text-center text-[0.875rem] text-ink2">
        {months.map((m) => (
          <span key={m.month}>{m.month[0]}<span className="hidden sm:inline">{m.month.slice(1, 3)}</span></span>
        ))}
      </div>
    </figure>
  );
}
