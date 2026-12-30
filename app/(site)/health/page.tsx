import type { Metadata } from "next";
import { DraftNote, PageHead, TopicList } from "@/components/site";
import { healthIntro } from "@/content/site/home";

export const metadata: Metadata = { title: "Health information" };

export default function Health() {
  return (
    <>
      <PageHead title={healthIntro.title} intro={healthIntro.text} />
      <div className="wrap space-y-6 pb-16 pt-6 sm:pb-24">
        <DraftNote />
        <TopicList level="h2" />
      </div>
    </>
  );
}
