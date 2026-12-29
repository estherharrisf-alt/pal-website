import Link from "next/link";
import { HeroPhoto, Photo } from "@/components/photo";
import { JoinBand, Officers, Pillars, TopicList } from "@/components/site";
import { championsShort, healthIntro, hero, outreach, pillarsTitle } from "@/content/site/home";
import { activities, champions } from "@/content/site/work";

export default function Home() {
  const recent = activities.filter((a) => a.id !== "outreach").reverse();
  return (
    <>
      <section className="pt-7 sm:pt-12">
        <div className="wrap grid items-end gap-x-12 gap-y-5 lg:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)]">
          <h1 className="enter text-[clamp(2.5rem,1.45rem+4.35vw,4.75rem)] font-extrabold leading-none tracking-[-0.034em]">
            {hero.title}
          </h1>
          <div className="enter [animation-delay:80ms]">
            <p className="text-lg leading-normal text-ink2 sm:text-xl">{hero.intro}</p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <Link href={hero.primary.href} className="btn btn-red grow whitespace-nowrap px-4 sm:grow-0 sm:px-5">
                {hero.primary.label}
              </Link>
              <Link href={hero.secondary.href} className="btn btn-line grow whitespace-nowrap px-4 sm:grow-0 sm:px-5">
                {hero.secondary.label}
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-stage mt-4 sm:mt-1">
          <HeroPhoto />
        </div>
        <div className="stripe" aria-hidden="true" />
      </section>

      <section className="band">
        <div className="wrap split" data-reveal>
          <h2 className="text-section">{pillarsTitle}</h2>
          <Pillars />
        </div>
      </section>

      <section className="on-dark band bg-navy text-white">
        <div className="wrap">
          <div className="grid items-center gap-x-14 gap-y-7 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]" data-reveal>
            <Photo name="market" sizes="(min-width: 1024px) 700px, 100vw" className="aspect-[5/3] w-full rounded-md object-cover" />
            <div>
              <h2 className="text-section">{outreach.title}</h2>
              <p className="mt-4 text-ondark">{outreach.text}</p>
              <Link href={outreach.link.href} className="text-link mt-3">
                {outreach.link.label}
              </Link>
            </div>
          </div>
          <div className="mt-10 grid gap-x-16 gap-y-3 border-t border-[#4a5f96] pt-10 md:mt-14 md:grid-cols-2 md:pt-12" data-reveal>
            <h3 className="text-[1.75rem] font-bold leading-tight tracking-tight sm:text-[2rem]">{champions.title}</h3>
            <div>
              <p className="text-ondark">{championsShort}</p>
              <Link href={`/our-work#${champions.id}`} className="text-link mt-3">
                See the project
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 sm:mb-8">
            <h2 className="text-section">Recent activities</h2>
            <Link href="/gallery" className="text-link">
              See the gallery
            </Link>
          </div>
          <div className="grid gap-x-10 gap-y-11 md:grid-cols-2">
            {recent.map((a) => (
              <article key={a.id} data-reveal>
                <Photo name={a.photo} focus={a.focus} sizes="(min-width: 768px) 560px, 100vw" className="aspect-[4/3] w-full rounded-md object-cover" />
                <h3 className="mb-1.5 mt-4 text-2xl font-bold leading-tight sm:text-[1.625rem]">{a.title}</h3>
                <p className="text-ink2">{a.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-pale">
        <div className="wrap split" data-reveal>
          <div>
            <h2 className="text-section">{healthIntro.title}</h2>
            <p className="mt-4 max-w-[40ch] text-ink2">{healthIntro.text}</p>
          </div>
          <TopicList />
        </div>
      </section>

      <section className="band">
        <div className="wrap" data-reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 sm:mb-9">
            <h2 className="text-section">Our leadership</h2>
            <Link href="/leadership" className="text-link">
              Meet the board
            </Link>
          </div>
          <Officers />
        </div>
      </section>

      <JoinBand />
    </>
  );
}
