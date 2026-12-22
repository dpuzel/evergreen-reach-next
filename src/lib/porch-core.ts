export const SIGNAL_IDS = [
  "found",
  "call",
  "hours",
  "photos",
  "site",
  "nap",
] as const;

export type SignalId = (typeof SIGNAL_IDS)[number];
export type Lamp = "lit" | "dim" | "out";

export type PorchSignal = {
  id: SignalId;
  lamp: Lamp;
  note: string;
  next: string;
};

/** Three-line top of a porch. Author writes these. Missing lines fall back. */
export type PlainWords = {
  wrong: string;
  cost: string;
  fix: string;
};

export type PorchReport = {
  slug: string;
  business: string;
  town: string;
  website?: string;
  phone?: string;
  generated: string;
  prospectId?: string;
  /** Friend / flex sheet. Not a client send. Not a CRM prospect. */
  demo?: boolean;
  headline: string;
  summary: string;
  plainWords?: Partial<PlainWords>;
  signals: PorchSignal[];
};

export const SIGNAL_COPY: Record<
  SignalId,
  { label: string; question: string }
> = {
  found: {
    label: "Found nearby",
    question: "When someone nearby searches for what you do, do you show up?",
  },
  call: {
    label: "Call-ready",
    question: "Does the public number ring a human who can actually pick up?",
  },
  hours: {
    label: "Hours honest",
    question: "Do the hours on Google match the door?",
  },
  photos: {
    label: "Photos alive",
    question: "Do the pictures still look like the place this month?",
  },
  site: {
    label: "Site not rotting",
    question: "Does the website load, tell the truth, and belong to you?",
  },
  nap: {
    label: "Name, address, phone",
    question: "Do Google, the site, and the door all say the same thing?",
  },
};

export const LAMP_COPY: Record<Lamp, { label: string; hint: string }> = {
  lit: { label: "Lit", hint: "Tended. Keep it that way." },
  dim: { label: "Low", hint: "Showing, but it needs a pass." },
  out: { label: "Out", hint: "This lamp needs a pass." },
};

/** Calm cost line when a porch has no authored plainWords.cost. */
export const FALLBACK_COST: Record<SignalId, string> = {
  found: "People nearby can miss you when they search.",
  call: "Someone ready to hire can give up before they reach you.",
  hours: "A neighbor can show up at the wrong time, or think you are closed.",
  photos: "Someone new has little to go on before they decide to visit.",
  site: "A tap on the website link can land somewhere dead or confusing.",
  nap: "A neighbor looking you up can land on the wrong name or the wrong door.",
};

export function emptySignals(): PorchSignal[] {
  return SIGNAL_IDS.map((id) => ({
    id,
    lamp: "dim",
    note: "",
    next: "",
  }));
}

export function emptyReport(): PorchReport {
  return {
    slug: "",
    business: "",
    town: "",
    generated: new Date().toISOString().slice(0, 10),
    headline: "",
    summary: "",
    signals: emptySignals(),
  };
}

export function lampScore(lamp: Lamp) {
  if (lamp === "lit") return 1;
  if (lamp === "dim") return 0.5;
  return 0;
}

export function reportScore(report: PorchReport) {
  const lit = report.signals.filter((s) => s.lamp === "lit").length;
  const dim = report.signals.filter((s) => s.lamp === "dim").length;
  const out = report.signals.filter((s) => s.lamp === "out").length;
  const total = report.signals.reduce((sum, s) => sum + lampScore(s.lamp), 0);
  return { lit, dim, out, total, max: report.signals.length };
}

export function scoreLine(report: PorchReport) {
  const { lit, dim, out } = reportScore(report);
  const parts: string[] = [];
  if (lit) parts.push(`${lit} lit`);
  if (dim) parts.push(`${dim} low`);
  if (out) parts.push(`${out} out`);
  return parts.join(" · ") || "Not scored yet";
}

