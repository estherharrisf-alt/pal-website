"use client";

import { useState } from "react";
import { reminders } from "@/content/sample/me";
import { demoFormNote } from "@/content/site/membership";
import { DemoForm } from "../demo-form";
import { Note, SampleTag } from "../site";
import { Sheet } from "./sheet";

export function EditDetails() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-line btn-small">
        Edit details
      </button>
      {open && (
        <Sheet title="Edit your details" tag={<SampleTag />} onClose={() => setOpen(false)}>
          <Note className="mb-5">{demoFormNote}</Note>
          <DemoForm
            fields={[
              { name: "work", label: "Your place of work", required: true },
              { name: "county", label: "Your county", type: "select", options: ["Nimba", "Montserrado", "Margibi", "Bong", "Lofa", "Grand Bassa"] },
            ]}
            button="Finish editing"
            doneTitle="Details complete"
            doneText="In the full build, your profile would now show the new details. This demo did not save them."
          />
        </Sheet>
      )}
    </>
  );
}

export function PayDues() {
  const [asked, setAsked] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setAsked(true)} className="btn btn-white">
        Pay dues
      </button>
      <p role="status" className={asked ? "border-t border-[#4a5f96] pt-4 text-base md:col-span-full" : "sr-only"}>
        {asked && "This is a demo, so no payment is taken. In the full build, members would pay here by mobile money or card."}
      </p>
    </>
  );
}

export function Reminders() {
  const [on, setOn] = useState<Record<string, boolean>>(Object.fromEntries(reminders.map((r) => [r.id, r.on])));
  return (
    <ul className="border-t border-line-soft">
      {reminders.map((r) => (
        <li key={r.id} className="border-b border-line-soft">
          <button
            type="button"
            role="switch"
            aria-checked={on[r.id]}
            onClick={() => setOn((s) => ({ ...s, [r.id]: !s[r.id] }))}
            className="group flex w-full items-center justify-between gap-5 py-3 text-left"
          >
            <span>
              <span className="block font-semibold leading-snug">{r.title}</span>
              <span className="block text-base text-ink2">{r.text}</span>
            </span>
            <span className="flex flex-none items-center gap-2.5 font-semibold" aria-hidden="true">
              {on[r.id] ? "On" : "Off"}
              <span className="flex h-7 w-12 items-center rounded-full bg-field px-[3px] transition-colors group-aria-checked:bg-navy">
                <span className="size-[22px] rounded-full bg-white transition-transform group-aria-checked:translate-x-5" />
              </span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  );
}
