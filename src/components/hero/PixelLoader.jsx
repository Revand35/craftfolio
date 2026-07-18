export default function PixelLoader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
      <div className="flex gap-1.5">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            className="h-4 w-4 animate-bob bg-grass"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
      </div>
      <p className="font-display text-[10px] tracking-widest text-muted">
        MEMUAT DUNIA…
      </p>
    </div>
  );
}
