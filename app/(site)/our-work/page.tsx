import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { PageHead } from "@/components/site";
import { activities, champions, workIntro } from "@/content/site/work";

export const metadata: Metadata = { title: "Our work" };

export default function OurWork() {
  return (
    <>
      <PageHead {...workIntro} />
      <section id={champions.id} className="on-dark bg-navy py-14 text-white sm:py-20">
        <div className="wrap split">
          <h2 className="text-section">{champions.title}</h2>
          <div className="space-y-4 text-ondark">
            {champions.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <a href={champions.source.href} target="_blank" rel="noopener" className="text-link text-white">
              {champions.source.label}
            </a>
          </div>
        </div>
      </section>
      <div className="wrap space-y-16 py-14 sm:space-y-24 sm:py-24">
        {activities.map((a, i) => (
          <article key={a.id} id={a.id} className="grid items-center gap-x-14 gap-y-6 md:grid-cols-12" data-reveal>
            <div className={`md:col-span-7 ${i % 2 ? "md:order-2" : ""}`}>
              <Photo name={a.photo} focus={a.focus} sizes="(min-width: 768px) 660px, 100vw" className="aspect-[4/3] w-full rounded-md object-cover sm:aspect-[3/2]" />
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
    </>
  );
}
