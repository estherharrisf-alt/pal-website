import Link from "next/link";
import { EventCards } from "@/components/event-card";
import { HeroSlider } from "@/components/hero-slider";
import { Photo } from "@/components/photo";
import { ChampionFacts, DraftNote, JoinCard, People, Pillars, SampleTag, TopicList } from "@/components/site";
import { events } from "@/content/sample/events";
import { championsShort, healthIntro, pillarsTitle, routes } from "@/content/site/home";
import { officers } from "@/content/site/leadership";
import { activities, champions } from "@/content/site/work";

function Heading({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 sm:mb-9">
      <h2 className="text-section">{title}</h2>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeroSlider />

      <nav aria-label="Find your way" className="wrap relative z-10 -mt-14 min-[60rem]:-mt-19">
        <ul className="grid gap-px overflow-hidden rounded-card bg-line shadow-[0_18px_50px_-18px_rgb(14_30_71/0.38)] sm:grid-cols-2 min-[60rem]:grid-cols-4">
          {routes.map((r, i) => {
            const last = i === routes.length - 1;
            return (
              <li key={r.href}>
                <Link
                  href={r.href}
                  className={`flex h-full flex-col px-6 py-5 no-underline transition-colors focus-visible:-outline-offset-4 min-[60rem]:py-7 ${last ? "bg-red text-white hover:bg-red-deep focus-visible:!outline-white" : "bg-white hover:bg-pale"}`}
                >
                  <strong className="text-xl leading-tight tracking-tight">{r.title}</strong>
                  <span className={`mt-1 leading-snug ${last ? "" : "text-ink2"}`}>{r.text}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <section className="band">
        <div className="wrap grid gap-x-20 gap-y-10 lg:grid-cols-[1.12fr_1fr] lg:items-center" data-reveal>
          <div className="relative pb-[20%]">
            <Photo
              name="group-seven"
              sizes="(min-width: 1024px) 540px, 86vw"
              className="aspect-[5/4] w-[86%] rounded-card rounded-tl-[7rem] object-cover"
            />
            <Photo
              name="group-six"
              focus="50% 40%"
              sizes="(min-width: 1024px) 360px, 58vw"
              className="absolute bottom-0 right-0 aspect-[4/3] w-[58%] rounded-card rounded-br-[5rem] border-8 border-white object-cover"
            />
          </div>
          <div>
            <h2 className="mb-7 text-section">{pillarsTitle}</h2>
            <Pillars />
            <Link href="/about" className="btn btn-line mt-7">
              About PAL
            </Link>
          </div>
        </div>
      </section>

      <section className="band arc bg-pale">
        <div className="wrap">
          <Heading title="Out in the community">
            <Link href="/our-work" className="text-link">
              See all our work
            </Link>
          </Heading>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {activities.map((a) => (
              <li key={a.id} className="group flex flex-col overflow-hidden rounded-card bg-white sm:max-lg:last:col-span-2" data-reveal>
                <h3 className="flex min-h-[5.5rem] items-center bg-navy px-6 py-4 text-[1.3rem] font-extrabold leading-tight text-white">{a.title}</h3>
                <Photo name={a.photo} focus={a.focus} sizes="(min-width: 1024px) 480px, (min-width: 640px) 60vw, 100vw" className="aspect-[4/3] w-full object-cover sm:max-lg:group-last:aspect-[2/1]" />
                <div className="flex flex-1 flex-col px-6 pb-4 pt-5">
                  <p className="mb-2 text-ink2">{a.text}</p>
                  {a.health && (
                    <Link href={a.health.href} className="text-link mt-auto self-start">
                      {a.health.label}
                    </Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark band arc bg-navy text-white">
        <div className="wrap grid items-center gap-x-20 gap-y-9 lg:grid-cols-[1.1fr_1fr]" data-reveal>
          <div>
            <h2 className="text-section">{champions.title}</h2>
            <p className="mb-6 mt-4 max-w-[46ch] text-ondark">{championsShort}</p>
            <Link href={`/our-work#${champions.id}`} className="btn btn-white">
              See the project
            </Link>
          </div>
          <ChampionFacts />
        </div>
      </section>

      <section className="band">
        <div className="wrap grid gap-x-16 gap-y-7 lg:grid-cols-[1fr_1.75fr]" data-reveal>
          <div>
            <h2 className="mb-5 text-section">{healthIntro.title}</h2>
            <DraftNote />
          </div>
          <TopicList />
        </div>
      </section>

      <section className="band arc bg-pale">
        <div className="wrap" data-reveal>
          <Heading title="Our leadership">
            <Link href="/leadership" className="text-link">
              Meet all our leaders
            </Link>
          </Heading>
          <People people={officers.filter((o) => o.portrait)} />
        </div>
      </section>

      <section className="band arc bg-white">
        <div className="wrap">
          <Heading title="Coming up">
            <SampleTag>Sample events</SampleTag>
          </Heading>
          <EventCards events={events.slice(0, 3)} />
        </div>
      </section>

      <JoinCard />
    </>
  );
}
