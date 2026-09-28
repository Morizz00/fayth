"use client";

import { useRef } from "react";
import { IconBookmark } from "@/components/ui/Icon";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useBookmarks } from "@/lib/bookmarks";

export function BookmarkButton({ ayahId }: { ayahId: number }) {
  const { has, toggle } = useBookmarks();
  const ref = useRef<HTMLButtonElement>(null);
  const saved = has(ayahId);

  function onClick() {
    toggle(ayahId);
    if (ref.current && !prefersReducedMotion()) {
      gsap.fromTo(
        ref.current,
        { scale: 0.7, rotate: -12 },
        { scale: 1, rotate: 0, duration: 0.55, ease: "elastic.out(1, 0.5)" },
      );
    }
  }

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={saved ? "Remove bookmark" : "Bookmark this ayah"}
      className={`focus-ring flex h-8 w-8 items-center justify-center rounded-full transition-colors ${
        saved ? "bg-gold/20 text-gold" : "text-muted hover:bg-soft hover:text-foreground"
      }`}
    >
      <IconBookmark size={16} fill={saved ? "currentColor" : "none"} />
    </button>
  );
}
