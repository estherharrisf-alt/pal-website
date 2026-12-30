"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type TouchEvent } from "react";
import { slides } from "@/content/site/home";
import { Icon } from "./icons";
import { HeroPhoto, Photo } from "./photo";

const SECONDS = 7;
const query = "(prefers-reduced-motion: reduce)";
const watchMotion = (change: () => void) => {
  const m = matchMedia(query);
  m.addEventListener("change", change);
  return () => m.removeEventListener("change", change);
};

const point = (e: TouchEvent) => {
  const t = e.changedTouches[0];
  return t ? { x: t.clientX, y: t.clientY } : null;
};

/** The first slide is complete without JavaScript. The other photos wait until the page has settled, or until someone changes slide. */
export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [loadRest, setLoadRest] = useState(false);
  const [held, setHeld] = useState(false);
  const [choice, setChoice] = useState<boolean | null>(null);
  const still = useSyncExternalStore(watchMotion, () => matchMedia(query).matches, () => false);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const wanted = choice ?? !still;
  const playing = wanted && !held && loadRest;
  const go = (n: number) => {
    setLoadRest(true);
    setIndex((n + slides.length) % slides.length);
  };

  useEffect(() => {
    const t = setTimeout(() => setLoadRest(true), 2500);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => {
      if (!document.hidden) setIndex((index + 1) % slides.length);
    }, SECONDS * 1000);
    return () => clearInterval(t);
  }, [playing, index]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="PAL at a glance"
      data-playing={playing || undefined}
      className="hero on-dark bg-navy text-white"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={(e) => e.target.matches(":focus-visible") && setHeld(true)}
      onBlur={() => setHeld(false)}
      onTouchStart={(e) => (touch.current = point(e))}
      onTouchEnd={(e) => {
        const from = touch.current;
        const to = point(e);
        touch.current = null;
        if (!from || !to) return;
        const x = to.x - from.x;
        const y = to.y - from.y;
        if (Math.abs(x) > 45 && Math.abs(x) > 1.5 * Math.abs(y)) go(index + (x < 0 ? 1 : -1));
      }}
    >
      <div className="stage">
        {slides.map((s, i) => (
          <div
            key={s.tab}
            className="stage-photo"
            data-on={i === index || undefined}
            aria-hidden={i !== index}
            style={{ "--at": s.focus, "--at-wide": s.focusWide } as CSSProperties}
          >
            {i === 0 ? (
              <HeroPhoto />
            ) : (
              loadRest && <Photo name={s.photo} sizes="(min-width: 960px) 1000px, (min-width: 640px) 100vw, 108vw" />
            )}
          </div>
        ))}
      </div>
      <div className="wrap hero-text">
        <div className="slides" aria-live={playing ? "off" : "polite"}>
          {slides.map((s, i) => {
            const Title = i === 0 ? "h1" : "h2";
            return (
              <div
                key={s.tab}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${slides.length}`}
                data-on={i === index || undefined}
                className="slide"
              >
                <Title className="text-[clamp(2.35rem,1.5rem+3.4vw,4.1rem)] font-extrabold leading-[1.02] tracking-[-0.032em] min-[60rem]:text-[clamp(2.9rem,1rem+3.35vw,4.25rem)]">
                  {s.title}
                </Title>
                <p className="mt-4 max-w-[36ch] text-lg leading-normal text-ondark lg:text-xl">{s.text}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  <Link href={s.link.href} className={`btn btn-red btn-go whitespace-nowrap ${s.second ? "max-sm:grow max-sm:px-4" : ""}`}>
                    {s.link.label}
                    <Icon name="arrow" />
                  </Link>
                  {s.second && (
                    <Link href={s.second.href} className="btn btn-ghost whitespace-nowrap max-sm:grow max-sm:px-4">
                      {s.second.label}
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        <div className="slide-controls mt-8 flex items-center gap-2.5">
          <div role="group" aria-label="Choose a slide" className="flex max-w-[27rem] flex-1 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.tab}
                type="button"
                onClick={() => go(i)}
                aria-current={i === index || undefined}
                className="slide-tab min-h-11 flex-1 pt-3 text-left text-[0.95rem] font-semibold text-ondark aria-[current]:text-white"
              >
                <span aria-hidden="true" className="mb-1.5 block h-1 overflow-hidden rounded-full bg-[#51659c]">
                  <b />
                </span>
                {s.tab}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setChoice(!wanted)}
            aria-label={wanted ? "Pause slides" : "Play slides"}
            className="grid size-11 flex-none place-items-center rounded-full border-2 border-[#8fa1cf] transition-colors hover:border-white"
          >
            <Icon name={wanted ? "pause" : "play"} size={20} />
          </button>
        </div>
      </div>
      <noscript>
        <style>{`.slide-controls{display:none}`}</style>
      </noscript>
    </section>
  );
}
