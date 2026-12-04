"use client";

import { useEffect } from "react";

/** Browser print headers/footers use the current address. Drop query/hash so a UTM icebreaker does not print the long tag. */
export function PrintButton({ label = "Print this report" }: { label?: string }) {
  useEffect(() => {
    let prior: string | null = null;

    const onBeforePrint = () => {
      const { pathname, search, hash } = window.location;
      if (!search && !hash) {
        prior = null;
        return;
      }
      prior = pathname + search + hash;
      window.history.replaceState(window.history.state, "", pathname);
    };

    const onAfterPrint = () => {
      if (!prior) return;
      window.history.replaceState(window.history.state, "", prior);
      prior = null;
    };

    window.addEventListener("beforeprint", onBeforePrint);
    window.addEventListener("afterprint", onAfterPrint);
    return () => {
      window.removeEventListener("beforeprint", onBeforePrint);
      window.removeEventListener("afterprint", onAfterPrint);
      if (prior) {
        window.history.replaceState(window.history.state, "", prior);
      }
    };
  }, []);

  return (
    <button
      type="button"
      className="btn-primary !py-2.5 !text-sm"
      onClick={() => window.print()}
    >
      {label}
    </button>
  );
}
