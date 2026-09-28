import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { HijriCountdown } from "@/components/worship/HijriCountdown";
import { RitesChecklist, type Rite } from "@/components/worship/RitesChecklist";

const STEPS: readonly Rite[] = [
  {
    when: "8 Dhul Hijjah",
    title: "Ihram, then Mina",
    body: "Enter ihram for Hajj and spend the day and night in Mina.",
  },
  {
    when: "9 Dhul Hijjah",
    title: "The day of Arafah",
    body: "Stand at Arafah from midday until sunset. This is the heart of Hajj.",
  },
  {
    when: "9 Dhul Hijjah · night",
    title: "Muzdalifah",
    body: "After sunset, travel to Muzdalifah, pray, and rest for the night.",
  },
  {
    when: "10 Dhul Hijjah",
    title: "Eid al-Adha rites",
    body: "Stone Jamrat al-Aqaba, offer the sacrifice, shave or trim, then perform Tawaf al-Ifadah and Sai as applies to your Hajj.",
  },
  {
    when: "11–13 Dhul Hijjah",
    title: "Days of Tashreeq",
    body: "Stay in Mina and stone the three jamarat each day.",
  },
  {
    when: "Before leaving",
    title: "Farewell tawaf",
    body: "Perform the tawaf of farewell before departing Makkah.",
  },
];

export default function HajjPage() {
  return (
    <Page>
      <PageHero
        kicker="Hajj"
        title="Hajj"
        body="The days and rites in order, with a private checklist to keep your place."
      />

      <HijriCountdown month={12} day={8} label="Hajj begins" />

      <Notice title="An outline, not a ruling">
        Details differ by school and by the type of Hajj you are performing. Follow your group’s
        scholar and guide for how each rite is done.
      </Notice>

      <section className="flex flex-col gap-3">
        <SectionHeader title="The rites" subtitle="Tap a step to mark it complete" />
        <RitesChecklist storageKey="huda.hajj.rites" steps={STEPS} />
      </section>
    </Page>
  );
}
