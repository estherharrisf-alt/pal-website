import type { Metadata } from "next";
import { Photo } from "@/components/photo";
import { JoinBand, PageHead, Pillars } from "@/components/site";
import { about } from "@/content/site/about";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <>
      <PageHead title={about.title} intro={about.intro} />
      <div className="hero-stage max-sm:[--fade:13%] sm:-mt-6">
        <Photo name="team" focus="50% 100%" sizes="100vw" className="aspect-[4/3] w-full object-cover sm:aspect-[2048/876] sm:max-h-[44rem]" />
      </div>
      <section className="band">
        <div className="wrap split" data-reveal>
          <h2 className="text-section">{about.visionTitle}</h2>
          <p className="text-[clamp(1.625rem,1.2rem+1.7vw,2.375rem)] font-bold leading-tight tracking-tight">{about.vision}</p>
        </div>
      </section>
      <section className="band bg-pale">
        <div className="wrap split" data-reveal>
          <h2 className="text-section">{about.howTitle}</h2>
          <Pillars />
        </div>
      </section>
      <JoinBand />
    </>
  );
}
