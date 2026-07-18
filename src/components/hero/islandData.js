// Deterministic island generator — no noise library needed, just a cheap
// hash so the same shape renders every time (server/client, reloads, etc).
function hash(x, z) {
  const s = Math.sin(x * 12.9898 + z * 78.233) * 43758.5453;
  return s - Math.floor(s); // 0..1
}

const RADIUS = 4.2;

export function generateIsland() {
  const blocks = [];
  let id = 0;

  for (let x = -5; x <= 5; x++) {
    for (let z = -5; z <= 5; z++) {
      const dist = Math.sqrt(x * x + z * z);
      const edgeNoise = hash(x, z) * 1.4;
      if (dist > RADIUS + edgeNoise - 0.6) continue;

      const bump = Math.round(hash(x * 2, z * 2) * 1.2 - 0.4);
      const topY = Math.max(0, bump);

      const depth = Math.max(1, Math.round(RADIUS - dist + hash(x, z + 9) * 1.5));

      for (let y = topY; y > topY - depth; y--) {
        let type = "stone";
        if (y === topY) type = "grass";
        else if (y > topY - 3) type = "dirt";

        blocks.push({ id: id++, x, y, z, type });
      }
    }
  }

  // A couple of simple decorative trees near the island's centre.
  const trees = [
    { x: -1, z: 2 },
    { x: 2, z: -1 },
  ];

  for (const t of trees) {
    const col = blocks
      .filter((b) => b.x === t.x && b.z === t.z && b.type === "grass")
      .sort((a, b) => b.y - a.y)[0];
    if (!col) continue;

    blocks.push({ id: id++, x: t.x, y: col.y + 1, z: t.z, type: "log" });
    blocks.push({ id: id++, x: t.x, y: col.y + 2, z: t.z, type: "log" });
    for (let lx = -1; lx <= 1; lx++) {
      for (let lz = -1; lz <= 1; lz++) {
        blocks.push({ id: id++, x: t.x + lx, y: col.y + 3, z: t.z + lz, type: "leaves" });
      }
    }
    blocks.push({ id: id++, x: t.x, y: col.y + 4, z: t.z, type: "leaves" });
  }

  return blocks;
}

export const BLOCK_COLORS = {
  grass: "#5D8A3A",
  dirt: "#8B5A2B",
  stone: "#7A7A72",
  log: "#5B4127",
  leaves: "#4C7A2E",
};

// Only grass/dirt/stone are "minable" — trees stay put so the island
// doesn't look destroyed after a few clicks.
export const MINABLE_TYPES = new Set(["grass", "dirt", "stone"]);
