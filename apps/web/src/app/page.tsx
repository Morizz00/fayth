import type { ComponentType } from "react";
import Link from "next/link";
import { SplitText } from "@/components/bits/SplitText";
import { SpotlightCard } from "@/components/bits/SpotlightCard";
import { NextPrayerHero } from "@/components/home/NextPrayerHero";
import { ContinueReading } from "@/components/quran/ContinueReading";
import { VerseBlock } from "@/components/quran/VerseBlock";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  IconBeads,
  IconBookmark,
  IconCalendar,
  IconCompass,
  IconMap,
  IconMoon,
  IconSearch,
} from "@/components/ui/Icon";
import { Page } from "@/components/ui/Page";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { dailyAyah } from "@/lib/api";
import { greeting, gregorianDateLabel, hijriDateLabel } from "@/lib/dates";

export default async function HomePage() {
  const { surah, ayah } = await dailyAyah();

  return (
    <Page>
      <header>
        <p className="text-xs uppercase tracking-[0.28em] text-gold">{greeting()}</p>
        <SplitText
          as="h1"
          text="HUDA"
          className="mt-2 font-display text-5xl font-semibold tracking-tight md:text-6xl"
        />
        <p dir="rtl" lang="ar" className="text-gold-gradient mt-1 font-amiri text-4xl">
          هُدًى
        </p>
        <div className="ornament-line my-4" />
        <p className="text-sm text-muted">{hijriDateLabel()}</p>
        <p className="text-xs text-muted">{gregorianDateLabel()}</p>
      </header>

      <NextPrayerHero />

      <section className="flex flex-col gap-3">
        <SectionHeader title="Today’s Quran" subtitle="A quiet place to continue" />
        <ContinueReading />
        {surah && (
          <VerseBlock ayah={ayah} surahId={surah.id} href={`/quran/${surah.id}/${ayah.ayah_number}`} />
        )}
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Duas & Adhkar" />
        <Card>
          <p className="text-sm leading-relaxed text-muted">
            Canonical duas and adhkar will appear once sourced collections are published. Nothing
            generated, nothing unsourced.
          </p>
          <div className="mt-4 flex gap-2">
            <Button href="/duas" variant="secondary">
              Duas
            </Button>
            <Button href="/adhkar" variant="ghost">
              Adhkar
            </Button>
          </div>
        </Card>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Quick actions" />
        <div className="grid grid-cols-2 gap-3">
          <Quick href="/qibla" title="Qibla" body="Direction of the Kaaba" icon={IconCompass} />
          <Quick href="/dhikr" title="Dhikr" body="A quiet counter" icon={IconBeads} />
          <Quick href="/calendar" title="Calendar" body="Hijri dates" icon={IconCalendar} />
          <Quick href="/search" title="Search" body="Look up an ayah" icon={IconSearch} />
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <SectionHeader title="Worship & journeys" subtitle="Tools for the seasons of the year" />
        <div className="grid grid-cols-2 gap-3">
          <Quick href="/ramadan" title="Ramadan" body="Fasts, khatm, suhoor & iftar" icon={IconMoon} />
          <Quick href="/mosques" title="Mosques" body="Find one nearby" icon={IconMap} />
          <Quick href="/hajj" title="Hajj" body="The days and rites" icon={IconCalendar} />
          <Quick href="/bookmarks" title="Bookmarks" body="Verses you saved" icon={IconBookmark} />
        </div>
      </section>
    </Page>
  );
}

function Quick({
  href,
  title,
  body,
  icon: Icon,
}: {
  href: string;
  title: string;
  body: string;
  icon: ComponentType<{ size?: number }>;
}) {
  return (
    <Link href={href} className="focus-ring block rounded-[1.25rem]">
      <SpotlightCard className="h-full">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 text-gold">
          <Icon size={18} />
        </span>
        <p className="mt-3 font-display text-xl">{title}</p>
        <p className="mt-0.5 text-sm text-muted">{body}</p>
      </SpotlightCard>
    </Link>
  );
}
