import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteBody } from "@/components/NoteBody";
import { SiteShell } from "@/components/SiteShell";
import { absoluteUrl, fieldNotes, homeUrl, shareImage, site } from "@/lib/site";
import {
  formatNoteDate,
  getNote,
  getNotes,
  getRelatedNotes,
  noteLastmod,
  notePageDescription,
  notePageTitle,
  noteShareImage,
} from "@/lib/notes";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return getNotes().map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({
  params,
}: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) return { title: "Note" };

  const url = `${site.url}${fieldNotes.path}/${note.slug}`;
  const imagePath = noteShareImage(note);
  const imageUrl = absoluteUrl(imagePath);
  const modified = noteLastmod(note);
  const pageTitle = notePageTitle(note);
  const pageDescription = notePageDescription(note);

  return {
    title: note.metaTitle ? { absolute: pageTitle } : note.title,
    description: pageDescription,
    alternates: {
      canonical: `${fieldNotes.path}/${note.slug}`,
      types: {
        "application/rss+xml": `${fieldNotes.path}/rss.xml`,
      },
    },
    openGraph: {
      title: note.metaTitle ? pageTitle : `${note.title} • Evergreen Reach`,
      description: pageDescription,
      url,
      type: "article",
      publishedTime: note.date,
      modifiedTime: modified,
      images: [
        {
          url: imageUrl,
          width: shareImage.width,
          height: shareImage.height,
          alt: note.image ? note.title : shareImage.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: note.metaTitle ? pageTitle : `${note.title} • Evergreen Reach`,
      description: pageDescription,
      images: [imageUrl],
    },
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNote(slug);
  if (!note) notFound();

  const related = getRelatedNotes(note.slug, 3);
  const noteUrl = `${site.url}${fieldNotes.path}/${note.slug}`;
  const imageUrl = absoluteUrl(noteShareImage(note));
  const modified = noteLastmod(note);
  const notesUrl = `${site.url}${fieldNotes.path}`;
  const facebookShare = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(noteUrl)}`;

  const articleLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: note.title,
    description: note.summary,
    datePublished: note.date,
    dateModified: modified,
    image: imageUrl,
    articleSection: note.topic,
    author: {
      "@type": "Organization",
      name: site.name,
      url: homeUrl,
    },
    publisher: {
      "@type": "Organization",
      name: site.name,
      url: homeUrl,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/assets/logo-main.jpg"),
      },
    },
    mainEntityOfPage: noteUrl,
    isPartOf: {
      "@type": "CollectionPage",
      name: "Field Notes",
      url: notesUrl,
    },
  };

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: homeUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Field Notes",
        item: notesUrl,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: note.title,
        item: noteUrl,
      },
    ],
  };

  return (
    <SiteShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <main className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="blob top-[-12%] left-[-14%] h-[380px] w-[380px] bg-forest-800/30" />
        </div>

        <article className="relative mx-auto max-w-2xl px-5 pt-32 pb-16 sm:px-6 md:pt-40">
          <p className="mb-8">
            <Link
              href={fieldNotes.path}
              className="text-sm text-sage transition-colors hover:text-cream"
            >
              ← Field Notes
            </Link>
          </p>

          <p className="eyebrow mb-5">{note.topic}</p>
          <h1 className="font-display mb-5 text-[2.15rem] font-semibold leading-[1.15] tracking-tight text-cream sm:text-5xl">
            {note.title}
          </h1>
          <div className="mb-10">
            <time dateTime={note.date} className="block text-sm text-sage/80">
              {formatNoteDate(note.date)}
            </time>
            {note.updated && note.updated !== note.date ? (
              <p className="mt-1 text-sm text-sage/80">
                Updated {formatNoteDate(note.updated)}
              </p>
            ) : null}
          </div>
          <div className="mb-10 h-px w-16 bg-gradient-to-r from-sage/60 to-transparent" />

          <NoteBody content={note.content} />

          <p className="mt-10">
            <a
              href={facebookShare}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-sage transition-colors hover:text-cream"
            >
              Share on Facebook
            </a>
          </p>
        </article>

        <section className="relative mx-auto max-w-2xl px-5 pb-28 sm:px-6">
          {related.length > 0 ? (
            <div className="mb-12">
              <div className="soft-divider mb-8" />
              <p className="eyebrow mb-5">Related notes</p>
              <ul className="space-y-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`${fieldNotes.path}/${item.slug}`}
                      className="text-[1.0625rem] text-cream transition-colors hover:text-sage-light"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="soft-divider mb-10" />
          <p className="mb-5 text-lg leading-relaxed text-cream-dim">
            If this is the kind of work you&apos;ve been putting off, we can
            take it from here.
          </p>
          <Link href="/#contact" className="btn-primary">
            Request a Front Porch Report
          </Link>
        </section>
      </main>
    </SiteShell>
  );
}
