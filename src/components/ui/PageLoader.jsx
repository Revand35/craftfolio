export default function PageLoader() {
  return (
    <div className="flex min-h-[60vh] w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="h-4 w-4 animate-bob bg-grass"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
          ))}
        </div>
        <p className="font-display text-[10px] tracking-widest text-muted">
          MEMUAT…
        </p>
      </div>
    </div>
  );
}
