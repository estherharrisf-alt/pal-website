import type { Metadata } from "next";
import { Gallery } from "@/components/gallery";
import { PageHead } from "@/components/site";

export const metadata: Metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <>
      <PageHead title="PAL in pictures" intro="Choose an activity, or open a photo to see it full screen." stack />
      <div className="wrap pb-14 sm:pb-24">
        <Gallery />
      </div>
    </>
  );
}
