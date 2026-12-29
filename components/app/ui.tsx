import Link from "next/link";

export function ScreenHead({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 sm:mb-9">
      <div>
        <h1 className="text-screen">{title}</h1>
        <p className="mt-1.5 max-w-[62ch] text-ink2">{text}</p>
      </div>
      {children}
    </div>
  );
}

export function SectionHead({ title, link }: { title: string; link?: { href: string; label: string } }) {
  return (
    <div className="mb-2 flex flex-wrap items-center justify-between gap-x-5">
      <h2 className="py-1.5 text-[1.375rem] font-bold leading-snug">{title}</h2>
      {link && (
        <Link href={link.href} className="text-link text-base">
          {link.label}
        </Link>
      )}
    </div>
  );
}

const good = ["Active", "Paid", "Registered", "On track", "Completed"];
const warn = ["Due soon", "Needs attention", "Not paid"];

/** Status is always an icon shape and a word, never color alone. */
export function Status({ children }: { children: string }) {
  const kind = good.includes(children) ? "good" : warn.includes(children) ? "warn" : children === "Overdue" ? "bad" : "plain";
  const look = {
    good: ["text-good", <><circle key="a" cx="8" cy="8" r="7" fill="currentColor" /><path key="b" d="m4.8 8.2 2.2 2.2 4.3-4.6" stroke="#fff" strokeWidth="1.8" fill="none" /></>],
    warn: ["text-warn", <><path key="a" d="M8 1 15.5 14.500H.5z" fill="currentColor" /><path key="b" d="M8 6v3.800M8 11.700v1.2" stroke="#fff" strokeWidth="1.7" /></>],
    bad: ["text-bad", <><path key="a" d="M5 .8h6L15.2 5v6L11 15.200H5L.8 11V5z" fill="currentColor" /><path key="b" d="M8 4.200v4.600M8 10.800v1.3" stroke="#fff" strokeWidth="1.8" /></>],
    plain: ["text-ink2", <circle key="a" cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="2" />],
  }[kind];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap text-base font-bold ${look[0]}`}>
      <svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" className="flex-none">{look[1]}</svg>
      {children}
    </span>
  );
}

export function Meter({ value, label, color = "bg-dataline" }: { value: number; label: string; color?: string }) {
  return (
    <div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={100} aria-valuetext={label} className="h-2.5 overflow-hidden rounded-[3px] bg-[#dde5f4]">
      <div className={`h-full rounded-r-[3px] ${color}`} style={{ width: `${value}%` }} />
    </div>
  );
}

export function Figures({ items }: { items: readonly { label: string; value: string | number; note: string }[] }) {
  return (
    <dl className={`grid grid-cols-2 border-b border-line md:grid-flow-col md:auto-cols-fr md:grid-cols-none`}>
      {items.map((f, i) => (
        <div
          key={f.label}
          className={`flex flex-col border-t border-line py-4 pr-3 md:py-5 ${i % 2 ? "border-l pl-4" : ""} md:border-l md:pl-5 md:first:border-l-0 md:first:pl-0 ${items.length % 2 ? "max-md:last:col-span-2 max-md:last:grid max-md:last:grid-cols-[1fr_auto] max-md:last:items-center max-md:last:pr-0 max-md:last:[&>dt]:self-end max-md:last:[&>dd:last-child]:mt-0 max-md:last:[&>dd:last-child]:self-start [&>dd:first-of-type]:max-md:last:row-span-2 [&>dd:first-of-type]:max-md:last:mt-0" : ""}`}
        >
          <dt className="text-base font-semibold text-ink2">{f.label}</dt>
          <dd className="mt-1 text-[1.75rem] font-extrabold leading-none tracking-tight tabular-nums xl:text-[2.125rem]">{f.value}</dd>
          <dd className="mt-1.5 text-[0.95rem] leading-snug text-ink2">{f.note}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A plain list of rows with something on the right */
export function Lines({ items }: { items: readonly { key: string; title: React.ReactNode; note?: React.ReactNode; end?: React.ReactNode }[] }) {
  return (
    <ul className="border-t border-line-soft">
      {items.map((r) => (
        <li key={r.key} className="flex items-center justify-between gap-4 border-b border-line-soft py-3">
          <span className="min-w-0">
            <span className="block font-semibold leading-snug">{r.title}</span>
            {r.note && <span className="block text-base leading-snug text-ink2">{r.note}</span>}
          </span>
          {r.end && <span className="flex-none text-right">{r.end}</span>}
        </li>
      ))}
    </ul>
  );
}

export function Details({ items }: { items: readonly (readonly [string, React.ReactNode])[] }) {
  return (
    <dl className="border-t border-line-soft">
      {items.map(([label, value]) => (
        <div key={label} className="flex flex-wrap justify-between gap-x-5 border-b border-line-soft py-3">
          <dt className="text-ink2">{label}</dt>
          <dd className="font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Panel({ items, action }: { items: readonly { label: string; value: string; big?: boolean }[]; action: React.ReactNode }) {
  return (
    <div className="on-dark grid items-end gap-x-8 gap-y-5 rounded-lg bg-navy p-5 text-white sm:p-7 md:grid-cols-[1fr_auto_auto_auto] md:gap-x-5 md:p-6 xl:p-7 xl:grid-cols-[1.3fr_1fr_1fr_auto] xl:gap-x-8">
      <dl className="contents">
        {items.map((i) => (
          <div key={i.label} className={i.big ? "" : "flex items-baseline justify-between gap-4 border-t border-[#4a5f96] pt-4 md:block md:border-0 md:pt-0"}>
            <dt className="whitespace-nowrap text-base text-ondark">{i.label}</dt>
            <dd className={i.big ? "text-[2.75rem] font-extrabold leading-none tracking-tight" : "whitespace-nowrap text-xl font-bold leading-snug md:text-[1.0625rem] xl:text-xl"}>{i.value}</dd>
          </div>
        ))}
      </dl>
      <div className="grid whitespace-nowrap">{action}</div>
    </div>
  );
}

export const twoColumns = "mt-10 grid gap-x-14 gap-y-10 sm:mt-12 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]";
