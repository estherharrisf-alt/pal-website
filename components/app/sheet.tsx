"use client";

import { useEffect, useRef } from "react";

/** Slides up from the bottom on phones and sits at the side on larger screens. */
export function Sheet({ title, tag, onClose, children }: { title: string; tag: React.ReactNode; onClose: () => void; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d || d.open) return;
    d.showModal();
    heading.current?.focus({ preventScroll: true });
    d.scrollTop = 0;
  }, []);
  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
      className="fixed inset-x-0 bottom-0 top-auto m-0 max-h-[88dvh] w-full max-w-none overflow-y-auto overscroll-contain rounded-t-2xl bg-white text-navy sm:inset-y-0 sm:left-auto sm:right-0 sm:h-dvh sm:max-h-none sm:w-[30rem] sm:rounded-none"
    >
      <div className="flex min-h-full flex-col px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-8 sm:pt-7">
        <div className="mb-4 flex items-center justify-between gap-4">
          {tag}
          <button type="button" onClick={() => dialog.current?.close()} className="btn btn-line btn-small">
            Close
          </button>
        </div>
        <h2 id="sheet-title" ref={heading} tabIndex={-1} className="mb-3 text-[1.75rem] font-extrabold leading-tight tracking-tight">
          {title}
        </h2>
        {children}
      </div>
    </dialog>
  );
}
