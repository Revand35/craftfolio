import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import AchievementPanel from "@/components/quest/AchievementPanel";
import { useProgress } from "@/context/ProgressContext";

const links = [
  { label: "Beranda", href: "#home" },
  { label: "Karya", href: "#portfolio" },
  { label: "Tentang", href: "#about" },
  { label: "Kontak", href: "#contact" },
];

function GrassIcon() {
  return (
    <span className="relative block h-6 w-6 shrink-0 overflow-hidden rounded-pixel border-2 border-border">
      <span className="absolute inset-x-0 top-0 h-2/5 bg-grass" />
      <span className="absolute inset-x-0 bottom-0 h-3/5 bg-dirt" />
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const { unlocked, total, soundEnabled, toggleSound } = useProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        <Container>
          <nav
            className={`flex items-center justify-between gap-4 rounded-pixel px-4 py-2.5 transition-all duration-300 ${
              scrolled ? "panel pixel-border" : "bg-transparent"
            }`}
          >
            <a href="#home" className="flex items-center gap-2 font-display text-[11px] text-ink">
              <GrassIcon />
              Craftfolio
            </a>
            <ul className="hidden items-center gap-1.5 md:flex">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="rounded-pixel px-3 py-2 font-display text-[9px] text-muted transition-colors hover:bg-surface-hover hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setPanelOpen(true)}
                aria-label="Lihat pencapaian"
                className="mc-btn rounded-pixel bg-surface px-3 py-2 font-display text-[9px] text-ink hover:brightness-110"
              >
                🪙 {unlocked.size}/{total}
              </button>
              <button
                onClick={toggleSound}
                aria-label={soundEnabled ? "Matikan suara" : "Nyalakan suara"}
                className="mc-btn rounded-pixel bg-surface px-3 py-2 text-sm hover:brightness-110"
              >
                {soundEnabled ? "🔊" : "🔇"}
              </button>
              <a
                href="#contact"
                className="mc-btn hidden rounded-pixel bg-grass px-4 py-2 font-display text-[9px] text-ink hover:brightness-110 sm:inline-flex"
              >
                Hubungi
              </a>
            </div>
          </nav>
        </Container>
      </motion.header>

      <AchievementPanel open={panelOpen} onClose={() => setPanelOpen(false)} />
    </>
  );
}
