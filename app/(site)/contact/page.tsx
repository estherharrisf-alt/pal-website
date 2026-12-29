import type { Metadata } from "next";
import { DemoForm, type Field } from "@/components/demo-form";
import { Note, PageHead } from "@/components/site";
import { contact } from "@/content/site/general";
import { contactTopics, demoFormNote } from "@/content/site/membership";

export const metadata: Metadata = { title: "Contact" };

const fields: Field[] = [
  { name: "name", label: "Your name", required: true, half: true },
  { name: "email", label: "Your email", type: "email", required: true, half: true },
  { name: "topic", label: "What is this about?", type: "select", options: contactTopics },
  { name: "message", label: "Your message", type: "textarea", required: true },
];
const details = [
  ["Office", contact.address],
  ["Phone", contact.phone],
  ["Email", contact.email],
] as const;

export default function Contact() {
  return (
    <>
      <PageHead title="Talk to PAL" intro="For questions, partnerships and support for children’s health in Liberia." stack />
      <div className="wrap split pb-14 sm:pb-24">
        <section>
          <h2 className="mb-4 text-[1.5rem] font-bold">Contact details</h2>
          <dl className="rows">
            {details.map(([label, value]) => (
              <div key={label} className="!py-4 first:!pt-0">
                <dt className="text-base text-ink2">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2 className="text-[1.5rem] font-bold">Send a message</h2>
          <Note className="mb-6 mt-3">{demoFormNote}</Note>
          <DemoForm
            fields={fields}
            button="Finish message"
            doneTitle="Message complete"
            doneText="This is where PAL would confirm that your message arrived. Nothing you typed was sent or saved."
          />
        </section>
      </div>
      <section id="donate" className="on-dark band bg-navy text-white">
        <div className="wrap split">
          <h2 className="text-section">Donate or partner</h2>
          <div className="space-y-4 text-ondark">
            <p>
              Support a program, sponsor training for health workers, or bring your organization’s skills to PAL’s work.
              Tell us what you have in mind and PAL will reply.
            </p>
            <p className="text-base">Online giving can be added in the full build. This concept takes no payments.</p>
          </div>
        </div>
      </section>
    </>
  );
}
