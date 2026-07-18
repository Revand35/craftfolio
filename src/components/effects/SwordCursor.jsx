import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SWORD_CURSOR_URL } from "@/lib/cursor";
import { playSwordSwing } from "@/lib/sound";

let idCounter = 0;

function SlashMark({ x, y, rotation }) {
  return (
    <motion.div
      className="pointer-events-none fixed z-[200]"
      style={{ left: x, top: y, translateX: "-50%", translateY: "-50%", rotate: rotation }}
      initial={{ scaleX: 0.2, opacity: 1 }}
      animate={{ scaleX: 1.4, opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
    >
      <div className="h-1 w-20 rounded-full bg-gradient-to-r from-transparent via-white to-transparent shadow-[0_0_10px_3px_rgba(191,233,255,0.85)]" />
    </motion.div>
  );
}

export default function SwordCursor() {
  const [slashes, setSlashes] = useState([]);
  const timeouts = useRef(new Set());

  const handlePointerDown = useCallback((e) => {
    if (e.button !== undefined && e.button !== 0) return;
    playSwordSwing();

    const id = ++idCounter;
    const rotation = 45 + (Math.random() * 30 - 15);
    setSlashes((prev) => [...prev, { id, x: e.clientX, y: e.clientY, rotation }]);

    const t = setTimeout(() => {
      setSlashes((prev) => prev.filter((s) => s.id !== id));
      timeouts.current.delete(t);
    }, 320);
    timeouts.current.add(t);
  }, []);

  useEffect(() => {
    document.body.style.cursor = SWORD_CURSOR_URL;
    window.addEventListener("pointerdown", handlePointerDown);

    const activeTimeouts = timeouts.current;
    return () => {
      document.body.style.cursor = "";
      window.removeEventListener("pointerdown", handlePointerDown);
      activeTimeouts.forEach((t) => clearTimeout(t));
    };
  }, [handlePointerDown]);

  return (
    <AnimatePresence>
      {slashes.map((s) => (
        <SlashMark key={s.id} {...s} />
      ))}
    </AnimatePresence>
  );
}
