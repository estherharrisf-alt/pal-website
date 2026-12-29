import type { Metadata } from "next";
import { EditDetails, Reminders } from "@/components/app/profile-controls";
import { Details, ScreenHead, SectionHead } from "@/components/app/ui";
import { longDate } from "@/content/sample/format";
import { me } from "@/content/sample/me";

export const metadata: Metadata = { title: "Profile, member portal demo" };

export default function Profile() {
  return (
    <>
      <ScreenHead title="Profile" text="The details PAL holds for you.">
        <EditDetails />
      </ScreenHead>
      <div className="grid items-start gap-x-14 gap-y-7 md:grid-cols-[13rem_minmax(0,1fr)]">
        <div aria-hidden="true" className="flex aspect-square w-32 flex-col items-center justify-center rounded-md bg-[#e3eaf7] text-[0.95rem] text-ink2 md:w-full">
          <span className="text-5xl font-extrabold leading-tight tracking-tighter text-[#5a70a8]">{me.name.split(" ").map((w) => w[0])}</span>
          Sample photo
        </div>
        <Details
          items={[
            ["Name", me.name],
            ["Member number", me.number],
            ["Profession", me.profession],
            ["Category", `Sample category ${me.category}`],
            ["Place of work", "Sample clinic"],
            ["County", me.county],
            ["Phone", "[Sample phone]"],
            ["Email", "[Sample email]"],
            ["Member since", longDate(me.since)],
            ["Renewal date", longDate(me.renews!)],
          ]}
        />
      </div>
      <section className="mt-12">
        <SectionHead title="Reminders" />
        <Reminders />
      </section>
    </>
  );
}
