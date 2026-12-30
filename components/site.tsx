import Link from "next/link";
import { draftNote, healthTopics } from "@/content/site/health";
import { joinBand, pillars } from "@/content/site/home";
import type { Officer } from "@/content/site/leadership";
import type { PhotoKey } from "@/content/site/photos";
import { champions } from "@/content/site/work";
import { Icon } from "./icons";
import { Photo, Portrait } from "./photo";

/**
 * Navy page opening with a curved lower edge. Add a photo, or let the title and introduction sit side by side.
 * "next" is the color of the section that follows.
 */
export function PageHead({
  title,
  intro,
  photo,
  focus,
  next = "white",
  children,
}: {
  title: string;
  intro: string;
  photo?: PhotoKey;
  focus?: string;
  next?: "white" | "pale";
  children?: React.ReactNode;
}) {
  return (
    <section className={`on-dark arc-foot bg-navy pb-16 pt-9 text-white sm:pb-20 sm:pt-14 lg:pb-28 lg:pt-16 ${next === "pale" ? "[--next:var(--color-pale)]" : ""}`}>
      <div className={`wrap grid gap-x-16 gap-y-7 ${photo ? "items-center lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]" : ""}`}>
        <div>
          <h1 className={`enter text-title ${photo ? "" : "max-w-[20ch]"}`}>{title}</h1>
          <p className="mt-4 max-w-[46ch] text-lg leading-normal text-ondark sm:text-xl">{intro}</p>
          {children}
        </div>
        {photo && (
          <Photo
            name={photo}
            focus={focus}
            eager
            sizes="(min-width: 1024px) 620px, 100vw"
            className="aspect-video w-full rounded-card rounded-tl-[6rem] object-cover sm:rounded-tl-[8rem]"
          />
        )}
      </div>
    </section>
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

export function TopicList({ level: H = "h3" }: { level?: "h2" | "h3" }) {
  return (
    <ul className="grid gap-3.5 sm:grid-cols-2">
      {healthTopics.map((t) => (
        <li key={t.slug}>
          <Link
            href={`/health/${t.slug}`}
            className="group flex h-full items-center justify-between gap-4 rounded-card bg-pale px-6 py-5 no-underline transition-colors hover:bg-[#dde7f8] sm:min-h-40"
          >
            <span>
              <H className="text-[1.375rem] font-extrabold leading-snug tracking-tight">{t.title}</H>
              <span className="mt-1 block leading-snug text-ink2">{t.teaser}</span>
            </span>
            <span className="grid size-11 flex-none place-items-center rounded-full bg-white text-red">
              <Icon name="arrow" className="transition-transform duration-250 ease-calm group-hover:translate-x-0.5" />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function People({ people, columns = 4 }: { people: readonly Officer[]; columns?: 4 | 5 }) {
  return (
    <ul className={`grid grid-cols-2 gap-4 sm:gap-5 ${columns === 5 ? "sm:grid-cols-3 lg:grid-cols-5 lg:gap-4" : "md:grid-cols-4 md:max-lg:gap-3"}`}>
      {people.map((p) => (
        <li key={p.name} className={`person ${p.portrait ? "" : "person-plain"}`}>
          {p.portrait ? (
            <Portrait file={p.portrait} name={p.name} />
          ) : (
            <span aria-hidden="true" className="absolute inset-x-0 top-0 grid h-[66%] place-items-center text-[clamp(3rem,2rem+3vw,4.5rem)] font-extrabold tracking-tighter text-[#5a70a8]">
              {p.initials}
            </span>
          )}
          <div className="person-name">
            <h3 className="text-[1.05rem] font-bold leading-tight tracking-normal lg:text-xl">{p.name}</h3>
            <p className="mt-0.5 text-base">{p.position}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Four facts whose inner corners curve toward each other */
export function ChampionFacts() {
  const corner = ["rounded-br-[4.5rem]", "rounded-bl-[4.5rem]", "rounded-tr-[4.5rem]", "rounded-tl-[4.5rem]"];
  return (
    <ul className="grid grid-cols-2 gap-2.5">
      {champions.facts.map((f, i) => (
        <li
          key={f.title}
          className={`flex min-h-40 flex-col justify-center rounded-card p-5 leading-snug sm:p-7 lg:min-h-52 ${corner[i]} ${i === 1 || i === 2 ? "bg-red text-white" : "bg-white text-ink2"}`}
        >
          <strong className={`mb-1.5 text-[clamp(1.55rem,1.2rem+1.4vw,2.35rem)] leading-none tracking-tight ${i === 1 || i === 2 ? "" : "text-navy"}`}>
            {f.title}
          </strong>
          {f.text}
        </li>
      ))}
    </ul>
  );
}

/** Red card that overlaps the footer. The footer makes room for it. */
export function FootCard({ id, title, children, photo, focus }: { id?: string; title: string; children: React.ReactNode; photo?: PhotoKey; focus?: string }) {
  return (
    <section id={id} className="on-dark foot-card relative z-10 -mb-24">
      <div className="wrap" data-reveal>
        <div className={`grid overflow-hidden rounded-[1.75rem] bg-red text-white lg:rounded-tl-[12rem] ${photo ? "lg:grid-cols-[1.15fr_1fr]" : "lg:pl-24"}`}>
          {photo && (
            <Photo
              name={photo}
              focus={focus}
              sizes="(min-width: 1024px) 860px, 130vw"
              className="aspect-[16/10] h-full w-full object-cover lg:aspect-auto lg:min-h-96"
            />
          )}
          <div className={`self-center px-6 py-8 sm:p-11 lg:p-14 ${photo ? "" : "split"}`}>
            <h2 className="text-section">{title}</h2>
            <div>{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function JoinCard() {
  return (
    <FootCard title={joinBand.title} photo="team" focus="4% 50%">
      <p className="mb-6 mt-3.5 max-w-[38ch]">{joinBand.text}</p>
      <Link href={joinBand.action.href} className="btn btn-white">
        {joinBand.action.label}
      </Link>
    </FootCard>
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
    <span className="inline-flex min-h-8 items-center whitespace-nowrap rounded-full bg-[#fbe9e9] px-3.5 text-[0.95rem] font-bold text-[#8f1414]">
      {children}
    </span>
  );
}
