"use client";

import { useState } from "react";
import { registrations } from "@/content/sample/events";
import { ledger, months, totals } from "@/content/sample/finance";
import { longDate, MONTHS, monthOf, shortDate, sum, usd, yearOf } from "@/content/sample/format";
import { fileSize, library, type LibraryItem } from "@/content/sample/library";
import { me, myPayments, type Payment } from "@/content/sample/me";
import { SampleTag } from "../site";
import { DataTable, RowButton } from "./data-table";
import { Sheet } from "./sheet";
import { Details, Status } from "./ui";

const signed = (e: { flow: string; amount: number }) => (e.flow === "Expense" ? `−${usd(e.amount)}` : usd(e.amount));

export function LedgerTable() {
  return (
    <DataTable
      caption="Money in and out in 2026"
      noun={["entry", "entries"]}
      rows={ledger}
      rowKey={(e) => e.id}
      sortBy={["date", "desc"]}
      search={{ label: "Search names or categories", hint: "Search money", text: (e) => `${e.detail} ${e.category}` }}
      filters={[
        { id: "flow", label: "Money in or out", value: (e) => (e.flow === "Income" ? "Money in" : "Money out"), options: ["Money in", "Money out"], chips: true },
        { id: "category", label: "Category", value: (e) => e.category },
        { id: "month", label: "Month", value: (e) => MONTHS[monthOf(e.date)]!, options: MONTHS },
      ]}
      under={(e) => `${e.category}, ${shortDate(e.date)}`}
      columns={[
        { id: "detail", label: "From or to", sort: (e) => e.detail, cell: (e) => e.detail },
        { id: "category", label: "Category", wide: true, sort: (e) => e.category, cell: (e) => e.category },
        { id: "date", label: "Date", kind: "date", wide: true, sort: (e) => e.date, cell: (e) => shortDate(e.date) },
        { id: "amount", label: "Amount", kind: "number", end: true, sort: (e) => (e.flow === "Expense" ? -e.amount : e.amount), cell: (e) => <span className="font-semibold">{signed(e)}</span> },
      ]}
      totals={(found) => {
        const money = (flow: string) => sum(found.filter((e) => e.flow === flow), (e) => e.amount);
        const [inn, out] = [money("Income"), money("Expense")];
        return (
          <dl className="flex flex-wrap gap-x-8 gap-y-1 tabular-nums">
            {inn > 0 && <div className="flex gap-2"><dt className="font-normal text-ink2">Money in</dt><dd>{usd(inn)}</dd></div>}
            {out > 0 && <div className="flex gap-2"><dt className="font-normal text-ink2">Money out</dt><dd>{usd(out)}</dd></div>}
          </dl>
        );
      }}
    />
  );
}

export function MonthsTable() {
  return (
    <DataTable
      caption="Monthly figures for 2026"
      noun={["month", "months"]}
      rows={months}
      rowKey={(m) => m.month}
      sortBy={["month", "asc"]}
      pageSize={12}
      under={(m) => `Dues ${usd(m.dues)}, donations ${usd(m.donations)}, fees ${usd(m.fees)}`}
      columns={[
        { id: "month", label: "Month", kind: "date", sort: (m) => m.index, cell: (m) => m.month },
        { id: "dues", label: "Dues", kind: "number", wide: true, end: true, sort: (m) => m.dues, cell: (m) => usd(m.dues) },
        { id: "donations", label: "Donations", kind: "number", wide: true, end: true, sort: (m) => m.donations, cell: (m) => usd(m.donations) },
        { id: "fees", label: "Event fees", kind: "number", wide: true, end: true, sort: (m) => m.fees, cell: (m) => usd(m.fees) },
        { id: "income", label: "Income", kind: "number", end: true, sort: (m) => m.income, cell: (m) => <><span className="text-ink2 @min-[40rem]:hidden">In </span>{usd(m.income)}</> },
        { id: "expenses", label: "Expenses", kind: "number", end: true, sort: (m) => m.expenses, cell: (m) => <><span className="text-ink2 @min-[40rem]:hidden">Out </span>{usd(m.expenses)}</> },
      ]}
      totals={() => (
        <p className="flex flex-wrap justify-between gap-x-6 tabular-nums">
          <span>Total for the year</span>
          <span>{usd(totals.income)} in, {usd(totals.expenses)} out</span>
        </p>
      )}
    />
  );
}

export function RegistrationsTable() {
  return (
    <DataTable
      caption="Event registrations"
      noun={["registration", "registrations"]}
      rows={registrations}
      rowKey={(r) => r.id}
      sortBy={["date", "desc"]}
      search={{ label: "Search names or professions", hint: "Search names", text: (r) => `${r.person} ${r.profession}` }}
      filters={[
        { id: "payment", label: "Payment", value: (r) => r.payment, options: ["Paid", "Not paid", "Free"], chips: true },
        { id: "event", label: "Event", value: (r) => r.event },
      ]}
      under={(r) => r.event}
      columns={[
        { id: "person", label: "Name", sort: (r) => r.person, cell: (r) => r.person },
        { id: "event", label: "Event", wide: true, sort: (r) => r.event, cell: (r) => r.event },
        { id: "profession", label: "Profession", wide: "extra", sort: (r) => r.profession, cell: (r) => r.profession },
        { id: "date", label: "Registered", kind: "date", wide: true, sort: (r) => r.registeredOn, cell: (r) => <span className="whitespace-nowrap">{shortDate(r.registeredOn)}</span> },
        { id: "fee", label: "Fee", kind: "number", wide: "extra", end: true, sort: (r) => r.fee, cell: (r) => usd(r.fee) },
        { id: "payment", label: "Payment", sort: (r) => r.payment, cell: (r) => <Status>{r.payment}</Status> },
      ]}
      totals={(found) => {
        const paid = sum(found.filter((r) => r.payment === "Paid"), (r) => r.fee);
        const open = sum(found.filter((r) => r.payment === "Not paid"), (r) => r.fee);
        return (
          <dl className="flex flex-wrap gap-x-8 gap-y-1 tabular-nums">
            <div className="flex gap-2"><dt className="font-normal text-ink2">Fees paid</dt><dd>{usd(paid)}</dd></div>
            <div className="flex gap-2"><dt className="font-normal text-ink2">Still to pay</dt><dd>{usd(open)}</dd></div>
          </dl>
        );
      }}
    />
  );
}

