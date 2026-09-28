import { Card } from "@/components/ui/Card";
import { Notice } from "@/components/ui/Notice";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";

// The fields every dua record carries (PLAN.md #16). Bars stand in for content that is not published yet.
const FIELDS = [
  ["Arabic", "w-full"],
  ["Transliteration", "w-4/5"],
  ["Translation", "w-11/12"],
  ["Source", "w-1/2"],
  ["Category", "w-1/3"],
  ["Audio", "w-2/3"],
] as const;

export default function DuasPage() {
  return (
    <Page>
      <PageHero
        kicker="Duas"
        title="Duas"
        body="Supplications with their provenance attached — never one without the other."
      />

      <Notice title="Sourced content is not published yet">
        A dua only appears here after its text, translation, and reference have been imported and
        reviewed. HUDA does not write or paraphrase supplications.
      </Notice>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Anatomy of a dua" subtitle="What every entry will contain" />
        <Card>
          <div className="flex flex-col gap-4">
            {FIELDS.map(([label, width]) => (
              <div key={label}>
                <p className="text-xs uppercase tracking-[0.18em] text-gold">{label}</p>
                <div className={`skeleton mt-2 h-4 ${width}`} />
              </div>
            ))}
          </div>
        </Card>
      </section>
    </Page>
  );
}
