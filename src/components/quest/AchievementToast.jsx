import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useProgress } from "@/context/ProgressContext";

export default function AchievementToast() {
  const { toast, dismissToast } = useProgress();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(dismissToast, 3500);
    return () => clearTimeout(timer);
  }, [toast, dismissToast]);

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[180] sm:right-8 sm:top-24">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ x: 280, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: 280, opacity: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="panel pixel-border flex items-center gap-3 rounded-pixel px-4 py-3"
          >
            <span className="text-2xl leading-none">{toast.icon}</span>
            <div>
              <p className="font-display text-[8px] uppercase tracking-widest text-sun">
                Pencapaian Diraih!
              </p>
              <p className="font-display text-[10px] text-ink">{toast.title}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
