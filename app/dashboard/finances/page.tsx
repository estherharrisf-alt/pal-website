import type { Metadata } from "next";
import { MoneyChart } from "@/components/app/money-chart";
import { LedgerTable, MonthsTable } from "@/components/app/tables";
import { Figures, ScreenHead, SectionHead } from "@/components/app/ui";
import { expensesByCategory, incomeBySource, totals } from "@/content/sample/finance";
import { percent, usd } from "@/content/sample/format";
import { countStatus } from "@/content/sample/members";

export const metadata: Metadata = { title: "Finances, dashboard demo" };

function Bars({ items, total, color }: { items: readonly { label: string; value: number }[]; total: number; color: string }) {
  const most = Math.max(...items.map((i) => i.value));
  return (
    <ul className="mt-2 space-y-4">
      {items.map((i) => (
        <li key={i.label}>
          <p className="mb-1.5 flex justify-between gap-4 leading-snug">
            <span className="font-semibold">{i.label}</span>
            <span className="flex-none tabular-nums">
              {usd(i.value)} <span className="text-base text-ink2">({percent(i.value, total)}%)</span>
            </span>
          </p>
          <div aria-hidden="true" className={`h-2.5 rounded-r-[3px] ${color}`} style={{ width: `${(i.value / most) * 100}%` }} />
        </li>
      ))}
    </ul>
  );
}

export default function Finances() {
  return (
    <>
      <ScreenHead title="Finances" text="January to December 2026. Sample amounts in US dollars." />
      <Figures
        items={[
          { label: "Income", value: usd(totals.income), note: "Dues, donations and fees" },
          { label: "Expenses", value: usd(totals.expenses), note: `${percent(totals.expenses, totals.income)}% of income` },
          { label: "Balance", value: usd(totals.balance), note: "Income minus expenses" },
          { label: "Dues to collect", value: usd(totals.duesOpen), note: `From ${countStatus("Overdue")} members` },
        ]}
      />
      <section className="mt-10 sm:mt-12">
        <SectionHead title="Income and expenses by month" />
        <MoneyChart />
      </section>
      <div className="mt-12 grid gap-x-14 gap-y-10 lg:grid-cols-2">
        <section>
          <SectionHead title="Where money came from" />
          <Bars items={incomeBySource} total={totals.income} color="bg-dataline" />
        </section>
        <section>
          <SectionHead title="Where money went" />
          <Bars items={expensesByCategory} total={totals.expenses} color="bg-red" />
        </section>
      </div>
      <section className="mt-14">
        <SectionHead title="All money in and out" />
        <LedgerTable />
      </section>
      <section className="mt-14">
        <SectionHead title="Monthly figures" />
        <MonthsTable />
      </section>
    </>
  );
}
