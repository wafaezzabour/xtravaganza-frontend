import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

interface ButterflyConfig {
  id: number;
  startX: number;
  startY: number;
  scale: number;
  colors: { primary: string; secondary: string; accent: string; glow: string };
  speed: number;
  delay: number;
}

const BUTTERFLIES: ButterflyConfig[] = [
  {
    id: 1,
    startX: 55,
    startY: 100,
    scale: 1.15,
    colors: { primary: '#A8185C', secondary: '#7A0E3F', accent: '#F0A050', glow: 'rgba(168,24,92,0.6)' },
    speed: 12,
    delay: 0,
  },
  {
    id: 2,
    startX: 300,
    startY: 220,
    scale: 0.88,
    colors: { primary: '#00E5F0', secondary: '#2D7D6F', accent: '#B0FAFA', glow: 'rgba(0,229,240,0.6)' },
    speed: 15,
    delay: 2.5,
  },
  {
    id: 3,
    startX: 180,
    startY: 520,
    scale: 0.72,
    colors: { primary: '#5B1DB8', secondary: '#8B5CF6', accent: '#C4A8F0', glow: 'rgba(91,29,184,0.6)' },
    speed: 18,
    delay: 5,
  },
  {
    id: 4,
    startX: 310,
    startY: 660,
    scale: 0.65,
    colors: { primary: '#2D7D6F', secondary: '#1A5248', accent: '#80F0D0', glow: 'rgba(45,125,111,0.6)' },
    speed: 21,
    delay: 8,
  },
];

function generatePath(startX: number, startY: number) {
  const W = 393;
  const H = 852;
  const margin = 50;
  const rand = (min: number, max: number) => Math.random() * (max - min) + min;
  return [
    { x: startX, y: startY },
    { x: rand(margin, W - margin), y: rand(margin, H * 0.32) },
    { x: rand(margin, W - margin), y: rand(H * 0.18, H * 0.52) },
    { x: rand(margin, W - margin), y: rand(H * 0.1, H * 0.44) },
    { x: rand(margin, W - margin), y: rand(H * 0.28, H * 0.68) },
    { x: rand(margin, W - margin), y: rand(H * 0.12, H * 0.5) },
    { x: rand(margin, W - margin), y: rand(H * 0.22, H * 0.62) },
    { x: startX, y: startY },
  ];
}

function ButterflyWing({
  side,
  colors,
  flapDuration,
}: {
  side: 'left' | 'right';
  colors: ButterflyConfig['colors'];
  flapDuration: number;
}) {
  const isLeft = side === 'left';
  const origin = isLeft ? 'right center' : 'left center';

  return (
    <motion.g
      style={{ transformOrigin: origin }}
      animate={{
        scaleX: [1, 0.03, 1, 0.04, 1],
        opacity: [1, 0.7, 1, 0.7, 1],
      }}
      transition={{
        duration: flapDuration,
        repeat: Infinity,
        ease: [0.42, 0, 0.58, 1],
        times: [0, 0.25, 0.5, 0.75, 1],
      }}
    >
      {/* Upper wing */}
      <path
        d={isLeft
          ? 'M 0 -2 C -8 -20 -34 -25 -38 -10 C -42 3 -30 16 -15 13 C -6 11 0 4 0 -2 Z'
          : 'M 0 -2 C 8 -20 34 -25 38 -10 C 42 3 30 16 15 13 C 6 11 0 4 0 -2 Z'}
        fill={colors.primary}
        opacity={0.95}
      />
      <path
        d={isLeft
          ? 'M -5 -5 C -14 -17 -29 -19 -31 -11 C -32 -6 -23 3 -13 3 Z'
          : 'M 5 -5 C 14 -17 29 -19 31 -11 C 32 -6 23 3 13 3 Z'}
        fill="white"
        opacity={0.3}
      />
      <path
        d={isLeft
          ? 'M -2 0 C -10 -13 -27 -16 -29 -8 C -31 0 -21 9 -11 8 C -5 7 -2 3 -2 0 Z'
          : 'M 2 0 C 10 -13 27 -16 29 -8 C 31 0 21 9 11 8 C 5 7 2 3 2 0 Z'}
        fill={colors.secondary}
        opacity={0.7}
      />
      <circle cx={isLeft ? -23 : 23} cy={-7} r={4.5} fill={colors.accent} opacity={0.92} />
      <circle cx={isLeft ? -23 : 23} cy={-7} r={2} fill="rgba(0,0,0,0.65)" />
      <circle cx={isLeft ? -24.5 : 21.5} cy={-8.5} r={0.9} fill="white" opacity={0.85} />

      {/* Lower wing */}
      <path
        d={isLeft
          ? 'M 0 2 C -7 10 -26 18 -28 9 C -30 2 -19 -5 -9 -2 C -4 -1 0 1 0 2 Z'
          : 'M 0 2 C 7 10 26 18 28 9 C 30 2 19 -5 9 -2 C 4 -1 0 1 0 2 Z'}
        fill={colors.primary}
        opacity={0.88}
      />
      <path
        d={isLeft
          ? 'M -1 3 C -7 8 -19 13 -20 8 C -21 3 -14 -1 -7 1 C -3 1 -1 2 -1 3 Z'
          : 'M 1 3 C 7 8 19 13 20 8 C 21 3 14 -1 7 1 C 3 1 1 2 1 3 Z'}
        fill={colors.secondary}
        opacity={0.62}
      />
      {[0, 1, 2, 3].map((i) => (
        <circle
          key={i}
          cx={isLeft ? -(11 + i * 4.5) : (11 + i * 4.5)}
          cy={10 - i * 1.8}
          r={1.3}
          fill={colors.accent}
          opacity={0.82}
        />
      ))}
    </motion.g>
  );
}

