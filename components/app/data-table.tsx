"use client";

import { useId, useRef, useState } from "react";
import { Icon } from "../icons";

type SortValue = string | number | null;
export type Column<T> = {
  id: string;
  label: string;
  kind?: "text" | "number" | "date";
  sort: (row: T) => SortValue;
  cell: (row: T) => React.ReactNode;
  /** Left out on phones, where the line under the name says it. "extra" columns also wait for a large screen. */
  wide?: boolean | "extra";
  end?: boolean;
};
export type Filter<T> = {
  id: string;
  label: string;
  value: (row: T) => string;
  /** Fixed order for the choices. Without it they are listed A to Z. */
  options?: readonly string[];
  /** Shown as buttons with a count, for the filter people use most */
  chips?: boolean;
};
type Props<T> = {
  caption: string;
  /** What a row is called, for "Showing 1 to 10 of 48 members" */
  noun: readonly [one: string, many: string];
  rows: readonly T[];
  rowKey: (row: T) => string;
  columns: readonly Column<T>[];
  /** The line under the first column on phones */
  under?: (row: T) => React.ReactNode;
  filters?: readonly Filter<T>[];
  search?: { label: string; hint?: string; text: (row: T) => string };
  sortBy: readonly [column: string, direction: Direction];
  start?: Record<string, string>;
  pageSize?: number;
  /** Totals for whatever is currently filtered */
  totals?: (rows: readonly T[]) => React.ReactNode;
};
type Direction = "asc" | "desc";

const words = {
  text: ["A to Z", "Z to A"],
  number: ["lowest first", "highest first"],
  date: ["oldest first", "newest first"],
} as const;

const compare = (a: SortValue, b: SortValue, dir: Direction) => {
  // Rows with nothing to sort by always go last.
  if (a === null || b === null) return a === b ? 0 : a === null ? 1 : -1;
  const n = typeof a === "number" && typeof b === "number" ? a - b : String(a).localeCompare(String(b), "en", { numeric: true });
  return dir === "asc" ? n : -n;
};

/** First, last and the pages around the current one. 0 marks a gap. */
const pageList = (page: number, pages: number) => {
  const keep = [...new Set([1, page - 1, page, page + 1, pages])].filter((p) => p >= 1 && p <= pages).sort((a, b) => a - b);
  return keep.flatMap((p, i) => (i && p - keep[i - 1]! > 1 ? [0, p] : [p]));
};

