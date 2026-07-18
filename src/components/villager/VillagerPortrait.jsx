// Original pixel-art villager portrait (not a game asset) — a blocky face
// with the iconic long nose + unibrow silhouette, built from plain <rect>s.
export default function VillagerPortrait({ className }) {
  return (
    <svg
      viewBox="0 0 16 20"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="1" y="12" width="14" height="7" fill="#4B7A4B" />
      <rect x="4" y="12" width="8" height="1" fill="#6B9A5E" />
      <rect x="3" y="2" width="10" height="10" fill="#C9A876" />
      <rect x="4" y="5" width="8" height="1" fill="#241C14" />
      <rect x="5" y="6" width="1" height="1" fill="#1A140E" />
      <rect x="10" y="6" width="1" height="1" fill="#1A140E" />
      <rect x="6" y="6" width="4" height="6" fill="#A9835B" />
      <rect x="6" y="11" width="4" height="1" fill="#8A6B4E" />
    </svg>
  );
}
