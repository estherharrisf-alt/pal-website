import type { Metadata } from "next";
import { DemoForm, type Field } from "@/components/demo-form";
import { Note, PageHead } from "@/components/site";
import { demoFormNote, membership } from "@/content/site/membership";

export const metadata: Metadata = { title: "Membership" };

const fields: Field[] = [
  { name: "name", label: "Your full name", required: true, half: true },
  { name: "email", label: "Your email", type: "email", required: true, half: true },
  { name: "profession", label: "Your profession", type: "select", options: membership.professions, half: true },
  { name: "work", label: "Your place of work", half: true },
  { name: "why", label: "Why would you like to join?", type: "textarea" },
];

export default function Membership() {
  return (
    <>
      <PageHead title={membership.title} intro={membership.intro} photo="group-seven" focus="50% 32%" />
      <section className="wrap split pb-20 pt-6 lg:pb-32">
        <h2 className="text-section">Why join</h2>
        <ul className="rows">
          {membership.reasons.map((r) => (
            <li key={r.title}>
              <strong className="block text-[1.375rem] leading-snug tracking-tight">{r.title}</strong>
              <span className="text-ink2">{r.text}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="band arc bg-pale">
        <div className="wrap split" data-reveal>
          <div>
            <h2 className="text-section">How it works</h2>
            <p className="mt-4 text-base text-ink2">{membership.pending}</p>
          </div>
          <ol className="rows [--rule:#becbe5]">
            {membership.steps.map((s, i) => (
              <li key={s.title} className="grid grid-cols-[2.75rem_1fr]">
                <b aria-hidden="true" className="text-[2rem] font-extrabold leading-none text-red">{i + 1}</b>
                <span>
                  <strong className="block text-[1.375rem] leading-snug tracking-tight">{s.title}</strong>
                  <span className="text-ink2">{s.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section id="apply" className="band arc bg-white">
        <div className="wrap split">
          <div>
            <h2 className="text-section">Membership application</h2>
            <Note className="mt-5">{demoFormNote}</Note>
          </div>
          <DemoForm
            fields={fields}
            button="Finish application"
            doneTitle="Application complete"
            doneText="This is where PAL would thank you and explain what happens next. Nothing you typed was sent or saved."
          />
        </div>
      </section>
    </>
  );
}
