import type { Metadata } from "next";
import { JoinCard, PageHead, People } from "@/components/site";
import { board, officers } from "@/content/site/leadership";

export const metadata: Metadata = { title: "Leadership" };

export default function Leadership() {
  return (
    <>
      <PageHead
        title="The people leading PAL"
        intro="Five officers and three board members guide the association’s work."
        photo="together"
        next="pale"
      />
      <section className="band bg-pale !pt-6">
        <div className="wrap">
          <h2 className="mb-6 text-section sm:mb-8">Officers</h2>
          <People people={officers} columns={5} />
        </div>
      </section>
      <section className="band arc bg-white">
        <div className="wrap" data-reveal>
          <h2 className="mb-6 text-section sm:mb-8">Board members</h2>
          <People people={board} />
        </div>
      </section>
      <JoinCard />
    </>
  );
}
