import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { ChampionFacts, JoinCard, PageHead } from "@/components/site";
import { activities, champions, workIntro } from "@/content/site/work";

export const metadata: Metadata = { title: "Our work" };

export default function OurWork() {
  return (
    <>
      <PageHead {...workIntro} />
      <div className="wrap space-y-14 pb-20 pt-6 sm:space-y-20 lg:pb-32">
        {activities.map((a, i) => (
          <article key={a.id} id={a.id} className="grid items-center gap-x-14 gap-y-6 md:grid-cols-12" data-reveal>
            <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <Photo
                name={a.photo}
                focus={a.focus}
                eager={i === 0}
                sizes="(min-width: 768px) 700px, 115vw"
                className={`aspect-[4/3] w-full rounded-card object-cover sm:aspect-[3/2] ${i % 2 ? "rounded-br-[7rem]" : "rounded-tl-[7rem]"}`}
              />
            </div>
            <div className="md:col-span-5">
              <h2 className="text-[clamp(1.75rem,1.4rem+1.5vw,2.375rem)] font-extrabold leading-[1.1] tracking-tight">{a.title}</h2>
              <p className="mt-3 text-ink2">{a.text}</p>
              {a.health && (
                <Link href={a.health.href} className="text-link mt-2">
                  {a.health.label}
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
      <section id={champions.id} className="on-dark band arc bg-navy text-white">
        <div className="wrap grid items-center gap-x-20 gap-y-9 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h2 className="text-section">{champions.title}</h2>
            <div className="mt-4 space-y-4 text-ondark">
              {champions.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
              <a href={champions.source.href} target="_blank" rel="noopener" className="text-link text-white">
                {champions.source.label}
              </a>
            </div>
          </div>
          <ChampionFacts />
        </div>
      </section>
      <div aria-hidden="true" className="arc h-10 bg-white lg:h-16" />
      <JoinCard />
    </>
  );
}
