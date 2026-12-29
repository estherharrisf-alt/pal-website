import Link from "next/link";
import { draftNote, healthTopics } from "@/content/site/health";
import { joinBand, pillars } from "@/content/site/home";
import { officers } from "@/content/site/leadership";
import { Icon } from "./icons";

/** Long titles sit beside their introduction on large screens. Use "stack" for short ones. */
export function PageHead({ title, intro, stack, children }: { title: string; intro: string; stack?: boolean; children?: React.ReactNode }) {
  return (
    <div className="wrap pb-10 pt-9 sm:pb-14 sm:pt-16">
      <div className={`grid items-end gap-x-12 gap-y-5 ${stack ? "" : "lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"}`}>
        <h1 className="enter max-w-[18ch] text-title">{title}</h1>
        <p className="max-w-[52ch] text-lg leading-normal text-ink2 sm:text-xl lg:pb-1">{intro}</p>
      </div>
      {children}
    </div>
  );
}

export function Pillars() {
  return (
    <dl className="rows">
      {pillars.map((p) => (
        <div key={p.title} className="grid gap-x-8 gap-y-1.5 sm:grid-cols-[9.5rem_minmax(0,1fr)]">
          <dt className="text-[1.375rem] font-bold leading-snug text-red">{p.title}</dt>
          <dd className="text-ink2">{p.text}</dd>
        </div>
      ))}
    </dl>
  );
}

export function TopicList() {
  return (
    <ul className="rows [--rule:#becbe5]">
      {healthTopics.map((t) => (
        <li key={t.slug} className="!py-0">
          <Link href={`/health/${t.slug}`} className="group flex items-center justify-between gap-5 py-5 no-underline sm:py-6">
            <span>
              <strong className="block text-[1.375rem] leading-snug tracking-tight sm:text-2xl">{t.title}</strong>
              <span className="text-ink2">{t.teaser}</span>
            </span>
            <Icon name="arrow" size={24} className="text-red transition-transform duration-250 ease-calm group-hover:translate-x-1.5" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Officers() {
  return (
    <ul className="grid sm:grid-cols-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-5">
      {officers.map((o, i) => (
        <li
          key={o.name}
          className={`grid grid-cols-[4.5rem_1fr] items-center gap-4 border-t border-line py-3.5 last:border-b sm:col-span-2 sm:block sm:border-0 sm:py-0 sm:last:border-0 lg:col-span-1 ${i === 3 ? "sm:col-start-2 lg:col-start-auto" : ""}`}
        >
          <div aria-hidden="true" className="flex aspect-square flex-col sm:mb-3.5 sm:aspect-[4/5] items-center justify-center gap-1.5 rounded-md bg-[#e3eaf7] text-[0.95rem] text-ink2">
            <span className="text-[1.625rem] font-extrabold leading-none tracking-tighter text-[#5a70a8] sm:text-[2.75rem]">{o.initials}</span>
            <span className="max-sm:hidden">Portrait to come</span>
          </div>
          <div>
            <h3 className="text-lg font-bold leading-tight tracking-normal">{o.name}</h3>
            <p className="mt-0.5 text-base text-ink2">{o.position}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function JoinBand() {
  return (
    <section className="on-dark band bg-red text-white">
      <div className="wrap grid gap-12 md:grid-cols-2 md:gap-16" data-reveal>
        <div>
          <h2 className="text-[clamp(2.375rem,1.7rem+3vw,3.875rem)] font-extrabold leading-[1.02] tracking-[-0.03em]">{joinBand.title}</h2>
          <p className="mb-6 mt-5 max-w-[34ch] text-lg leading-normal sm:text-xl">{joinBand.text}</p>
          <Link href={joinBand.action.href} className="btn btn-white">
            {joinBand.action.label}
          </Link>
        </div>
        <div>
          <h3 className="text-[1.375rem] font-bold">{joinBand.accountTitle}</h3>
          <ul className="mt-4">
            {joinBand.account.map((a) => (
              <li key={a.title} className="border-t border-[#e58f8f] py-4">
                <strong className="block text-xl leading-snug">{a.title}</strong>
                {a.text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Note({ children, className }: { children: React.ReactNode; className?: string }) {
  return <p className={`rounded-md bg-pale px-5 py-4 text-base text-ink2 ${className ?? ""}`}>{children}</p>;
}

export function DraftNote({ className }: { className?: string }) {
  return (
    <Note className={className}>
      <strong className="text-navy">{draftNote.label}</strong> {draftNote.text}
    </Note>
  );
}

export function SampleTag({ children = "Sample data" }: { children?: React.ReactNode }) {
  return (
    <span className="inline-flex min-h-8 items-center whitespace-nowrap rounded-md bg-[#fbe9e9] px-3 text-[0.95rem] font-bold text-[#8f1414]">
      {children}
    </span>
  );
}
