import type { Metadata } from "next";
import { DraftNote, PageHead, TopicList } from "@/components/site";
import { healthIntro } from "@/content/site/home";

export const metadata: Metadata = { title: "Health information" };

export default function Health() {
  return (
    <>
      <PageHead title={healthIntro.title} intro={healthIntro.text} />
      <div className="bg-pale py-10 sm:py-16">
        <div className="wrap">
          <TopicList />
        </div>
      </div>
      <div className="wrap pb-6 pt-8 sm:pt-10">
        <DraftNote />
      </div>
    </>
  );
}
