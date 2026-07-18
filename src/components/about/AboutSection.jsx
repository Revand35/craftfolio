import { motion } from "framer-motion";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import AchievementZone from "@/components/quest/AchievementZone";

const stack = [
  "React.js",
  "Tailwind CSS",
  "Framer Motion",
  "Three.js",
  "Supabase",
  "Node.js",
  "Vercel",
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t-4 border-border bg-bg-alt py-28">
      <AchievementZone id="zone-about" />
      <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <SectionHeading
          eyebrow="Tentang Saya"
          title="Menghubungkan desain, motion, dan engineering"
          description="Saya seorang fullstack developer yang berfokus pada pengalaman digital yang seru dan solid — mulai dari dunia voxel interaktif, animasi halus, hingga arsitektur data di belakang layar."
        />

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap gap-3"
        >
          {stack.map((tech) => (
            <span
              key={tech}
              className="panel pixel-border rounded-pixel px-4 py-2 text-lg text-muted"
            >
              {tech}
            </span>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}
