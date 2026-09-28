import { CollectionGrid, type CollectionItem } from "@/components/ui/CollectionGrid";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";

const SHELVES: CollectionItem[] = [
  { title: "Quran", body: "The text itself", href: "/quran" },
  { title: "Tafsir", body: "Commentary, attributed" },
  { title: "Hadith", body: "Graded collections", href: "/hadith" },
  { title: "Seerah", body: "The life of the Prophet" },
  { title: "Fiqh", body: "Jurisprudence, by school" },
  { title: "Aqeedah", body: "Creed" },
  { title: "History", body: "Sources and chronicles" },
  { title: "Duas", body: "Supplications", href: "/duas" },
  { title: "Adhkar", body: "Daily remembrance", href: "/adhkar" },
];

const METADATA = [
  "Title",
  "Author",
  "Source",
  "Edition",
  "Language",
  "Publication",
  "License",
  "Version",
] as const;

export default function LibraryPage() {
  return (
    <Page>
      <PageHero
        kicker="Library"
        title="Library"
        body="Versioned, attributed texts — each with a clear edition and licence."
      />

      <section className="flex flex-col gap-3">
        <SectionHeader title="Shelves" subtitle="Nine kinds of text" />
        <CollectionGrid items={SHELVES} />
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Required for every document" />
        <div className="flex flex-wrap gap-2">
          {METADATA.map((m) => (
            <span key={m} className="chip">
              {m}
            </span>
          ))}
        </div>
      </section>

      <Notice title="Versioned by design">
        A text can be corrected without silently changing what you read yesterday — every revision
        keeps its version and history.
      </Notice>
    </Page>
  );
}