export function PaymentsTable({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<Payment | null>(null);
  const receipt = (p: Payment) => (
    <RowButton onClick={() => setOpen(p)} label={`Receipt for ${p.title}`}>
      Receipt
    </RowButton>
  );
  return (
    <>
      {compact ? (
        <ul className="border-t border-line-soft">
          {myPayments.slice(0, 4).map((p) => (
            <li key={p.id} className="flex min-h-[4.25rem] items-center gap-4 border-b border-line-soft py-2">
              <span className="min-w-0 flex-1">
                <span className="block font-semibold leading-snug">{p.title}</span>
                <span className="text-base text-ink2">{shortDate(p.date)}</span>
              </span>
              <span className="tabular-nums">{usd(p.amount)}</span>
              {receipt(p)}
            </li>
          ))}
        </ul>
      ) : (
        <DataTable
          caption="Payment history"
          noun={["payment", "payments"]}
          rows={myPayments}
          rowKey={(p) => p.id}
          sortBy={["date", "desc"]}
          pageSize={5}
          filters={[
            { id: "kind", label: "Payment type", value: (p) => p.kind, options: ["Dues", "Event fee"] },
            { id: "year", label: "Year", value: (p) => String(yearOf(p.date)) },
          ]}
          under={(p) => shortDate(p.date)}
          columns={[
            { id: "title", label: "Payment", sort: (p) => p.title, cell: (p) => p.title },
            { id: "date", label: "Date", kind: "date", wide: true, sort: (p) => p.date, cell: (p) => shortDate(p.date) },
            { id: "amount", label: "Amount", kind: "number", end: true, sort: (p) => p.amount, cell: (p) => usd(p.amount) },
            { id: "number", label: "Receipt", end: true, sort: (p) => p.id, cell: receipt },
          ]}
          totals={(found) => (
            <p className="flex justify-between gap-6">
              <span>Total paid</span>
              <span className="tabular-nums">{usd(sum(found, (p) => p.amount))}</span>
            </p>
          )}
        />
      )}
      {open && (
        <Sheet title="Receipt" tag={<SampleTag>Sample receipt</SampleTag>} onClose={() => setOpen(null)}>
          <img src="/img/logo.webp" alt="Pediatric Association of Liberia" width={480} height={332} className="mb-5 h-auto w-32" />
          <Details
            items={[
              ["Receipt number", open.id],
              ["Received from", me.name],
              ["For", open.title],
              ["Date", longDate(open.date)],
              ["Paid by", "Sample payment method"],
            ]}
          />
          <p className="flex justify-between border-b-2 border-navy py-4 text-[1.375rem] font-extrabold">
            <span>Total</span>
            <span className="tabular-nums">{usd(open.amount)}.00</span>
          </p>
          <p className="mt-4 text-base text-ink2">This receipt is a sample and is not proof of payment.</p>
        </Sheet>
      )}
    </>
  );
}

export function LibraryTable() {
  const [open, setOpen] = useState<LibraryItem | null>(null);
  return (
    <>
      <DataTable
        caption="Library"
        noun={["title", "titles"]}
        rows={library}
        rowKey={(l) => l.id}
        sortBy={["year", "desc"]}
        search={{ label: "Search titles", text: (l) => `${l.title} ${l.kind}` }}
        filters={[
          { id: "kind", label: "Type", value: (l) => l.kind, chips: true },
          { id: "year", label: "Year", value: (l) => String(l.year), options: ["2026", "2025", "2024", "2023"] },
        ]}
        under={(l) => `${l.kind}, ${l.year}`}
        columns={[
          { id: "title", label: "Title", sort: (l) => l.title, cell: (l) => <RowButton onClick={() => setOpen(l)}>{l.title}</RowButton> },
          { id: "kind", label: "Type", wide: true, sort: (l) => l.kind, cell: (l) => l.kind },
          { id: "year", label: "Year", kind: "date", wide: true, sort: (l) => l.year, cell: (l) => l.year },
          { id: "size", label: "Size", kind: "number", end: true, sort: (l) => l.sizeKb, cell: (l) => <span className="whitespace-nowrap">{fileSize(l.sizeKb)}</span> },
        ]}
      />
      {open && (
        <Sheet title={open.title} tag={<SampleTag>Sample resource</SampleTag>} onClose={() => setOpen(null)}>
          <Details items={[["Type", open.kind], ["Year", open.year], ["Size", fileSize(open.sizeKb)]]} />
          <p className="mt-5">In the full build, members would read or download the document here. This title is a sample and has no file behind it.</p>
        </Sheet>
      )}
    </>
  );
}
