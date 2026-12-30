import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { IconArrowRight } from "@/components/Icons";
import { SiteShell } from "@/components/SiteShell";
import {
  addOns,
  plans,
  plansPage,
  plansPath,
  shareOpenGraphImages,
  site,
  type AddOn,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Plans",
  description: plansPage.intro,
  keywords: [
    "Google listing management",
    "website maintenance",
    "local SEO",
    "rural business marketing",
    "small business digital care",
    "Evergreen Reach",
    "Field Notes",
    "Google listing for rural businesses",
  ],
  alternates: { canonical: plansPath },
  openGraph: {
    title: "Plans • Evergreen Reach",
    description: plansPage.intro,
    url: `${site.url}${plansPath}`,
    type: "website",
    images: shareOpenGraphImages,
  },
};

function FeatureItem({ text }: { text: string }) {
  const leads = ["Review-Request Kit", "Monthly Watch Report"];
  for (const lead of leads) {
    const prefix = `${lead}: `;
    if (text.startsWith(prefix)) {
      return (
        <li>
          <span>
            <span className="font-medium text-cream">{lead}:</span>{" "}
            {text.slice(prefix.length)}
          </span>
        </li>
      );
    }
  }
  return <li>{text}</li>;
}

function AddOnPrice({ addOn }: { addOn: AddOn }) {
  if (addOn.priceAsk) {
    return (
      <div className="mb-2">
        <span className="font-display text-4xl font-semibold text-cream">
          Ask us
        </span>
      </div>
    );
  }

  if (addOn.price != null) {
    return (
      <div className="mb-2 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
        <span className="font-display text-4xl font-semibold text-cream">
          ${addOn.price}
        </span>
        {addOn.priceCaption ? (
          <span className="text-sm text-cream-dim">{addOn.priceCaption}</span>
        ) : null}
      </div>
    );
  }

  return (
    <div className="mb-2 flex items-baseline gap-1.5">
      <span className="text-sm text-cream-dim">from</span>
      <span className="font-display text-4xl font-semibold text-cream">
        ${addOn.priceFrom}
      </span>
    </div>
  );
}

function AddOnCard({
  addOn,
  delay,
  hideName = false,
}: {
  addOn: AddOn;
  delay: 0 | 1 | 2;
  hideName?: boolean;
}) {
  const afterLines = !addOn.after
    ? []
    : typeof addOn.after === "string"
      ? [addOn.after]
      : addOn.after;

  return (
    <Reveal
      delay={delay}
      className="plan-card glass relative flex h-full flex-col rounded-2xl p-8"
    >
      {hideName ? null : (
        <p className="mb-1 text-sm font-medium text-sage">{addOn.name}</p>
      )}
      <AddOnPrice addOn={addOn} />
      <p className="mb-7 text-sm leading-relaxed text-cream-dim">{addOn.blurb}</p>
      <ul
        className={`check-list flex-grow space-y-3 text-sm leading-relaxed text-cream-muted${afterLines.length ? " mb-6" : ""}`}
      >
        {addOn.features.map((f) => (
          <li key={f}>{f}</li>
        ))}
      </ul>
      {afterLines.length ? (
        <div className="space-y-3">
          {afterLines.map((line) => (
            <p key={line} className="text-sm leading-relaxed text-sage/80">
              {line}
            </p>
          ))}
        </div>
      ) : null}
    </Reveal>
  );
}

export default function PlansPage() {
  return (
    <SiteShell>
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="blob top-[-10%] left-[-12%] h-[420px] w-[420px] bg-forest-800/35" />
          <div className="blob right-[-8%] top-[28%] h-[280px] w-[280px] bg-bark/15" />
        </div>

        <section className="relative mx-auto max-w-3xl px-5 pt-32 pb-12 sm:px-6 md:pt-40">
          <p className="eyebrow mb-5">Plans</p>
          <h1 className="font-display mb-6 text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            {plansPage.heading}
          </h1>
          <div className="mb-8 h-px w-16 bg-gradient-to-r from-sage/60 to-transparent" />
          <p className="max-w-xl text-lg leading-relaxed text-cream-dim">
            {plansPage.intro}
          </p>
        </section>

        <section className="relative mx-auto max-w-6xl px-5 pb-8 sm:px-6">
          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {plans.map((plan, i) => (
              <Reveal
                key={plan.name}
                delay={(i as 0 | 1 | 2)}
                className="plan-card glass relative flex flex-col rounded-2xl p-8"
              >
                <div id={plan.slug} className="scroll-mt-28">
                  <p className="mb-1 text-sm font-medium text-sage">
                    {plan.name}
                  </p>
                  <div className="mb-2 flex items-baseline gap-1">
                    <span className="font-display text-4xl font-semibold text-cream">
                      ${plan.price}
                    </span>
                    <span className="text-sm text-cream-dim">/mo</span>
                  </div>
                  <p className="mb-7 text-sm leading-relaxed text-cream-dim">
                    {plan.blurb}
                  </p>
                  <ul className="check-list flex-grow space-y-3 text-sm leading-relaxed text-cream-muted">
                    {plan.features.map((f) => (
                      <FeatureItem key={f} text={f} />
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mx-auto mt-10 max-w-2xl text-center">
              <p className="text-sm leading-relaxed text-sage/80">
                {plansPage.underCards[0]}
              </p>
              <p className="mt-3 font-medium text-cream">
                {plansPage.underCards[1]}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-sage/80">
                {plansPage.underCards[2]}
              </p>
            </div>
            <p className="mt-8 text-center">
              <Link href="/#contact" className="btn-primary">
                Request a Front Porch Report
                <IconArrowRight />
              </Link>
            </p>
          </Reveal>
        </section>

        <section
          id="add-ons"
          className="relative mx-auto max-w-6xl scroll-mt-28 px-5 pt-16 pb-28 sm:px-6"
        >
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display mb-5 text-3xl font-semibold tracking-tight text-cream sm:text-4xl">
              {plansPage.addOnsHeading}
            </h2>
            <p className="text-lg leading-relaxed text-cream-dim">
              {plansPage.addOnsIntro}
            </p>
          </Reveal>

          <div className="grid items-stretch gap-6 md:grid-cols-3">
            {addOns
              .filter((addOn) => !addOn.secondary)
              .map((addOn, i) => (
                <AddOnCard
                  key={addOn.name}
                  addOn={addOn}
                  delay={i as 0 | 1 | 2}
                />
              ))}
          </div>

          {addOns.some((addOn) => addOn.secondary) ? (
            <div className="mt-16">
              <Reveal className="mx-auto mb-8 max-w-2xl text-center">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">
                  {addOns.find((addOn) => addOn.secondary)?.name}
                </h3>
              </Reveal>
              <div className="grid items-stretch gap-6 md:grid-cols-3">
                {addOns
                  .filter((addOn) => addOn.secondary)
                  .map((addOn) => (
                    <div key={addOn.name} className="md:col-start-2">
                      <AddOnCard addOn={addOn} delay={0} hideName />
                    </div>
                  ))}
              </div>
            </div>
          ) : null}

          <Reveal>
            <p className="mx-auto mt-10 max-w-2xl text-center text-sm leading-relaxed text-sage/80">
              {plansPage.addOnsUnder}
            </p>
          </Reveal>
        </section>
      </main>
    </SiteShell>
  );
}
