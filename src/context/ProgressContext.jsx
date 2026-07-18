import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { setAudioEnabled, playPop } from "@/lib/sound";
import { ACHIEVEMENTS } from "@/lib/achievements";

const STORAGE_KEY = "craftfolio_progress_v1";
const SOUND_KEY = "craftfolio_sound_enabled_v1";

const ProgressContext = createContext(null);

function loadUnlocked() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function loadSoundEnabled() {
  try {
    const raw = localStorage.getItem(SOUND_KEY);
    return raw === null ? true : raw === "1";
  } catch {
    return true;
  }
}

export function ProgressProvider({ children }) {
  const [unlocked, setUnlocked] = useState(loadUnlocked);
  const [soundEnabled, setSoundEnabledState] = useState(loadSoundEnabled);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setAudioEnabled(soundEnabled);
    try {
      localStorage.setItem(SOUND_KEY, soundEnabled ? "1" : "0");
    } catch {
      // localStorage unavailable (private mode, etc.) — preference just won't persist.
    }
  }, [soundEnabled]);

  const unlock = useCallback((id) => {
    setUnlocked((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set(prev);
      next.add(id);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      } catch {
        // ignore persistence failures
      }
      const achievement = ACHIEVEMENTS.find((a) => a.id === id);
      if (achievement) {
        playPop();
        setToast(achievement);
      }
      return next;
    });
  }, []);

  const toggleSound = useCallback(() => {
    setSoundEnabledState((v) => !v);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo(
    () => ({
      unlocked,
      unlock,
      soundEnabled,
      toggleSound,
      toast,
      dismissToast,
      total: ACHIEVEMENTS.length,
    }),
    [unlocked, soundEnabled, toggleSound, toast, dismissToast]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within a ProgressProvider");
  return ctx;
}
