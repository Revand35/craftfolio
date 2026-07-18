import { useEffect, useRef } from "react";
import { useProgress } from "@/context/ProgressContext";

// Invisible sentinel dropped near the top of a section — unlocks its
// achievement the first time the section scrolls into view, then stops
// observing (each zone only needs to fire once).
export default function AchievementZone({ id }) {
  const ref = useRef(null);
  const { unlock } = useProgress();

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          unlock(id);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, unlock]);

  return <div ref={ref} className="h-px w-full" aria-hidden="true" />;
}
