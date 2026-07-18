import Container from "@/components/ui/Container";
import AchievementZone from "@/components/quest/AchievementZone";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="border-t-4 border-border bg-bg-alt py-12">
      <AchievementZone id="zone-contact" />
      <Container className="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        <div>
          <p className="font-display text-sm text-ink">
            Mari berkolaborasi<span className="text-grass">.</span>
          </p>
          <p className="mt-2 text-lg text-muted">
            Terbuka untuk proyek freelance dan kolaborasi kreatif.
          </p>
        </div>
        <div className="flex flex-col items-center gap-3 sm:items-end">
          <a
            href="mailto:hello@example.com"
            className="mc-btn rounded-pixel bg-surface px-4 py-2 font-display text-[10px] text-ink hover:brightness-110"
          >
            hello@example.com
          </a>
          <p className="text-sm text-muted">
            &copy; {year} Semua hak dilindungi.
          </p>
        </div>
      </Container>
    </footer>
  );
}
