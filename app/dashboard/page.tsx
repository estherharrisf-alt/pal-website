import type { Metadata } from "next";
import Link from "next/link";
import { MoneyChart } from "@/components/app/money-chart";
import { Figures, Lines, Meter, ScreenHead, SectionHead, Status, twoColumns } from "@/components/app/ui";
import { events } from "@/content/sample/events";
import { donationCount, latestIncome, totals } from "@/content/sample/finance";
import { percent, shortDate, sum, usd } from "@/content/sample/format";
import { countStatus, fullMembers, members, MEMBER_STATUSES } from "@/content/sample/members";
import { projects } from "@/content/sample/projects";

export const metadata: Metadata = { title: "Management dashboard demo" };

const statusColor = { Active: "#1b6e45", "Due soon": "#c98a1b", Overdue: "#a81818", Pending: "#8da0cc" } as const;

export default function Dashboard() {
  const tight = projects.find((p) => p.status === "Needs attention")!;
  const review = (href: string, label: string, about: string) => (
    <Link href={href} aria-label={`${label}: ${about}`} className="text-link text-base">
      {label}
    </Link>
  );
  return (
    <>
      <ScreenHead title="PAL at a glance" text="January to December 2026. Sample amounts in US dollars.">
        <Link href="/dashboard/finances" className="btn btn-line btn-small max-sm:hidden">Open finances</Link>
      </ScreenHead>
      <Figures
        items={[
          { label: "Members", value: fullMembers.length, note: `${countStatus("Pending")} applications waiting` },
          { label: "Dues collected", value: usd(totals.dues), note: `${percent(totals.dues, totals.duesExpected)}% of ${usd(totals.duesExpected)} expected` },
          { label: "Donations", value: usd(totals.donations), note: `${donationCount} gifts this year` },
          { label: "Income", value: usd(totals.income), note: `${usd(totals.balance)} more than spent` },
          { label: "Expenses", value: usd(totals.expenses), note: `${percent(totals.expenses, totals.income)}% of income` },
        ]}
      />
      <div className={twoColumns}>
        <div className="max-xl:contents xl:space-y-12">
          <section className="max-xl:order-2">
            <SectionHead title="Income and expenses by month" />
            <MoneyChart />
          </section>
          <section className="max-xl:order-3">
            <SectionHead title="Membership status" link={{ href: "/dashboard/members", label: "All members" }} />
            <div aria-hidden="true" className="mt-1 flex h-4 gap-0.5 overflow-hidden rounded-[4px]">
              {MEMBER_STATUSES.map((s) => <i key={s} style={{ flex: countStatus(s), background: statusColor[s] }} />)}
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-y-4 sm:grid-cols-4">
              {MEMBER_STATUSES.map((s) => (
                <div key={s} className="flex flex-col-reverse">
                  <dt><Status>{s}</Status></dt>
                  <dd className="text-[1.75rem] font-extrabold leading-tight">{countStatus(s)}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section className="max-xl:order-5">
            <SectionHead title="Latest money in" link={{ href: "/dashboard/finances", label: "All income" }} />
            <Lines items={latestIncome.map((p) => ({ key: p.id, title: p.detail, note: `${p.category}, ${shortDate(p.date)}`, end: <b className="tabular-nums">{usd(p.amount)}</b> }))} />
          </section>
        </div>
        <div className="max-xl:contents xl:space-y-12">
          <section className="max-xl:order-1">
            <SectionHead title="Needs your attention" />
            <Lines
              items={[
                { key: "o", title: `${countStatus("Overdue")} members are overdue`, note: `${usd(totals.duesOpen)} still to collect`, end: review("/dashboard/members?status=Overdue", "Review", "overdue members") },
                { key: "p", title: `${countStatus("Pending")} new applications`, note: "Waiting for PAL to review", end: review("/dashboard/members?status=Pending", "Review", "new applications") },
                { key: "d", title: `${countStatus("Due soon")} renewals in January`, note: `${usd(sum(members.filter((m) => m.status === "Due soon"), (m) => m.dues))} expected`, end: review("/dashboard/members?status=Due+soon", "Review", "renewals in January") },
                { key: "t", title: `${tight.name} has used ${percent(tight.spent, tight.budget)}% of its budget`, note: `${tight.progress}% complete`, end: review("/dashboard/projects", "Review", tight.name) },
              ]}
            />
          </section>
          <section className="max-xl:order-4">
            <SectionHead title="Event registrations" link={{ href: "/dashboard/events", label: "All events" }} />
            <ul className="space-y-4">
              {events.slice(0, 4).map((e) => (
                <li key={e.id}>
                  <p className="mb-1.5 flex justify-between gap-4 leading-snug">
                    <span className="font-semibold">{e.title}</span>
                    <span className="flex-none text-base tabular-nums text-ink2">{e.booked} of {e.capacity}</span>
                  </p>
                  <Meter value={percent(e.booked, e.capacity)} label={`${e.title}: ${e.booked} of ${e.capacity} places taken`} />
                </li>
              ))}
            </ul>
          </section>
          <section className="max-xl:order-6">
            <SectionHead title="Projects" link={{ href: "/dashboard/projects", label: "All projects" }} />
            <Lines
              items={projects.map((p) => ({
                key: p.name, title: p.name, note: p.subject,
                end: <><Status>{p.status}</Status><span className="block text-base text-ink2">{p.progress}% complete</span></>,
              }))}
            />
          </section>
        </div>
      </div>
    </>
  );
}
