import { Suspense, lazy } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageLoader from "@/components/ui/PageLoader";
import ErrorBoundary from "@/components/ErrorBoundary";
import SwordCursor from "@/components/effects/SwordCursor";
import VillagerGreeting from "@/components/villager/VillagerGreeting";
import AchievementToast from "@/components/quest/AchievementToast";
import { useLenis } from "@/hooks/useLenis";

function FullPageError() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-bg px-6 text-center">
      <span className="h-8 w-8 bg-red-700" />
      <p className="font-display text-base text-ink">Terjadi kesalahan.</p>
      <p className="max-w-md text-xl text-muted">
        Coba muat ulang halaman. Jika masih terjadi, periksa console browser
        dan pastikan variabel environment (.env) sudah terisi dengan benar.
      </p>
      <button
        onClick={() => window.location.reload()}
        className="mc-btn rounded-pixel bg-grass px-6 py-3 font-display text-xs text-ink hover:brightness-110"
      >
        Muat Ulang
      </button>
    </div>
  );
}

const Home = lazy(() => import("@/pages/Home"));
const AdminLogin = lazy(() => import("@/pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("@/pages/admin/AdminDashboard"));
const NotFound = lazy(() => import("@/pages/NotFound"));

function App() {
  useLenis();
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <ErrorBoundary fallback={<FullPageError />}>
      <div className="flex min-h-screen flex-col bg-bg text-ink">
        <SwordCursor />
        {!isAdminRoute && <Navbar />}
        <main className="flex-1">
          <Suspense fallback={<PageLoader />}>
            <AnimatePresence mode="wait">
              <Routes location={location} key={location.pathname}>
                <Route path="/" element={<Home />} />
                <Route path="/admin/login" element={<AdminLogin />} />
                <Route path="/admin/*" element={<AdminDashboard />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </AnimatePresence>
          </Suspense>
        </main>
        {!isAdminRoute && <Footer />}
        {!isAdminRoute && <VillagerGreeting />}
        {!isAdminRoute && <AchievementToast />}
      </div>
    </ErrorBoundary>
  );
}

export default App;
