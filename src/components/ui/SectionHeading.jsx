import { motion } from "framer-motion";

export default function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const alignment = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`flex max-w-2xl flex-col gap-3 ${alignment}`}
    >
      {eyebrow && (
        <span className="mc-btn w-fit rounded-pixel bg-dirt px-3 py-1.5 font-display text-[9px] uppercase tracking-widest text-ink">
          {eyebrow}
        </span>
      )}
      <h2 className="font-display text-lg leading-relaxed text-ink sm:text-xl">
        {title}
      </h2>
      {description && <p className="text-xl text-muted">{description}</p>}
    </motion.div>
  );
}
