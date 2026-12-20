import { useAudioPlayer, useAudioPlayerStatus } from 'expo-audio';
import { useEffect, useRef, useState } from 'react';

import { Ayah } from './quranRepository';
import { ayahAudioUrl } from './audioRepository';

/**
 * One shared audio session for a surah screen — single-ayah play and
 * continuous surah playback both go through this so there's never two
 * players fighting. Built on expo-audio (not the deprecated expo-av —
 * its AudioPlayer/useAudioPlayerStatus API is a real breaking change from
 * the old Audio.Sound API).
 */
export function useAyahPlayer(ayahs: Ayah[]) {
  const player = useAudioPlayer(null);
  const status = useAudioPlayerStatus(player);
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [continuous, setContinuous] = useState(false);
  const [error, setError] = useState(false);
  const indexRef = useRef<number | null>(null);
  indexRef.current = playingIndex;

  const playIndex = (index: number, { chain = false }: { chain?: boolean } = {}) => {
    const ayah = ayahs[index];
    if (!ayah) return;
    setError(false);
    setContinuous(chain);
    setPlayingIndex(index);
    try {
      player.replace(ayahAudioUrl(ayah.surahNumber, ayah.ayahNumber));
      player.play();
    } catch {
      setError(true);
    }
  };

  const playSingle = (index: number) => playIndex(index, { chain: false });
  const playFrom = (index: number) => playIndex(index, { chain: true });

  const stop = () => {
    player.pause();
    setPlayingIndex(null);
    setContinuous(false);
  };

  useEffect(() => {
    if (!status.didJustFinish) return;
    const current = indexRef.current;
    if (current === null) return;
    if (continuous && current + 1 < ayahs.length) {
      playIndex(current + 1, { chain: true });
    } else {
      setPlayingIndex(null);
      setContinuous(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status.didJustFinish]);

  useEffect(() => {
    if (status.isLoaded === false && playingIndex !== null && !status.isBuffering) {
      // Source failed to resolve (e.g. offline) — surface it rather than
      // silently doing nothing.
      const t = setTimeout(() => {
        if (!status.playing && !status.isBuffering) setError(true);
      }, 4000);
      return () => clearTimeout(t);
    }
  }, [status.isLoaded, status.isBuffering, status.playing, playingIndex]);

  return {
    playingIndex,
    isPlaying: status.playing,
    error,
    playSingle,
    playFrom,
    stop,
  };
}
