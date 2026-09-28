import Link from "next/link";
import { SpotlightCard } from "@/components/bits/SpotlightCard";
import { IconArrowRight } from "@/components/ui/Icon";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";

const PATHS = [
  {
    title: "Begin with the Quran",
    body: "Read, find, and keep your place.",
    steps: [
      { label: "Open a surah", href: "/quran" },
      { label: "Search a verse", href: "/search" },
      { label: "Bookmark what matters", href: "/bookmarks" },
    ],
  },
  {
    title: "Keep the day’s rhythm",
    body: "Times, direction, and the calendar.",
    steps: [
      { label: "See today’s prayer times", href: "/prayer" },
      { label: "Find the Qibla", href: "/qibla" },
      { label: "Check the Hijri calendar", href: "/calendar" },
    ],
  },
  {
    title: "Build a quiet habit",
    body: "Small, private, and consistent.",
    steps: [
      { label: "Start a dhikr counter", href: "/dhikr" },
      { label: "Browse the adhkar sets", href: "/adhkar" },
      { label: "Prepare for Ramadan", href: "/ramadan" },
    ],
  },
] as const;

export default function LearnPage() {
  return (
    <Page>
      <PageHero
        kicker="Learn"
        title="Paths"
        body="Structured routes through the app — no feed, no streaks, no pressure."
      />

      {PATHS.map((path, i) => (
        <SpotlightCard key={path.title}>
          <span className="chip">Path {i + 1}</span>
          <p className="mt-3 font-display text-2xl leading-tight">{path.title}</p>
          <p className="mt-1 text-sm text-muted">{path.body}</p>
          <ol className="mt-4 flex flex-col divide-y divide-stroke rounded-xl border border-stroke">
            {path.steps.map((step, s) => (
              <li key={step.href}>
                <Link
                  href={step.href}
                  className="focus-ring flex items-center gap-3 px-3 py-3 text-sm transition-colors hover:bg-soft"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 font-display text-sm text-gold">
                    {s + 1}
                  </span>
                  <span className="flex-1">{step.label}</span>
                  <IconArrowRight size={15} className="text-gold/70" />
                </Link>
              </li>
            ))}
          </ol>
        </SpotlightCard>
      ))}
    </Page>
  );
}
