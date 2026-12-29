import Link from "next/link";
import { draftNote, healthTopics } from "@/content/site/health";
import { joinBand, pillars } from "@/content/site/home";
import { officers } from "@/content/site/leadership";
import { Icon } from "./icons";

export function PageHead({ title, intro, children }: { title: string; intro: string; children?: React.ReactNode }) {
  return (
    <div className="wrap pb-10 pt-9 sm:pb-14 sm:pt-16">
      <h1 className="enter max-w-[17ch] text-title">{title}</h1>
      <p className="mt-5 max-w-[56ch] text-lg leading-normal text-ink2 sm:text-xl">{intro}</p>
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
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-6 sm:gap-x-6 lg:grid-cols-5">
      {officers.map((o, i) => (
        <li
          key={o.name}
          className={`last:col-span-2 last:grid last:grid-cols-2 last:items-center last:gap-4 sm:col-span-2 sm:last:block lg:col-span-1 lg:last:col-span-1 ${i === 3 ? "sm:col-start-2 lg:col-start-auto" : ""}`}
        >
          <div aria-hidden="true" className="mb-3.5 flex aspect-[4/5] flex-col items-center justify-center gap-1.5 rounded-md bg-[#e3eaf7] text-[0.95rem] text-ink2">
            <span className="text-[2.75rem] font-extrabold leading-none tracking-tighter text-[#8da0cc]">{o.initials}</span>
            Portrait to come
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
