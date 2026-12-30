import type { Metadata } from "next";
import { JoinCard, PageHead, Pillars } from "@/components/site";
import { about } from "@/content/site/about";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHead title={about.title} intro={about.intro} photo="team" focus="38% 50%" />
      <section className="band !pt-8">
        <div className="wrap split" data-reveal>
          <h2 className="text-section">{about.visionTitle}</h2>
          <p className="text-[clamp(1.625rem,1.2rem+1.7vw,2.375rem)] font-bold leading-tight tracking-tight">{about.vision}</p>
        </div>
      </section>
      <section className="band arc bg-pale">
        <div className="wrap split" data-reveal>
          <h2 className="text-section">{about.howTitle}</h2>
          <Pillars />
        </div>
      </section>
      <div aria-hidden="true" className="arc h-10 bg-white lg:h-16" />
      <JoinCard />
    </>
  );
}
