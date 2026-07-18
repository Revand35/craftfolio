import { AnimatePresence, motion } from "framer-motion";

export default function PortfolioModal({ portfolio, onClose }) {
  return (
    <AnimatePresence>
      {portfolio && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="panel pixel-border max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-pixel"
          >
            {portfolio.image_url && (
              <img
                src={portfolio.image_url}
                alt={portfolio.title}
                className="max-h-80 w-full border-b-4 border-border object-cover"
              />
            )}
            <div className="flex flex-col gap-3 p-6">
              <h3 className="font-display text-lg text-ink">{portfolio.title}</h3>
              <p className="whitespace-pre-line text-xl text-muted">{portfolio.description}</p>
              <button
                onClick={onClose}
                className="mc-btn mt-4 w-fit rounded-pixel bg-surface px-5 py-2 font-display text-[10px] text-ink hover:brightness-110"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
