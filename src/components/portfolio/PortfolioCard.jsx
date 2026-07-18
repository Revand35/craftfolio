import { motion } from "framer-motion";

const FALLBACK_IMAGE =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300'%3E%3Crect width='100%25' height='100%25' fill='%233A362E'/%3E%3C/svg%3E";

export default function PortfolioCard({ portfolio, index = 0, onClick }) {
  return (
    <motion.button
      type="button"
      onClick={() => onClick?.(portfolio)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className="panel pixel-border group flex flex-col overflow-hidden rounded-pixel text-left shadow-card"
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b-4 border-border bg-surface">
        <img
          src={portfolio.image_url || FALLBACK_IMAGE}
          alt={portfolio.title}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-sm text-ink">{portfolio.title}</h3>
        <p className="line-clamp-3 text-lg leading-snug text-muted">{portfolio.description}</p>
      </div>
    </motion.button>
  );
}
