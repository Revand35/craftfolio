import { useState } from "react";
import { motion } from "framer-motion";
import HeroSection from "@/components/hero/HeroSection";
import PortfolioGrid from "@/components/portfolio/PortfolioGrid";
import AboutSection from "@/components/about/AboutSection";
import TitleScreen from "@/components/quest/TitleScreen";

const TITLE_SEEN_KEY = "craftfolio_title_seen";

function hasSeenTitle() {
  try {
    return sessionStorage.getItem(TITLE_SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

export default function Home() {
  const [started, setStarted] = useState(hasSeenTitle);

  function handleStart() {
    try {
      sessionStorage.setItem(TITLE_SEEN_KEY, "1");
    } catch {
      // ignore — worst case the title screen reappears next time
    }
    setStarted(true);
  }

  if (!started) {
    return <TitleScreen onStart={handleStart} />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <HeroSection />
      <PortfolioGrid />
      <AboutSection />
    </motion.div>
  );
}
