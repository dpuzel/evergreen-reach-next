import type { ReactNode } from "react";
import Link from "next/link";
import { IconMail, IconPhone } from "@/components/Icons";
import { PorchLamps } from "@/components/PorchLamps";
import { site } from "@/lib/site";
import {
  LAMP_COPY,
  SIGNAL_COPY,
  formatPorchDate,
  plainWordsFor,
  scoreLine,
  type PorchReport,
} from "@/lib/porch-core";

export function PorchSheet({
  report,
  actions,
  embedded,
}: {
  report: PorchReport;
  actions?: ReactNode;
  embedded?: boolean;
}) {
  const TitleTag = embedded ? "h2" : "h1";
  const plain = plainWordsFor(report);
  const canonical = `${site.url}/porch/${report.slug}`;
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    `Front Porch · ${report.business || "your shop"}`,
  )}`;

  return (
    <article
      className={`porch-sheet relative overflow-hidden rounded-2xl border px-5 py-8 sm:px-10 sm:py-12 ${
        report.demo ? "border-huckleberry/30" : "border-sage/15"
      }`}
    >
      <div className="porch-ruled pointer-events-none absolute inset-0" aria-hidden />

      <header className="relative">
        {report.demo ? (
          <p className="eyebrow mb-4">Front Porch Report · SAMPLE</p>
        ) : (
          <>
            <p className="eyebrow mb-4 hidden print:block">Front Porch Report</p>
            <div className="no-print relative -mx-5 -mt-8 mb-8 border-b border-sage/15 bg-cream/[0.035] px-5 pb-6 pt-6 sm:-mx-10 sm:-mt-12 sm:px-10 sm:pt-8">
              <p className="eyebrow mb-3">Front Porch Report</p>
              <p className="mb-3 max-w-xl text-sm leading-relaxed text-sage">
                This page is yours to keep. No contract attached. Reply when you
                have a minute, or call us.
              </p>
              <div className="flex flex-row flex-wrap gap-2">
                <a
                  href={`mailto:${site.email}`}
                  className="btn-primary !px-3.5 !py-1.5 !text-sm"
                  aria-label="Email Evergreen Reach"
                >
                  Reply
                  <IconMail />
                </a>
                <a
                  href={site.phoneHref}
                  className="btn-ghost !px-3.5 !py-1.5 !text-sm"
                  aria-label="Call Evergreen Reach"
                >
                  Call
                  <IconPhone />
                </a>
              </div>
            </div>
          </>
        )}
        <TitleTag className="font-display mb-3 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
          {report.business || "Unnamed shop"}
        </TitleTag>
        <p className="text-sm text-sage">
          {report.demo
            ? "SAMPLE · not a real shop"
            : `Generated for ${report.business || "this business"}`}
          {report.town ? ` · ${report.town}` : ""}
          {" · "}
          <time dateTime={report.generated}>
            {formatPorchDate(report.generated)}
          </time>
        </p>
        {(report.phone || report.website) && (
          <p className="mt-2 text-sm text-sage/70">
            {report.phone}
            {report.phone && report.website ? " · " : ""}
            {report.website ? (
              <a
                href={report.website}
                className="underline decoration-sage/30 underline-offset-4 hover:text-cream"
              >
                {report.website.replace(/^https?:\/\//, "")}
              </a>
            ) : null}
          </p>
        )}
        <p className="porch-canonical mt-2 text-xs tracking-wide text-sage/60">
          {canonical}
        </p>

        <p className="porch-headline font-display mt-8 mb-3 text-xl leading-snug text-cream sm:text-2xl">
          {report.headline || "Six lamps. Plain English. One next move each."}
        </p>

        <aside className="porch-plain mt-8 rounded-xl border border-sage/20 bg-cream/[0.04] px-5 py-5 sm:px-6">
          <p className="eyebrow mb-4">In plain words</p>
          <dl className="space-y-4">
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] uppercase text-sage">
                What&apos;s wrong
              </dt>
              <dd className="mt-1 leading-relaxed text-cream">{plain.wrong}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] uppercase text-sage">
                What it costs you
              </dt>
              <dd className="mt-1 leading-relaxed text-cream">{plain.cost}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold tracking-[0.16em] uppercase text-sage">
                The one fix
              </dt>
              <dd className="mt-1 leading-relaxed text-cream">{plain.fix}</dd>
            </div>
          </dl>
        </aside>

        {embedded ? null : (
          <div className="porch-next mt-5 rounded-xl border border-sage/25 bg-forest-800/35 px-5 py-5 sm:px-6">
            <p className="font-display mb-2 text-lg text-cream">One next step</p>
            <p className="mb-4 max-w-xl leading-relaxed text-cream-dim">
              {`Reply to this email and we'll take the first pass on the one fix above. If you opened this in a browser, write ${site.email} and we'll start from there.`}
            </p>
            <a
              href={mailto}
              className="btn-primary no-print !px-3.5 !py-1.5 !text-sm"
              aria-label={`Email ${site.email}`}
            >
              Write us
              <IconMail />
            </a>
          </div>
        )}

        <div className="porch-lamps-wrap my-8">
          <PorchLamps signals={report.signals} />
        </div>

        <p className="porch-summary max-w-xl text-[1.0625rem] leading-relaxed text-cream-dim">
          {report.summary}
        </p>
        <p className="mt-4 text-sm tracking-wide text-sage">{scoreLine(report)}</p>
      </header>

      <ol className="porch-signals relative mt-10 space-y-8">
        {report.signals.map((signal, index) => (
          <li
            key={signal.id}
            className="porch-signal border-t border-sage/10 pt-6"
          >
            <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-cream">
                <span className="mr-2 text-sage/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {SIGNAL_COPY[signal.id].label}
              </h2>
              <span
                className={`text-xs font-semibold tracking-[0.16em] uppercase ${
                  signal.lamp === "lit"
                    ? "text-sage"
                    : signal.lamp === "dim"
                      ? "text-bark-warm"
                      : "text-sage/45"
                }`}
              >
                {LAMP_COPY[signal.lamp].label}
              </span>
            </div>
            <p className="mb-3 text-sm text-sage/70">
              {SIGNAL_COPY[signal.id].question}
            </p>
            <p className="mb-3 leading-relaxed text-cream-dim">
              {signal.note || "Not scored yet."}
            </p>
            <p className="text-sm leading-relaxed text-cream">
              <span className="text-sage">Next move. </span>
              {signal.next || "Not yet."}
            </p>
          </li>
        ))}
      </ol>

      <footer className="porch-sheet-footer relative mt-12 border-t border-sage/10 pt-8">
        {report.demo ? (
          <div className="mb-4 max-w-xl">
            <p className="mb-5 leading-relaxed text-cream-dim">
              Same six lamps we use for a real shop. This one is a SAMPLE. Not
              a real listing. Not a client send.
            </p>
            {embedded ? (
              <Link href="/#contact" className="btn-primary">
                Request one for your shop
              </Link>
            ) : null}
          </div>
        ) : (
          <p className="mb-4 max-w-xl leading-relaxed text-cream-dim">
            We put this together as a neighbor would. No contract attached.
          </p>
        )}
        <p className="text-xs tracking-wide text-sage/50">
          Evergreen Reach · Field notebook, not a pitch deck.
        </p>
        {actions ? (
          <div className="no-print mt-8">
            {actions}
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-sage/60">
              Turn off Headers and footers in the print dialog. The clean link is
              already on the report.
            </p>
          </div>
        ) : null}
      </footer>
    </article>
  );
}
