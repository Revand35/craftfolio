import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import AchievementZone from "@/components/quest/AchievementZone";
import VoxelWorld from "./VoxelWorld";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-sky-gradient"
    >
      <AchievementZone id="zone-home" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />

      {/* Voxel island occupies the right half on desktop, full-bleed background on mobile */}
      <div className="absolute inset-0 lg:left-1/3">
        <VoxelWorld />
      </div>

      <Container className="relative z-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex max-w-xl flex-col gap-6 py-32 lg:py-0"
        >
          <motion.span
            variants={item}
            className="mc-btn w-fit rounded-pixel bg-dirt px-4 py-2 font-display text-[9px] uppercase tracking-widest text-ink sm:text-[10px]"
          >
            Fullstack Creative Developer
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display text-2xl leading-relaxed text-ink sm:text-3xl lg:text-4xl"
          >
            Membangun dunia digital,
            <br />
            <span className="text-gradient">satu blok demi satu blok.</span>
          </motion.h1>

          <motion.p variants={item} className="font-body text-2xl leading-snug text-ink/90 sm:text-[1.7rem]">
            Saya merancang dan membangun website interaktif dengan React, dunia
            3D bergaya voxel, dan detail motion yang halus — memadukan
            keseruan bermain dengan performa serius.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#portfolio"
              className="mc-btn rounded-pixel bg-grass px-6 py-3 font-display text-xs text-ink hover:brightness-110"
            >
              Lihat Karya
            </a>
            <a
              href="#contact"
              className="mc-btn rounded-pixel bg-surface px-6 py-3 font-display text-xs text-ink hover:brightness-110"
            >
              Hubungi Saya
            </a>
          </motion.div>
        </motion.div>
      </Container>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <motion.span
          className="block h-4 w-4 bg-sun"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
