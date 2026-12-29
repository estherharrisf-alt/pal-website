import type { Metadata } from "next";
import { Suspense } from "react";
import { MembersFromLink, MembersTable } from "@/components/app/member-tables";
import { ScreenHead } from "@/components/app/ui";
import { countStatus, fullMembers } from "@/content/sample/members";

export const metadata: Metadata = { title: "Members, dashboard demo" };

export default function Members() {
  return (
    <>
      <ScreenHead title="Members" text={`${fullMembers.length} members and ${countStatus("Pending")} applications. Every person here is invented.`} />
      <Suspense fallback={<MembersTable />}>
        <MembersFromLink />
      </Suspense>
    </>
  );
}
