"use client";

import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { shortDate, usd } from "@/content/sample/format";
import { members, MEMBER_STATUSES, type Member } from "@/content/sample/members";
import { SampleTag } from "../site";
import { DataTable, RowButton } from "./data-table";
import { Sheet } from "./sheet";
import { Details, Status } from "./ui";

const nextStep: Record<Member["status"], string> = {
  Active: "Membership is up to date. Nothing to do.",
  "Due soon": "In the full build, a renewal reminder would go out from here.",
  Overdue: "In the full build, an administrator would send a dues reminder from here.",
  Pending: "In the full build, an administrator would approve or decline this application here.",
};

function MembersTable({ status = "" }: { status?: string }) {
  const [open, setOpen] = useState<Member | null>(null);
  return (
    <>
      <DataTable
        caption="Members and applications"
        noun={["member", "members"]}
        rows={members}
        rowKey={(m) => m.number}
        sortBy={["name", "asc"]}
        start={{ status }}
        search={{ label: "Search members by name, number or county", hint: "Search members", text: (m) => `${m.name} ${m.number} ${m.county} ${m.profession}` }}
        filters={[
          { id: "status", label: "Status", value: (m) => m.status, options: MEMBER_STATUSES, chips: true },
          { id: "county", label: "County", value: (m) => m.county },
          { id: "profession", label: "Profession", value: (m) => m.profession },
        ]}
        under={(m) => `${m.profession}, ${m.county}`}
        columns={[
          { id: "name", label: "Member", sort: (m) => m.name, cell: (m) => <RowButton onClick={() => setOpen(m)}>{m.name}</RowButton> },
          { id: "number", label: "Number", wide: "extra", sort: (m) => m.number, cell: (m) => m.number },
          { id: "profession", label: "Profession", wide: true, sort: (m) => m.profession, cell: (m) => m.profession },
          { id: "county", label: "County", wide: "extra", sort: (m) => m.county, cell: (m) => m.county },
          { id: "renews", label: "Renews", kind: "date", wide: true, sort: (m) => m.renews, cell: (m) => <span className="whitespace-nowrap">{m.renews ? shortDate(m.renews) : "Not started"}</span> },
          { id: "dues", label: "Dues", kind: "number", wide: true, end: true, sort: (m) => m.dues, cell: (m) => usd(m.dues) },
          { id: "status", label: "Status", sort: (m) => m.status, cell: (m) => <Status>{m.status}</Status> },
        ]}
        totals={(found) => (
          <p className="flex flex-wrap justify-between gap-x-6">
            <span>Yearly dues for {found.length === 1 ? "this member" : `these ${found.length}`}</span>
            <span className="tabular-nums">{usd(found.reduce((t, m) => t + m.dues, 0))}</span>
          </p>
        )}
      />
      {open && (
        <Sheet title={open.name} tag={<SampleTag />} onClose={() => setOpen(null)}>
          <Status>{open.status}</Status>
          <div className="mt-5">
            <Details
              items={[
                ["Member number", open.number],
                ["Profession", open.profession],
                ["Category", `Sample category ${open.category}`],
                ["County", open.county],
                [open.status === "Pending" ? "Applied" : "Member since", shortDate(open.since)],
                ["Renewal date", open.renews ? shortDate(open.renews) : "Not started"],
                ["Yearly dues", usd(open.dues)],
                ["Last dues payment", open.paidOn ? shortDate(open.paidOn) : "None in 2026"],
              ]}
            />
          </div>
          <p className="mt-5 rounded-md bg-pale px-4 py-3 text-base text-ink2">{nextStep[open.status]}</p>
        </Sheet>
      )}
    </>
  );
}

/** Reads the filter from the address. Kept apart so the list itself is never replaced while the page loads. */
function StatusInLink({ onRead }: { onRead: (status: string) => void }) {
  const asked = useSearchParams().get("status") ?? "";
  const status = (MEMBER_STATUSES as readonly string[]).includes(asked) ? asked : "";
  useEffect(() => onRead(status), [onRead, status]);
  return null;
}

/** Lets a link such as /dashboard/members?status=Overdue open the list already filtered */
export function MembersFromLink() {
  const [status, setStatus] = useState("");
  return (
    <>
      <Suspense>
        <StatusInLink onRead={setStatus} />
      </Suspense>
      <MembersTable key={status} status={status} />
    </>
  );
}
