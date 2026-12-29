"use client";

import { useEffect, useId, useRef, useState } from "react";

export type Field = {
  name: string;
  label: string;
  type?: "text" | "email" | "select" | "textarea";
  options?: readonly string[];
  required?: boolean;
  half?: boolean;
};

type Props = { fields: readonly Field[]; button: string; doneTitle: string; doneText: string };

const looksLikeEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function problem(f: Field, value: string) {
  const v = value.trim();
  if (f.required && !v) return `Enter ${f.label.charAt(0).toLowerCase()}${f.label.slice(1)}.`;
  if (f.type === "email" && v && !looksLikeEmail.test(v)) return "Enter an email address like name@example.com.";
  return "";
}

/** Checks what is typed and shows a finished state. It never sends or stores anything. */
export function DemoForm({ fields, button, doneTitle, doneText }: Props) {
  const id = useId();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [tries, setTries] = useState(0);
  const [done, setDone] = useState(false);
  const summary = useRef<HTMLDivElement>(null);
  const finished = useRef<HTMLHeadingElement>(null);
  const failed = fields.filter((f) => errors[f.name]);

  useEffect(() => {
    if (tries > 0) summary.current?.focus();
  }, [tries]);
  useEffect(() => {
    if (done) finished.current?.focus();
  }, [done]);

  if (done) {
    return (
      <div className="enter border-t-4 border-good pt-6">
        <h3 ref={finished} tabIndex={-1} className="text-[1.75rem] font-extrabold leading-tight tracking-tight">{doneTitle}</h3>
        <p className="mb-5 mt-2 text-ink2">{doneText}</p>
        <button type="button" className="btn btn-line btn-small" onClick={() => { setDone(false); setErrors({}); setTries(0); }}>
          Start again
        </button>
      </div>
    );
  }

  const check = (f: Field, value: string) => setErrors((e) => ({ ...e, [f.name]: problem(f, value) }));

  return (
    <form
      noValidate
      className="grid gap-5 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const found = Object.fromEntries(fields.map((f) => [f.name, problem(f, String(data.get(f.name) ?? ""))]));
        setErrors(found);
        if (Object.values(found).some(Boolean)) setTries((n) => n + 1);
        else setDone(true);
      }}
    >
      {tries > 0 && failed.length > 0 && (
        <div ref={summary} tabIndex={-1} role="alert" className="scroll-mt-24 rounded-md border-2 border-bad px-5 py-4 sm:col-span-2">
          <p className="font-bold">Check {failed.length === 1 ? "this field" : `these ${failed.length} fields`} and try again</p>
          <ul>
            {failed.map((f) => (
              <li key={f.name}>
                <a href={`#${id}${f.name}`} className="inline-flex min-h-11 items-center text-bad underline underline-offset-4">{errors[f.name]}</a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {fields.map((f) => {
        const error = errors[f.name];
        const shared = {
          id: `${id}${f.name}`,
          name: f.name,
          autoComplete: "off",
          "aria-required": f.required || undefined,
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? `${id}${f.name}-error` : undefined,
          onBlur: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            if (e.target.value.trim() || error) check(f, e.target.value);
          },
        };
        return (
          <div key={f.name} className={f.half ? "" : "sm:col-span-2"}>
            <label htmlFor={shared.id} className="mb-1.5 block text-base font-semibold">
              {f.label}
              {!f.required && f.type !== "select" && <span className="font-normal text-ink2"> (optional)</span>}
            </label>
            {f.type === "select" ? (
              <select {...shared} className="field select">
                {f.options?.map((o) => <option key={o}>{o}</option>)}
              </select>
            ) : f.type === "textarea" ? (
              <textarea {...shared} rows={5} className="field" />
            ) : (
              <input {...shared} type={f.type ?? "text"} inputMode={f.type === "email" ? "email" : undefined} className="field" />
            )}
            {error && <p id={`${id}${f.name}-error`} className="mt-1.5 text-base font-semibold text-bad">{error}</p>}
          </div>
        );
      })}
      <div className="sm:col-span-2">
        {/* Keeps focus in the field during the press. Otherwise a new error message moves the button and the tap is lost. */}
        <button type="submit" onMouseDown={(e) => e.preventDefault()} className="btn btn-red w-full sm:w-auto">
          {button}
        </button>
      </div>
    </form>
  );
}
