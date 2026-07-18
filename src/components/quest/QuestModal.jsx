import { AnimatePresence, motion } from "framer-motion";

export default function QuestModal({ open, onClose, title, children }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[170] flex items-center justify-center bg-black/70 p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            onClick={(e) => e.stopPropagation()}
            className="panel pixel-border max-h-[85vh] w-full max-w-md overflow-y-auto rounded-pixel p-6"
          >
            <h3 className="font-display text-sm text-ink">{title}</h3>
            <div className="mt-4">{children}</div>
            <button
              onClick={onClose}
              className="mc-btn mt-5 w-full rounded-pixel bg-surface px-5 py-2 font-display text-[10px] text-ink hover:brightness-110"
            >
              Tutup
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
