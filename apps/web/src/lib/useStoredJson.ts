"use client";

import { useCallback, useEffect, useState } from "react";

/** localStorage-backed state. `ready` flips true once the stored value has been read (avoids SSR mismatch). */
export function useStoredJson<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Corrupt or blocked storage: fall back to the initial value.
    }
    setReady(true);
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
        } catch {
          // Storage unavailable (private mode / quota): keep working in memory.
        }
        return resolved;
      });
    },
    [key],
  );

  return [value, update, ready] as const;
}
