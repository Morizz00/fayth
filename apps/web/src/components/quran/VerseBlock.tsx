import Link from "next/link";
import type { ReactNode } from "react";
import { optionalText, type Ayah } from "@/lib/api";

export function VerseBlock({
  ayah,
  surahId,
  href,
  actions,
}: {
  ayah: Ayah;
  surahId: number;
  href?: string;
  actions?: ReactNode;
}) {
  const transliteration = optionalText(ayah.text_transliteration);
  const body = (
    <>
      <p
        dir="rtl"
        lang="ar"
        className="font-amiri text-right text-[1.85rem] leading-[2.55] text-foreground md:text-[2.05rem] md:leading-[2.7]"
      >
        {ayah.text_arabic}
      </p>
      {transliteration && (
        <p className="mt-4 text-sm italic leading-relaxed text-muted">{transliteration}</p>
      )}
    </>
  );

  return (
    <div className="surface p-5 transition-[border-color,transform] duration-300 hover:border-gold/55">
      <div className="mb-4 flex items-center justify-between text-xs text-muted">
        <span className="tabular-nums tracking-wide">
          {surahId}:{ayah.ayah_number}
        </span>
        <span className="flex items-center gap-2">
          {actions}
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-gold/40 font-display text-base text-gold">
            {ayah.ayah_number}
          </span>
        </span>
      </div>
      {href ? (
        <Link href={href} className="focus-ring block rounded-lg">
          {body}
        </Link>
      ) : (
        body
      )}
    </div>
  );
}
