import { lazy, Suspense, useCallback, useRef, useState } from "react";
import { motion } from "framer-motion";
import ErrorBoundary from "@/components/ErrorBoundary";
import PixelLoader from "./PixelLoader";
import { useProgress } from "@/context/ProgressContext";

// three.js + @react-three/fiber are the heaviest deps in this app — keep
// them out of the initial bundle, load only when the Hero mounts.
const VoxelIsland = lazy(() => import("./VoxelIsland"));

const TNT_ACHIEVEMENT_THRESHOLD = 5;

export default function VoxelWorld() {
  const [exploded, setExploded] = useState(0);
  const explodedRef = useRef(0);
  const { unlock } = useProgress();

  const handleExplode = useCallback(() => {
    explodedRef.current += 1;
    setExploded(explodedRef.current);
    if (explodedRef.current >= TNT_ACHIEVEMENT_THRESHOLD) {
      unlock("tnt-master");
    }
  }, [unlock]);

  return (
    <div className="absolute inset-0">
      <ErrorBoundary
        fallback={
          <div className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-muted">
            Gagal memuat dunia voxel. Coba muat ulang halaman.
          </div>
        }
      >
        <Suspense fallback={<PixelLoader />}>
          <VoxelIsland onMine={handleExplode} />
        </Suspense>
      </ErrorBoundary>

      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="panel pixel-border absolute right-4 top-4 flex items-center gap-2 rounded-pixel px-3 py-2 sm:right-8 sm:top-8"
      >
        <span className="h-3.5 w-3.5 shrink-0 bg-sun" />
        <span className="font-display text-[10px] text-ink sm:text-xs">
          TNT Meledak: {exploded}
        </span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-6 right-4 max-w-[11rem] text-right text-lg text-muted sm:right-8"
      >
        Seret untuk putar, gerakkan kursor untuk berinteraksi, klik balok untuk meledakkannya!
      </motion.p>
    </div>
  );
}
