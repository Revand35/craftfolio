// Hand-drawn pixel-art diamond sword cursor (original artwork, not a game
// asset) — a small diagonal blade rendered as an inline SVG data URI so no
// extra network request or image file is needed.
const swordSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" shape-rendering="crispEdges">
  <g transform="rotate(45 16 16)">
    <rect x="13" y="26" width="6" height="4" fill="#2E2013"/>
    <rect x="14" y="19" width="4" height="8" fill="#6B4A2B"/>
    <rect x="9" y="17" width="14" height="3" fill="#8C8C8C"/>
    <rect x="9" y="17" width="14" height="1" fill="#C4C4C4"/>
    <rect x="14" y="2" width="4" height="16" fill="#6FE6F0"/>
    <rect x="15" y="2" width="1" height="16" fill="#D3FBFD"/>
    <rect x="17" y="2" width="1" height="16" fill="#3AAEB8"/>
  </g>
</svg>`.trim();

export const SWORD_CURSOR_URL = `url("data:image/svg+xml,${encodeURIComponent(swordSvg)}") 6 6, pointer`;
