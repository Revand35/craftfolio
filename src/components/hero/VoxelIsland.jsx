import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { generateIsland, BLOCK_COLORS, MINABLE_TYPES } from "./islandData";
import { playExplosion } from "@/lib/sound";

const EXPLODE_DURATION = 0.6;
const HIDDEN_DURATION = 3.4;
const RESPAWN_DURATION = 0.45;
const EXPLOSION_RADIUS = 1.6;

function Block({ block, explodeToken, onRequestExplosion, onPhaseChange }) {
  const meshRef = useRef();
  const [phase, setPhase] = useState("idle");
  const [hovered, setHovered] = useState(false);
  const prevToken = useRef(0);
  const elapsed = useRef(0);
  const velocity = useRef({ x: 0, y: 0, z: 0 });
  const spin = useRef({ x: 0, z: 0 });
  const hoverLift = useRef(0);
  const minable = MINABLE_TYPES.has(block.type);

  useEffect(() => {
    if (explodeToken > prevToken.current && phase === "idle") {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 2.4;
      velocity.current = {
        x: Math.cos(angle) * speed,
        y: 3.5 + Math.random() * 2.5,
        z: Math.sin(angle) * speed,
      };
      spin.current = { x: (Math.random() - 0.5) * 12, z: (Math.random() - 0.5) * 12 };
      elapsed.current = 0;
      setPhase("exploding");
      onPhaseChange(block.id, "exploding");
    }
    prevToken.current = explodeToken;
    // Only re-run when a new detonation token arrives for this block —
    // `phase` is read for its value at that moment, not as a re-trigger.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [explodeToken]);

  useFrame((_, delta) => {
    const mesh = meshRef.current;
    if (!mesh) return;

    if (phase === "exploding") {
      elapsed.current += delta;
      velocity.current.y -= delta * 9;
      mesh.position.x += velocity.current.x * delta;
      mesh.position.y += velocity.current.y * delta;
      mesh.position.z += velocity.current.z * delta;
      mesh.rotation.x += spin.current.x * delta;
      mesh.rotation.z += spin.current.z * delta;
      const t = elapsed.current / EXPLODE_DURATION;
      mesh.scale.setScalar(Math.max(0, 1 - t));
      if (t >= 1) {
        elapsed.current = 0;
        setPhase("hidden");
        onPhaseChange(block.id, "hidden");
      }
      return;
    }

    if (phase === "hidden") {
      elapsed.current += delta;
      if (elapsed.current >= HIDDEN_DURATION) {
        mesh.position.set(block.x, block.y, block.z);
        mesh.rotation.set(0, 0, 0);
        mesh.scale.setScalar(0.001);
        elapsed.current = 0;
        setPhase("respawning");
        onPhaseChange(block.id, "respawning");
      }
      return;
    }

    if (phase === "respawning") {
      elapsed.current += delta;
      const t = Math.min(1, elapsed.current / RESPAWN_DURATION);
      mesh.scale.setScalar(t);
      if (t >= 1) {
        setPhase("idle");
        onPhaseChange(block.id, "idle");
      }
      return;
    }

    // idle — settle to rest position and lift gently on hover.
    const targetLift = hovered && minable ? 0.15 : 0;
    hoverLift.current += (targetLift - hoverLift.current) * Math.min(1, delta * 10);
    mesh.position.set(block.x, block.y + hoverLift.current, block.z);
  });

  return (
    <mesh
      ref={meshRef}
      position={[block.x, block.y, block.z]}
      onClick={(e) => {
        if (!minable || phase !== "idle") return;
        e.stopPropagation();
        onRequestExplosion(block);
      }}
      onPointerOver={(e) => {
        if (!minable || phase !== "idle") return;
        e.stopPropagation();
        setHovered(true);
      }}
      onPointerOut={() => setHovered(false)}
    >
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial
        color={BLOCK_COLORS[block.type]}
        flatShading
        emissive={hovered && minable && phase === "idle" ? BLOCK_COLORS[block.type] : "#000000"}
        emissiveIntensity={hovered && minable && phase === "idle" ? 0.35 : 0}
      />
    </mesh>
  );
}

function ExplosionFlash({ position }) {
  const ref = useRef();
  const elapsed = useRef(0);

  useFrame((_, delta) => {
    elapsed.current += delta;
    const t = Math.min(1, elapsed.current / 0.4);
    if (ref.current) {
      ref.current.scale.setScalar(0.3 + t * 2.4);
      ref.current.material.opacity = 1 - t;
    }
  });

  return (
    <mesh ref={ref} position={position}>
      <sphereGeometry args={[0.5, 8, 8]} />
      <meshBasicMaterial color="#FFB347" transparent opacity={1} depthWrite={false} />
    </mesh>
  );
}

function Island({ onExplode }) {
  const allBlocks = useMemo(() => generateIsland(), []);
  const statusRef = useRef(new Map(allBlocks.map((b) => [b.id, "idle"])));
  const [tokens, setTokens] = useState(() => new Map());
  const [flashes, setFlashes] = useState([]);
  const groupRef = useRef();
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    group.rotation.y += delta * 0.025;

    const targetTiltX = pointer.y * 0.12;
    const targetTiltZ = -pointer.x * 0.12;
    const ease = Math.min(1, delta * 3);
    group.rotation.x += (targetTiltX - group.rotation.x) * ease;
    group.rotation.z += (targetTiltZ - group.rotation.z) * ease;
  });

  const handlePhaseChange = useCallback((id, phase) => {
    statusRef.current.set(id, phase);
  }, []);

  const handleRequestExplosion = useCallback(
    (block) => {
      if (statusRef.current.get(block.id) !== "idle") return;

      const neighborIds = allBlocks
        .filter((b) => {
          if (statusRef.current.get(b.id) !== "idle") return false;
          const dx = b.x - block.x;
          const dy = b.y - block.y;
          const dz = b.z - block.z;
          return Math.sqrt(dx * dx + dy * dy + dz * dz) <= EXPLOSION_RADIUS;
        })
        .map((b) => b.id);

      if (neighborIds.length === 0) return;

      setTokens((prev) => {
        const next = new Map(prev);
        neighborIds.forEach((id) => next.set(id, (next.get(id) || 0) + 1));
        return next;
      });

      const flashId = `${block.id}-${Date.now()}`;
      setFlashes((prev) => [...prev, { id: flashId, position: [block.x, block.y, block.z] }]);
      setTimeout(() => {
        setFlashes((prev) => prev.filter((f) => f.id !== flashId));
      }, 420);

      playExplosion();
      onExplode();
    },
    [allBlocks, onExplode]
  );

  return (
    <group ref={groupRef}>
      {allBlocks.map((block) => (
        <Block
          key={block.id}
          block={block}
          explodeToken={tokens.get(block.id) || 0}
          onRequestExplosion={handleRequestExplosion}
          onPhaseChange={handlePhaseChange}
        />
      ))}
      {flashes.map((flash) => (
        <ExplosionFlash key={flash.id} position={flash.position} />
      ))}
    </group>
  );
}

export default function VoxelIsland({ onMine }) {
  const memoOnExplode = useMemo(() => onMine, [onMine]);

  return (
    <Canvas
      camera={{ position: [9, 7, 9], fov: 38 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 1.75]}
    >
      <ambientLight intensity={0.75} />
      <directionalLight position={[6, 10, 4]} intensity={1.1} />
      <directionalLight position={[-6, 4, -4]} intensity={0.3} />
      <Island onExplode={memoOnExplode} />
      <OrbitControls
        enablePan={false}
        enableZoom
        minDistance={8}
        maxDistance={17}
        minPolarAngle={0.4}
        maxPolarAngle={1.45}
        autoRotate
        autoRotateSpeed={0.35}
        enableDamping
        dampingFactor={0.08}
        target={[0, 0.5, 0]}
      />
    </Canvas>
  );
}
