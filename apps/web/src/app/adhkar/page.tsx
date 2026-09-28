import { CollectionGrid, type CollectionItem } from "@/components/ui/CollectionGrid";
import { Card } from "@/components/ui/Card";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";

const TAG = "Awaiting sources";

const SETS: CollectionItem[] = [
  { title: "Morning", body: "The start of the day", tag: TAG },
  { title: "Evening", body: "The close of the day", tag: TAG },
  { title: "Sleep", body: "Before rest", tag: TAG },
  { title: "Waking", body: "On rising", tag: TAG },
  { title: "After prayer", body: "Following each prayer", tag: TAG },
  { title: "Travel", body: "On a journey", tag: TAG },
  { title: "Food", body: "Around meals", tag: TAG },
  { title: "Home", body: "Entering and leaving", tag: TAG },
  { title: "Protection", body: "Seeking refuge", tag: TAG },
  { title: "Ramadan", body: "Through the month", tag: TAG },
  { title: "Hajj", body: "Along the pilgrimage", tag: TAG },
  { title: "Umrah", body: "Along the lesser pilgrimage", tag: TAG },
];

const PRINCIPLES = [
  ["Ordered sessions", "Step through a set one item at a time, in its transmitted order."],
  ["Repeat counts", "Each item carries its own count, tracked with a tap and a soft haptic."],
  ["Sourced, always", "Every item shows its reference before it can be published."],
  ["Offline", "Sets are bundled with the app, so they work with no connection."],
] as const;

export default function AdhkarPage() {
  return (
    <Page>
      <PageHero
        kicker="Adhkar"
        title="Adhkar"
        body="Twelve collections for the rhythm of the day, the road, and the seasons."
      />

      <Notice title="Sourced content is not published yet">
        Nothing here is generated. Each set opens only after its texts are imported, reviewed, and
        attributed.
      </Notice>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Collections" subtitle="Twelve sets, one at a time" />
        <CollectionGrid items={SETS} />
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="How sessions will work" />
        <Card padded={false}>
          <ul className="divide-y divide-stroke">
            {PRINCIPLES.map(([title, body]) => (
              <li key={title} className="px-4 py-3.5">
                <p className="font-medium">{title}</p>
                <p className="mt-0.5 text-sm text-muted">{body}</p>
              </li>
            ))}
          </ul>
        </Card>
      </section>
    </Page>
  );
}
