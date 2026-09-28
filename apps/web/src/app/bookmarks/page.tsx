"use client";

import Link from "next/link";
import { BookmarkButton } from "@/components/quran/BookmarkButton";
import { VerseBlock } from "@/components/quran/VerseBlock";
import { EmptyState } from "@/components/ui/EmptyState";
import { Page } from "@/components/ui/Page";
import { PageHero } from "@/components/ui/PageHero";
import { useBookmarks } from "@/lib/bookmarks";
import { localAyahDetail } from "@/lib/quran-local";

export default function BookmarksPage() {
  const { ids, ready } = useBookmarks();
  const ayahs = ids.map((id) => localAyahDetail(id)).filter((a): a is NonNullable<typeof a> => a !== null);

  return (
    <Page width="wide">
      <PageHero
        kicker="Bookmarks"
        title="Saved verses"
        body="Kept on this device only. Sign in later to sync them — it stays optional."
      />

      {ready && ayahs.length === 0 && (
        <EmptyState
          title="Nothing saved yet"
          body="Tap the bookmark on any ayah and it will appear here."
          actionLabel="Open the Quran"
          actionHref="/quran"
        />
      )}

      {ayahs.map((ayah) => (
        <div key={ayah.id} className="flex flex-col gap-2">
          <VerseBlock
            ayah={ayah}
            surahId={ayah.surah_id}
            actions={<BookmarkButton ayahId={ayah.id} />}
          />
          <Link
            href={`/quran/${ayah.surah_id}/${ayah.ayah_number}`}
            className="focus-ring self-end text-xs uppercase tracking-[0.18em] text-gold hover:underline"
          >
            Open verse
          </Link>
        </div>
      ))}
    </Page>
  );
}