/** Bare hostnames in JSON become relative /porch/{host} links. Prefix https when the scheme is missing. */
export function porchWebsiteHref(website?: string): string | undefined {
  const trimmed = website?.trim() ?? "";
  if (!trimmed) return undefined;
  if (/^[a-z][a-z0-9+.-]*:/i.test(trimmed)) return trimmed;
  if (trimmed.startsWith("//")) return `https:${trimmed}`;
  return `https://${trimmed}`;
}

export function porchWebsiteLabel(website?: string): string {
  return (website?.trim() ?? "").replace(/^https?:\/\//i, "");
}

export function formatPorchDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  if (!year || !month || !day) return iso;
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export function slugifyBusiness(name: string) {
  return name
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

function firstSentence(text: string) {
  const trimmed = text.replace(/\s+/g, " ").trim();
  if (!trimmed) return "";
  const match = trimmed.match(/^.*?[.!?](?=\s|$)/);
  return match ? match[0] : trimmed;
}

function listingCopy(text: string) {
  return text.replace(/Google Business Profile/gi, "Google listing");
}

/** First out lamp, then first dim. Lit lamps are never the fallback source. */
export function fallbackSignal(report: PorchReport): PorchSignal | undefined {
  const usable = (signal: PorchSignal) => Boolean(signal.note || signal.next);
  const out =
    report.signals.find((signal) => signal.lamp === "out" && usable(signal)) ??
    report.signals.find((signal) => signal.lamp === "out");
  if (out) return out;
  return (
    report.signals.find((signal) => signal.lamp === "dim" && usable(signal)) ??
    report.signals.find((signal) => signal.lamp === "dim")
  );
}

export function plainWordsFor(report: PorchReport): PlainWords {
  const authored = report.plainWords;
  const wrong = authored?.wrong?.trim() ?? "";
  const cost = authored?.cost?.trim() ?? "";
  const fix = authored?.fix?.trim() ?? "";
  if (wrong && cost && fix) return { wrong, cost, fix };

  const need = fallbackSignal(report);
  const headline = report.headline?.trim() ?? "";

  return {
    wrong: listingCopy(
      headline ||
        firstSentence(need?.note || "") ||
        "The listing still needs a pass.",
    ),
    cost: need ? FALLBACK_COST[need.id] : "",
    fix: listingCopy(
      firstSentence(need?.next || "") ||
        "One pass on the Google listing, then we keep it honest.",
    ),
  };
}

/** Pre-publish checks for Mailman (and anyone shipping a porch JSON). */
export function porchPublishWarnings(
  report: PorchReport,
  keepOut: string[] = [],
): string[] {
  const warnings: string[] = [];
  const authored = report.plainWords;
  if (
    !authored?.wrong?.trim() ||
    !authored?.cost?.trim() ||
    !authored?.fix?.trim()
  ) {
    warnings.push("missing plainWords (wrong, cost, fix)");
  }

  const blob = JSON.stringify(report);
  if (blob.includes("\u2014")) warnings.push("em dash in copy");
  if (/google business profile/i.test(blob)) {
    warnings.push('phrase "Google Business Profile" (say "Google listing")');
  }
  for (const name of keepOut) {
    const needle = name.trim();
    if (!needle) continue;
    if (blob.toLowerCase().includes(needle.toLowerCase())) {
      warnings.push(`keep-out name: ${needle}`);
    }
  }
  return warnings;
}

export function hccNoteFromReport(report: PorchReport) {
  const { lit, dim, out } = reportScore(report);
  const lines = [
    `Front Porch Report · ${report.business} · ${report.generated}`,
    `${lit} lit / ${dim} low / ${out} out. ${report.headline}`,
    `Share: ${report.slug ? `/porch/${report.slug}` : "(draft, not published)"}`,
    "",
    ...report.signals.map((signal) => {
      const label = SIGNAL_COPY[signal.id].label;
      return `• ${label} (${signal.lamp}): ${signal.note} Next: ${signal.next}`;
    }),
  ];
  return lines.join("\n");
}
