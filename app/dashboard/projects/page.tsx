import type { Metadata } from "next";
import { Details, Figures, Meter, ScreenHead, Status } from "@/components/app/ui";
import { longDate, percent, sum, usd } from "@/content/sample/format";
import { projects } from "@/content/sample/projects";

export const metadata: Metadata = { title: "Projects, dashboard demo" };

export default function Projects() {
  const budget = sum(projects, (p) => p.budget);
  const spent = sum(projects, (p) => p.spent);
  return (
    <>
      <ScreenHead title="Projects" text="Progress, spending and next steps. These projects are invented and are not PAL’s real programs." />
      <Figures
        items={[
          { label: "Projects", value: projects.length, note: `${projects.filter((p) => p.status === "Completed").length} completed` },
          { label: "Need attention", value: projects.filter((p) => p.status === "Needs attention").length, note: "Spending ahead of work" },
          { label: "Total budget", value: usd(budget), note: "Across all projects" },
          { label: "Spent so far", value: usd(spent), note: `${percent(spent, budget)}% of budget` },
        ]}
      />
      <ul className="rows mt-10 sm:mt-12">
        {projects.map((p) => (
          <li key={p.name} className="sm:!py-8 sm:first:!pt-0">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
              <h2 className="text-[1.375rem] font-bold leading-snug">
                {p.name}: {p.subject}
              </h2>
              <Status>{p.status}</Status>
            </div>
            <div className="grid gap-x-14 gap-y-5 md:grid-cols-2">
              <div className="space-y-5">
                <div>
                  <p className="mb-1.5 flex justify-between gap-4"><span>Work complete</span><b className="tabular-nums">{p.progress}%</b></p>
                  <Meter value={p.progress} label={`${p.progress}% complete`} />
                </div>
                <div>
                  <p className="mb-1.5 flex justify-between gap-4"><span>Budget used</span><b className="tabular-nums">{usd(p.spent)} of {usd(p.budget)}</b></p>
                  <Meter value={percent(p.spent, p.budget)} label={`${percent(p.spent, p.budget)}% of the budget used`} color={p.status === "Needs attention" ? "bg-red" : "bg-dataline"} />
                </div>
              </div>
              <Details items={[["Next step", p.next], [p.status === "Completed" ? "Closed on" : "Due", longDate(p.date)], ["Lead", p.lead], ["Done so far", `${p.done.join(". ")}.`]]} />
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
