"use client";

import { useState } from "react";
import { ArrowUpRight, CheckIcon, CopyIcon } from "./icons";

export function CopyEmail({
  email,
  label,
  copiedLabel,
}: {
  email: string;
  label: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-3.5 py-2 text-[0.7rem] font-bold transition-colors hover:border-ink/35 hover:bg-paper-warm"
    >
      {copied ? <CheckIcon className="size-3.5 text-emerald" /> : <CopyIcon className="size-3.5" />}
      {copied ? copiedLabel : label}
    </button>
  );
}

type FormLabels = {
  name: string;
  email: string;
  subject: string;
  message: string;
  send: string;
  note: string;
  opened: string;
  placeholderSubject: string;
  placeholderMessage: string;
};

export function ContactForm({
  email,
  labels,
}: {
  email: string;
  labels: FormLabels;
}) {
  const [opened, setOpened] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "");
    const message = String(data.get("message") ?? "");
    const body = [
      message,
      "",
      "—",
      `${labels.name}: ${name}`,
      `${labels.email}: ${from}`,
    ].join("\n");
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/40">
            {labels.name}
          </span>
          <input name="name" required autoComplete="name" className="field" />
        </label>
        <label className="block">
          <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/40">
            {labels.email}
          </span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="field"
            dir="ltr"
          />
        </label>
      </div>
      <label className="block">
        <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/40">
          {labels.subject}
        </span>
        <input
          name="subject"
          required
          placeholder={labels.placeholderSubject}
          className="field"
        />
      </label>
      <label className="block">
        <span className="mono text-[0.56rem] uppercase tracking-[0.14em] text-ink/40">
          {labels.message}
        </span>
        <textarea
          name="message"
          required
          placeholder={labels.placeholderMessage}
          className="field"
        />
      </label>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button type="submit" className="btn btn-ink">
          {labels.send}
          <ArrowUpRight className="size-4" />
        </button>
        <p className="max-w-[24ch] text-[0.66rem] leading-snug text-ink/40">
          {opened ? labels.opened : labels.note}
        </p>
      </div>
    </form>
  );
}