export function DataTable<T>({ caption, noun, rows, rowKey, columns, under, filters = [], search, sortBy, start = {}, pageSize = 10, totals }: Props<T>) {
  const id = useId();
  const top = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<Record<string, string>>(start);
  const [sort, setSort] = useState<readonly [string, Direction]>(sortBy);
  const [size, setSize] = useState(pageSize);
  const [page, setPage] = useState(1);
  const [panel, setPanel] = useState(false);

  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const passes = (row: T, skip?: string) =>
    filters.every((f) => f.id === skip || !chosen[f.id] || f.value(row) === chosen[f.id]) &&
    (!search || terms.every((w) => search.text(row).toLowerCase().includes(w)));

  const column = columns.find((c) => c.id === sort[0])!;
  const found = rows.filter((r) => passes(r)).sort((a, b) => compare(column.sort(a), column.sort(b), sort[1]));
  const pages = Math.max(1, Math.ceil(found.length / size));
  const at = Math.min(page, pages);
  const first = (at - 1) * size;
  const visible = found.slice(first, first + size);

  const choices = (f: Filter<T>) => f.options ?? [...new Set(rows.map(f.value))].sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  const choose = (key: string, value: string) => {
    setChosen((c) => ({ ...c, [key]: value }));
    setPage(1);
  };
  const clear = () => {
    setQuery("");
    setChosen({});
    setPage(1);
  };
  const go = (p: number) => {
    setPage(p);
    const y = top.current?.getBoundingClientRect().top ?? 0;
    if (y < 0) scrollBy({ top: y - 72 });
  };

  const chips = filters.filter((f) => f.chips);
  const selects = filters.filter((f) => !f.chips);
  const picked = selects.filter((f) => chosen[f.id]).length;
  const narrowed = Boolean(query.trim()) || Object.values(chosen).some(Boolean);

  return (
    <div ref={top} className="@container">
      <div className="mb-3 flex flex-wrap items-end gap-x-4 gap-y-3">
        {
          <div className={search ? "flex w-full flex-wrap items-end gap-2.5" : "contents"}>
            {search && (
              <div className="relative min-w-0 flex-1 @min-[40rem]:max-w-sm">
                <label htmlFor={`${id}q`} className="sr-only">
                  {search.label}
                </label>
                <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-ink2" />
                <input
                  id={`${id}q`}
                  type="search"
                  enterKeyHint="search"
                  autoComplete="off"
                  placeholder={search.hint ?? search.label}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  className="field pl-11 placeholder:text-ink2"
                />
              </div>
            )}
            <button
              type="button"
              aria-expanded={panel}
              aria-controls={`${id}panel`}
              aria-label={`${selects.length ? "Filter and sort" : "Sort"}${picked ? `, ${picked} chosen` : ""}`}
              onClick={() => setPanel(!panel)}
              className="field flex w-auto flex-none items-center gap-2 px-3.5 font-semibold @min-[40rem]:hidden"
            >
              <Icon name="filter" className="max-[22.4rem]:hidden" />
              {selects.length ? "Filter" : "Sort"}
              {picked > 0 && <span className="rounded bg-navy px-2 text-white">{picked}</span>}
            </button>
            <div id={`${id}panel`} className={`${panel ? "grid" : "hidden"} order-last w-full grid-cols-1 gap-3 rounded-lg bg-pale p-4 min-[24rem]:grid-cols-2 @min-[40rem]:contents`}>
              {selects.map((f) => (
                <div key={f.id} className="min-w-0 @min-[40rem]:w-40 @min-[50rem]:w-44">
                  <label htmlFor={`${id}${f.id}`} className="mb-1 block text-[0.95rem] font-semibold text-ink2">
                    {f.label}
                  </label>
                  <select id={`${id}${f.id}`} value={chosen[f.id] ?? ""} onChange={(e) => choose(f.id, e.target.value)} className="field select text-base">
                    <option value="">All</option>
                    {choices(f).map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                </div>
              ))}
              <div className="col-span-full min-w-0 @min-[40rem]:hidden">
                <label htmlFor={`${id}sort`} className="mb-1 block text-[0.95rem] font-semibold text-ink2">
                  Sort by
                </label>
                <select
                  id={`${id}sort`}
                  value={sort.join(" ")}
                  onChange={(e) => {
                    const [c, d] = e.target.value.split(" ");
                    setSort([c!, d as Direction]);
                    setPage(1);
                  }}
                  className="field select text-base"
                >
                  {columns.flatMap((c) =>
                    (["asc", "desc"] as const).map((d, i) => (
                      <option key={c.id + d} value={`${c.id} ${d}`}>
                        {c.label}, {words[c.kind ?? "text"][i]}
                      </option>
                    )),
                  )}
                </select>
              </div>
            </div>
          </div>
        }
        {chips.map((f) => (
          <div key={f.id} role="group" aria-label={f.label} className={`flex flex-wrap gap-2 ${search ? "" : "-order-1"}`}>
            {["", ...choices(f)].map((o) => (
              <button key={o} type="button" className="chip" aria-pressed={(chosen[f.id] ?? "") === o} onClick={() => choose(f.id, o)}>
                {o || "All"}{" "}
                <span className="font-normal tabular-nums">{rows.filter((r) => passes(r, f.id) && (!o || f.value(r) === o)).length}</span>
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-5 text-base text-ink2">
        <p role="status">
          {found.length === 0
            ? `No ${noun[1]} match`
            : found.length <= size
              ? `${found.length} ${noun[found.length === 1 ? 0 : 1]}`
              : `Showing ${first + 1} to ${first + visible.length} of ${found.length} ${noun[1]}`}
        </p>
        {narrowed && (
          <button type="button" onClick={clear} className="text-link text-base">
            Clear filters
          </button>
        )}
      </div>

      {found.length === 0 ? (
        <p className="border-y border-line py-10 text-center text-ink2">Try another word, or clear the filters to see everything.</p>
      ) : (
        <table className="w-full border-b border-line text-left @max-[40rem]:border-t">
          <caption className="sr-only">{caption}</caption>
          <thead className="@max-[40rem]:sr-only">
            <tr className="border-b-2 border-navy">
              {columns.map((c) => {
                const on = sort[0] === c.id;
                return (
                  <th key={c.id} scope="col" aria-sort={on ? (sort[1] === "asc" ? "ascending" : "descending") : undefined} className={`pr-4 align-bottom last:pr-0 @min-[50rem]:pr-5 ${c.wide === "extra" ? "@min-[40rem]:@max-[50rem]:hidden" : ""}`}>
                    {/* Phones sort from the menu above, so the header there is only read out */}
                    <span className="@min-[40rem]:hidden">{c.label}</span>
                    <button
                      type="button"
                      onClick={() => {
                        setSort([c.id, on ? (sort[1] === "asc" ? "desc" : "asc") : c.kind === "text" || !c.kind ? "asc" : "desc"]);
                        setPage(1);
                      }}
                      className={`hidden min-h-11 w-full items-center gap-1 whitespace-nowrap @min-[40rem]:flex text-base font-bold ${c.end ? "justify-end" : ""}`}
                    >
                      {c.label}
                      <Icon name={on ? (sort[1] === "asc" ? "up" : "down") : "sort"} size={18} className={on ? "text-red" : "text-[#7a89ae]"} />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {visible.map((r) => (
              <tr key={rowKey(r)} className="border-t border-line-soft first:border-0 hover:bg-[#f6f9fe]">
                {columns.map((c, i) => (
                  <td
                    key={c.id}
                    className={`pr-4 align-middle @min-[50rem]:pr-5 leading-snug last:pr-0 @max-[40rem]:py-2.5 @max-[40rem]:last:text-right @min-[40rem]:py-2.5 ${c.end ? "text-right tabular-nums" : ""} ${c.wide === "extra" ? "@max-[50rem]:hidden" : c.wide ? "@max-[40rem]:hidden" : ""} ${i === 0 ? "font-semibold" : "text-base"}`}
                  >
                    {c.cell(r)}
                    {i === 0 && under && <span className="block text-base font-normal leading-snug text-ink2 @min-[40rem]:hidden">{under(r)}</span>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {totals && found.length > 0 && <div className="border-b border-line py-3.5 font-bold">{totals(found)}</div>}

      {found.length > Math.min(pageSize, size) && (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
          <nav aria-label={`${caption}: pages`} className="flex w-full items-center justify-between gap-2 @min-[35rem]:w-auto @min-[35rem]:justify-start">
            <button type="button" disabled={at === 1} onClick={() => go(at - 1)} className="btn btn-line btn-small">
              Previous
            </button>
            <span className="text-base font-semibold tabular-nums @min-[35rem]:px-3 @min-[40rem]:hidden">
              Page {at} of {pages}
            </span>
            <span className="hidden gap-1 @min-[40rem]:flex">
              {pageList(at, pages).map((p, i) =>
                p === 0 ? (
                  <span key={`gap${i}`} aria-hidden="true" className="flex min-w-8 items-center justify-center">…</span>
                ) : (
                  <button
                    key={p}
                    type="button"
                    aria-label={`Page ${p}`}
                    aria-current={p === at ? "page" : undefined}
                    onClick={() => go(p)}
                    className="min-h-11 min-w-11 rounded-md text-base font-semibold tabular-nums hover:bg-pale aria-[current]:bg-navy aria-[current]:text-white"
                  >
                    {p}
                  </button>
                ),
              )}
            </span>
            <button type="button" disabled={at === pages} onClick={() => go(at + 1)} className="btn btn-line btn-small">
              Next
            </button>
          </nav>
          <label className="flex items-center gap-2.5 text-base text-ink2">
            <span>
              Rows <span className="@min-[40rem]:@max-[50rem]:hidden">on each page</span>
            </span>
            <select
              aria-label="Rows on each page"
              value={size}
              onChange={(e) => {
                setSize(Number(e.target.value));
                setPage(1);
              }}
              className="field select min-h-11 w-auto py-1.5 text-base text-navy"
            >
              {[pageSize, pageSize * 2, pageSize * 5].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
        </div>
      )}
    </div>
  );
}

/** The name in the first column, which opens the full record */
export function RowButton({ onClick, children, label }: { onClick: () => void; children: React.ReactNode; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      data-tap="extended"
      className="relative inline-block py-1 text-left font-bold leading-snug underline decoration-line decoration-2 underline-offset-4 before:absolute before:-inset-x-2 before:-inset-y-2 hover:decoration-red"
    >
      {children}
    </button>
  );
}