function ButterflyBody({ colors }: { colors: ButterflyConfig['colors'] }) {
  return (
    <g>
      <line x1={-1} y1={-4} x2={-10} y2={-22} stroke={colors.primary} strokeWidth={1} strokeLinecap="round" opacity={0.9} />
      <circle cx={-11} cy={-23} r={1.6} fill={colors.accent} opacity={0.95} />
      <line x1={1} y1={-4} x2={10} y2={-22} stroke={colors.primary} strokeWidth={1} strokeLinecap="round" opacity={0.9} />
      <circle cx={11} cy={-23} r={1.6} fill={colors.accent} opacity={0.95} />
      <ellipse cx={0} cy={2} rx={2.2} ry={10.5} fill={colors.secondary} opacity={0.95} />
      <ellipse cx={0} cy={-1} rx={1.4} ry={4} fill={colors.accent} opacity={0.78} />
      <ellipse cx={0} cy={-2} rx={0.7} ry={1.8} fill="white" opacity={0.45} />
    </g>
  );
}

function SingleButterfly({ config }: { config: ButterflyConfig }) {
  const [pos, setPos] = useState({ x: config.startX, y: config.startY, rotate: 0 });
  const [visible, setVisible] = useState(false);
  const pathRef = useRef(generatePath(config.startX, config.startY));
  const waypointRef = useRef(0);
  const flapDuration = useRef(0.2 + Math.random() * 0.08).current;

  // Delayed visibility
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), config.delay * 1000);
    return () => clearTimeout(t);
  }, [config.delay]);

  // Advance through waypoints
  useEffect(() => {
    if (!visible) return;
    const pts = pathRef.current;
    const advance = () => {
      const next = (waypointRef.current + 1) % pts.length;
      waypointRef.current = next;
      const cur = pts[next === 0 ? pts.length - 1 : next - 1];
      const nxt = pts[next];
      const dx = nxt.x - cur.x;
      const tilt = Math.max(-28, Math.min(28, dx * 0.09));
      setPos({ x: nxt.x, y: nxt.y, rotate: tilt });
      if (next === 0) {
        pathRef.current = generatePath(config.startX, config.startY);
      }
    };
    const segDuration = (config.speed / (pathRef.current.length - 1)) * 1000;
    const iv = setInterval(advance, segDuration);
    return () => clearInterval(iv);
  }, [visible, config.startX, config.startY, config.speed]);

  if (!visible) return null;

  return (
    <motion.div
      className="absolute top-0 left-0 pointer-events-none"
      animate={{ x: pos.x, y: pos.y, rotate: pos.rotate }}
      transition={{ duration: config.speed / (pathRef.current.length - 1), ease: 'easeInOut' }}
      style={{ zIndex: 20 }}
    >
      {/* Outer pulsing halo */}
      

      {/* Ghost blur wings */}
      <motion.div
        className="absolute top-0 left-0 pointer-events-none"
        style={{ filter: 'blur(5px)', opacity: 0.35 }}
        animate={{ opacity: [0.15, 0.5, 0.15] }}
        transition={{ duration: flapDuration, repeat: Infinity }}
      >
        
      </motion.div>

      {/* Main butterfly */}
      <motion.div
        animate={{
          filter: [
            `drop-shadow(0 0 5px ${config.colors.primary}) drop-shadow(0 0 10px ${config.colors.glow})`,
            `drop-shadow(0 0 12px ${config.colors.primary}) drop-shadow(0 0 24px ${config.colors.glow})`,
            `drop-shadow(0 0 5px ${config.colors.primary}) drop-shadow(0 0 10px ${config.colors.glow})`,
          ],
        }}
        transition={{ duration: flapDuration, repeat: Infinity }}
      >
        
      </motion.div>
    </motion.div>
  );
}

export function Butterfly() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" style={{ zIndex: 20 }}>
      {BUTTERFLIES.map((config) => (
        <SingleButterfly key={config.id} config={config} />
      ))}
    </div>
  );
}
