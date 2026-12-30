"use client";

import { useRef, useState } from "react";
import { gallery, photos } from "@/content/site/photos";
import { Photo } from "./photo";

const filters = ["All", ...new Set(gallery.map((p) => p.activity))];

export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [index, setIndex] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const swipe = useRef<number | null>(null);
  const shown = gallery.filter((p) => filter === "All" || p.activity === filter);
  const current = index === null ? null : shown[index];

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + shown.length) % shown.length));

  return (
    <>
      <div role="group" aria-label="Filter by activity" className="mb-7 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button key={f} type="button" className="chip" aria-pressed={f === filter} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {shown.length === 1 ? "1 photo" : `${shown.length} photos`}
      </p>
      <ul className="grid gap-x-7 gap-y-9 min-[30rem]:grid-cols-2 md:grid-cols-3">
        {shown.map((p, i) => {
          const wide = p.photo === "team" && filter === "All";
          const alone = shown.length === 1;
          return (
            <li key={p.photo} className={alone ? "max-w-3xl min-[30rem]:col-span-full" : wide ? "min-[30rem]:col-span-full" : ""}>
              <button type="button" onClick={() => open(i)} className="group block w-full text-left">
                <span className="block overflow-hidden rounded-card">
                  <Photo
                    name={p.photo}
                    focus={p.focus}
                    sizes={wide || alone ? "(min-width: 1200px) 1150px, 100vw" : "(min-width: 768px) 500px, (min-width: 480px) 60vw, 115vw"}
                    className={`${wide && !alone ? "aspect-[4/3] sm:aspect-[21/9]" : "aspect-[4/3]"} w-full object-cover transition-transform duration-500 ease-calm group-hover:scale-[1.02]`}
                  />
                </span>
                <strong className="mt-3 block text-xl leading-snug tracking-tight">{p.title}</strong>
                <span className="text-ink2">{p.caption}</span>
              </button>
            </li>
          );
        })}
      </ul>

      {/* A native dialog gives us Escape to close, trapped focus and focus returned to the photo */}
      <dialog
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") move(1);
          if (e.key === "ArrowLeft") move(-1);
        }}
        onPointerDown={(e) => (swipe.current = e.clientX)}
        onPointerUp={(e) => {
          const d = swipe.current === null ? 0 : e.clientX - swipe.current;
          swipe.current = null;
          if (Math.abs(d) > 50) move(d < 0 ? 1 : -1);
        }}
        className="on-dark m-0 h-dvh max-h-none w-screen max-w-none touch-pan-y bg-[#0b1534] p-0 text-white"
      >
        {current && index !== null && (
          <div className="grid h-full grid-rows-[auto_minmax(0,1fr)_auto] gap-3 p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <div className="flex items-center justify-between">
              <span>
                {index + 1} of {shown.length}
              </span>
              <button type="button" autoFocus onClick={() => dialog.current?.close()} className="btn btn-small border-[#7f90bd]">
                Close
              </button>
            </div>
            <img
              key={current.photo}
              src={`/img/${current.photo}-${photos[current.photo].widths.at(-1)}.avif`}
              alt={photos[current.photo].alt}
              width={photos[current.photo].width}
              height={photos[current.photo].height}
              draggable={false}
              className="enter m-auto h-auto max-h-full w-auto max-w-full select-none object-contain"
            />
            <div className={`grid items-center gap-3 ${shown.length > 1 ? "grid-cols-[1fr_1fr] sm:grid-cols-[auto_1fr_auto]" : ""}`}>
              <p role="status" className="col-span-full text-center sm:order-2 sm:col-span-1">
                <strong className="block text-lg leading-snug">{current.title}</strong>
                <span className="text-ondark">{current.caption}</span>
              </p>
              {shown.length > 1 && (
                <>
                  <button type="button" onClick={() => move(-1)} className="btn btn-small border-[#7f90bd] sm:order-1">
                    Previous
                  </button>
                  <button type="button" onClick={() => move(1)} className="btn btn-small border-[#7f90bd] sm:order-3">
                    Next
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
