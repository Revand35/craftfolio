import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "esnext",
    sourcemap: false,
    // three.js + @react-three/fiber/drei are the heaviest deps in this app;
    // they only load inside the Hero's lazy-loaded VoxelIsland chunk, so
    // isolating them here just improves long-term browser caching (this
    // vendor chunk changes far less often than our own component code).
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-motion": ["framer-motion", "lenis"],
          supabase: ["@supabase/supabase-js"],
          "vendor-three": ["three", "@react-three/fiber", "@react-three/drei"],
        },
      },
    },
  },
  server: {
    port: 5173,
  },
});
