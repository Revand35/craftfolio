import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function NotFound() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center"
    >
      <p className="font-display text-4xl text-grass">404</p>
      <p className="text-xl text-muted">Blok yang kamu cari tidak ditemukan.</p>
      <Link
        to="/"
        className="mc-btn mt-4 rounded-pixel bg-grass px-6 py-3 font-display text-xs text-ink hover:brightness-110"
      >
        Kembali ke Beranda
      </Link>
    </motion.div>
  );
}
