import { useState } from "react";
import { motion } from "framer-motion";
import { useProgress } from "@/context/ProgressContext";
import { ACHIEVEMENTS } from "@/lib/achievements";
import QuestModal from "./QuestModal";

const floatingBlocks = [
  { size: 56, top: "12%", left: "8%", delay: 0, color: "bg-grass" },
  { size: 40, top: "70%", left: "14%", delay: 0.4, color: "bg-dirt" },
  { size: 48, top: "20%", left: "82%", delay: 0.2, color: "bg-stone" },
  { size: 34, top: "62%", left: "88%", delay: 0.7, color: "bg-grass" },
  { size: 30, top: "82%", left: "48%", delay: 0.9, color: "bg-dirt" },
];

export default function TitleScreen({ onStart }) {
  const { unlocked, total } = useProgress();
  const [showHowTo, setShowHowTo] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const hasProgress = unlocked.size > 0;

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden bg-sky-gradient px-6 text-center">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        {floatingBlocks.map((b, i) => (
          <motion.span
            key={i}
            className={`absolute rounded-pixel border-2 border-border ${b.color}`}
            style={{ width: b.size, height: b.size, top: b.top, left: b.left }}
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 5 + i, delay: b.delay, repeat: Infinity, ease: "easeInOut" }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex flex-col items-center gap-3"
      >
        <h1 className="font-display text-2xl text-ink drop-shadow-[3px_3px_0_rgba(0,0,0,0.6)] sm:text-4xl">
          CRAFTFOLIO
        </h1>
        <p className="font-display text-[10px] tracking-widest text-ink/80">
          Petualangan Sang Developer
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="relative flex flex-col gap-3"
      >
        <button
          onClick={onStart}
          className="mc-btn rounded-pixel bg-grass px-8 py-4 font-display text-xs text-ink hover:brightness-110"
        >
          {hasProgress ? "LANJUTKAN PETUALANGAN" : "MULAI PETUALANGAN"}
        </button>
        <button
          onClick={() => setShowHowTo(true)}
          className="mc-btn rounded-pixel bg-surface px-8 py-3 font-display text-[10px] text-ink hover:brightness-110"
        >
          CARA BERMAIN
        </button>
        <button
          onClick={() => setShowAbout(true)}
          className="mc-btn rounded-pixel bg-surface px-8 py-3 font-display text-[10px] text-ink hover:brightness-110"
        >
          TENTANG
        </button>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="relative font-display text-[9px] text-ink/80"
      >
        🪙 {unlocked.size}/{total} pencapaian terkumpul
      </motion.p>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        onClick={onStart}
        className="relative text-lg text-ink/70 underline underline-offset-4 hover:text-ink"
      >
        Lewati intro →
      </motion.button>

      <QuestModal open={showHowTo} onClose={() => setShowHowTo(false)} title="Cara Bermain">
        <p className="text-xl text-muted">
          Jelajahi desa ini dari atas ke bawah. Setiap zona dan interaksi yang
          kamu temukan akan membuka pencapaian:
        </p>
        <ul className="mt-3 flex flex-col gap-2">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.id} className="panel pixel-border flex items-center gap-3 rounded-pixel p-3">
              <span className="text-xl leading-none">{a.icon}</span>
              <div>
                <p className="font-display text-[9px] text-ink">{a.title}</p>
                <p className="mt-1 text-lg text-muted">{a.hint}</p>
              </div>
            </li>
          ))}
        </ul>
      </QuestModal>

      <QuestModal open={showAbout} onClose={() => setShowAbout(false)} title="Tentang">
        <p className="text-xl text-muted">
          Craftfolio adalah portofolio interaktif bertema voxel — dibangun
          dengan React, Tailwind, Framer Motion, dan Three.js. Pulau di Hero
          bisa diputar dan diledakkan, villager di pojok layar siap menyambut,
          dan setiap section menyimpan pencapaian yang bisa kamu kumpulkan
          selagi menjelajah karya-karya di dalamnya.
        </p>
      </QuestModal>
    </div>
  );
}
