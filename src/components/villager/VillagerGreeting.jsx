import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import VillagerPortrait from "./VillagerPortrait";
import { playVillagerHmm } from "@/lib/sound";
import { useProgress } from "@/context/ProgressContext";

const SESSION_KEY = "craftfolio_villager_greeted";

const options = [
  { label: "Melihat karya-karya", target: "#portfolio" },
  { label: "Menambang & bermain", target: "#home" },
  { label: "Menghubungi pemilik desa", target: "#contact" },
];

export default function VillagerGreeting() {
  const [visible, setVisible] = useState(false);
  const [response, setResponse] = useState(null);
  const { unlock } = useProgress();

  useEffect(() => {
    if (sessionStorage.getItem(SESSION_KEY)) return;

    const timer = setTimeout(() => {
      setVisible(true);
      sessionStorage.setItem(SESSION_KEY, "1");
      playVillagerHmm();
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  function handleChoose(option) {
    playVillagerHmm();
    unlock("villager-friend");
    setResponse(option.label);
    setTimeout(() => {
      document.querySelector(option.target)?.scrollIntoView({ behavior: "smooth" });
      setVisible(false);
    }, 500);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.9 }}
          transition={{ type: "spring", stiffness: 260, damping: 22 }}
          className="fixed bottom-4 left-4 z-[150] flex max-w-sm items-end gap-3 sm:bottom-8 sm:left-8"
        >
          <div className="panel pixel-border h-16 w-16 shrink-0 overflow-hidden rounded-pixel sm:h-20 sm:w-20">
            <VillagerPortrait className="h-full w-full" />
          </div>

          <div className="panel pixel-border relative rounded-pixel p-4">
            <button
              onClick={() => setVisible(false)}
              aria-label="Tutup"
              className="absolute right-2 top-2 font-display text-[10px] text-muted hover:text-ink"
            >
              ×
            </button>

            <p className="pr-4 text-xl leading-snug text-ink">
              {response
                ? `Hmm! ${response}, ya? Baiklah!`
                : "Hmm... selamat datang! Apa keperluanmu berkunjung ke desa ini?"}
            </p>

            {!response && (
              <div className="mt-3 flex flex-col gap-2">
                {options.map((option) => (
                  <button
                    key={option.target}
                    onClick={() => handleChoose(option)}
                    className="mc-btn rounded-pixel bg-surface px-3 py-2 text-left font-display text-[9px] text-ink hover:brightness-110"
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
