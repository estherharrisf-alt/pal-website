import type { Metadata } from "next";
import { LibraryTable } from "@/components/app/tables";
import { ScreenHead } from "@/components/app/ui";

export const metadata: Metadata = { title: "Library, member portal demo" };

export default function Library() {
  return (
    <>
      <ScreenHead title="Library" text="Publications and professional resources for members. All titles are samples." />
      <LibraryTable />
    </>
  );
}
