"use client";

import { PrintIcon } from "./icons";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="btn btn-ink no-print"
    >
      <PrintIcon className="size-4" />
      {label}
    </button>
  );
}
