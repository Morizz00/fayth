import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { RitesChecklist, type Rite } from "@/components/worship/RitesChecklist";

const STEPS: readonly Rite[] = [
  {
    when: "At the miqat",
    title: "Ihram",
    body: "Make the intention and enter the state of ihram, then recite the talbiyah.",
  },
  {
    when: "At the Kaaba",
    title: "Tawaf",
    body: "Seven circuits around the Kaaba, beginning at the Black Stone.",
  },
  {
    title: "Two rakah",
    body: "Pray two rakah after tawaf, behind Maqam Ibrahim where possible.",
  },
  {
    when: "Safa & Marwa",
    title: "Sai",
    body: "Seven laps between Safa and Marwa, beginning at Safa.",
  },
  {
    title: "Halq or taqsir",
    body: "Shave or trim the hair to complete the umrah and leave ihram.",
  },
];

export default function UmrahPage() {
  return (
    <Page>
      <PageHero
        kicker="Umrah"
        title="Umrah"
        body="A quieter companion for the journey — five rites, in order."
      />

      <Notice title="An outline, not a ruling">
        Follow your group’s scholar and guide for how each rite is performed. HUDA keeps only your
        progress, and only on this device.
      </Notice>

      <section className="flex flex-col gap-3">
        <SectionHeader title="The rites" subtitle="Tap a step to mark it complete" />
        <RitesChecklist storageKey="huda.umrah.rites" steps={STEPS} />
      </section>
    </Page>
  );
}
