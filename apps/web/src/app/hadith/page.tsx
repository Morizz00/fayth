import { CollectionGrid, type CollectionItem } from "@/components/ui/CollectionGrid";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";

const TAG = "Not yet imported";

const COLLECTIONS: CollectionItem[] = [
  { title: "Sahih al-Bukhari", body: "Compiled by Imam al-Bukhari", tag: TAG },
  { title: "Sahih Muslim", body: "Compiled by Imam Muslim", tag: TAG },
  { title: "Sunan Abi Dawud", body: "Compiled by Abu Dawud", tag: TAG },
  { title: "Jami at-Tirmidhi", body: "Compiled by at-Tirmidhi", tag: TAG },
  { title: "Sunan an-Nasai", body: "Compiled by an-Nasai", tag: TAG },
  { title: "Sunan Ibn Majah", body: "Compiled by Ibn Majah", tag: TAG },
];

const CARD_FIELDS = ["Collection", "Book", "Chapter", "Narrator", "Grade", "Source"] as const;

export default function HadithPage() {
  return (
    <Page>
      <PageHero
        kicker="Hadith"
        title="Hadith"
        body="Collections with the grade and source visible on every single card."
      />

      <Notice title="Sourced content is not published yet">
        Collections open once their texts are imported with numbering, grading, and attribution.
        Nothing is summarised or reworded.
      </Notice>

      <section className="flex flex-col gap-3">
        <SectionHeader title="The six books" subtitle="First collections to import" />
        <CollectionGrid items={COLLECTIONS} />
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="On every card" />
        <div className="flex flex-wrap gap-2">
          {CARD_FIELDS.map((f) => (
            <span key={f} className="chip">
              {f}
            </span>
          ))}
        </div>
      </section>
    </Page>
  );
}
