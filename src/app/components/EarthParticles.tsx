import { motion } from 'motion/react';
import { useMemo } from 'react';

interface EarthParticlesProps {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export function EarthParticles({ intensity = 'medium', className = '' }: EarthParticlesProps) {
  const counts = { low: 8, medium: 16, high: 26 };
  const particleCount = counts[intensity];

  const leaves = useMemo(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 110 - 5,
      size: Math.random() * 16 + 8,
      delay: Math.random() * 6,
      duration: Math.random() * 5 + 5,
      driftX: (Math.random() - 0.5) * 160,
      rotStart: Math.random() * 360,
      rotEnd: Math.random() * 720 - 360,
      opacity: Math.random() * 0.6 + 0.25,
      color: ['#2D7D6F', '#1A5248', '#3A9080', '#5DB8A0', '#D4781A'][Math.floor(Math.random() * 5)],
    })),
  [particleCount]);

  const spores = useMemo(() =>
    Array.from({ length: 22 }, (_, i) => ({
      id: i + 600,
      x: Math.random() * 100,
      size: Math.random() * 5 + 2,
      delay: Math.random() * 6,
      duration: Math.random() * 6 + 4,
      driftX: (Math.random() - 0.5) * 80,
      opacity: Math.random() * 0.6 + 0.2,
    })),
  []);

  const pebbles = useMemo(() =>
    Array.from({ length: 8 }, (_, i) => ({
      id: i + 700,
      x: Math.random() * 100,
      size: Math.random() * 8 + 4,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 3,
      bounceH: Math.random() * 60 + 30,
      opacity: Math.random() * 0.5 + 0.2,
    })),
  []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>

      {/* Ground glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: '200%',
          height: 180,
          background: 'radial-gradient(ellipse at center bottom, rgba(45,125,111,0.25) 0%, rgba(212,120,26,0.12) 45%, transparent 75%)',
          filter: 'blur(22px)',
        }}
        animate={{ opacity: [0.5, 0.9, 0.6, 0.85, 0.5], scaleX: [1, 1.04, 0.98, 1.03, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Canopy top glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2"
        style={{
          width: '180%',
          height: 100,
          background: 'radial-gradient(ellipse at center top, rgba(45,125,111,0.12) 0%, transparent 70%)',
          filter: 'blur(20px)',
        }}
        animate={{ opacity: [0.3, 0.7, 0.4, 0.65, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
      />

      {/* Falling / drifting leaves */}
      {leaves.map((l) => (
        <motion.div
          key={l.id}
          className="absolute top-0"
          style={{ left: `${l.x}%` }}
          animate={{
            y: [-(l.size * 2), window.innerHeight + 40],
            x: [0, l.driftX * 0.3, -l.driftX * 0.4, l.driftX * 0.25, 0],
            rotate: [l.rotStart, l.rotStart + l.rotEnd],
            opacity: [0, l.opacity, l.opacity, l.opacity * 0.6, 0],
          }}
          transition={{
            duration: l.duration,
            delay: l.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.1, 0.6, 0.85, 1],
          }}
        >
          <LeafShape size={l.size} color={l.color} />
        </motion.div>
      ))}

      {/* Rising spores / pollen */}
      {spores.map((s) => (
        <motion.div
          key={s.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${s.x}%`,
            width: s.size,
            height: s.size,
            background: `radial-gradient(circle, rgba(93,184,160,0.9), rgba(45,125,111,0.4))`,
            boxShadow: `0 0 ${s.size * 1.5}px rgba(45,125,111,0.6)`,
          }}
          animate={{
            y: [0, -(Math.random() * 500 + 250)],
            x: [0, s.driftX],
            opacity: [0, s.opacity, s.opacity * 0.7, 0],
            scale: [0.8, 1.2, 0.9, 0.3],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Bouncing pebbles / earth chunks from bottom */}
      {pebbles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-2"
          style={{ left: `${p.x}%` }}
          animate={{
            y: [0, -p.bounceH, 0, -p.bounceH * 0.4, 0],
            x: [0, (Math.random() - 0.5) * 20, 0],
            opacity: [0, p.opacity, p.opacity, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.35, 0.6, 0.8, 1],
          }}
        >
          <Pebble size={p.size} />
        </motion.div>
      ))}

      {/* Large root wisps */}
      <EarthWisp x="12%" delay={0} />
      <EarthWisp x="50%" delay={0.9} />
      <EarthWisp x="80%" delay={0.45} />
    </div>
  );
}

function LeafShape({ size, color }: { size: number; color: string }) {
  // Organic leaf via SVG path
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 20 26" fill="none">
      <path
        d="M10 25 C10 25 2 18 2 10 C2 5 6 1 10 1 C14 1 18 5 18 10 C18 18 10 25 10 25Z"
        fill={color}
        opacity={0.85}
      />
      <path
        d="M10 25 C10 25 10 12 10 1"
        stroke="rgba(255,255,255,0.25)"
        strokeWidth={0.8}
      />
      <path
        d="M10 12 C7 10 4 9 2 10"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth={0.6}
      />
      <path
        d="M10 12 C13 10 16 9 18 10"
        stroke="rgba(255,255,255,0.15)"
        strokeWidth={0.6}
      />
    </svg>
  );
}

function Pebble({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size * 0.75,
        borderRadius: '50% 45% 55% 48%',
        background: 'radial-gradient(circle at 35% 35%, rgba(93,184,160,0.7), rgba(45,125,111,0.8))',
        boxShadow: `0 0 ${size}px rgba(45,125,111,0.4)`,
      }}
    />
  );
}

function EarthWisp({ x, delay }: { x: string; delay: number }) {
  return (
    <motion.div
      className="absolute bottom-0"
      animate={{
        scaleY: [0.7, 1.15, 0.85, 1.1, 0.7],
        scaleX: [1, 0.9, 1.1, 0.95, 1],
        opacity: [0.05, 0.13, 0.07, 0.11, 0.05],
        y: [0, -20, -5, -15, 0],
      }}
      transition={{ duration: 5.5, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        left: x,
        width: 90,
        height: 240,
        background: 'radial-gradient(ellipse 50% 70% at 50% 90%, #2D7D6F 0%, #1A5248 35%, transparent 100%)',
        borderRadius: '50% 50% 30% 30%',
        transformOrigin: 'bottom center',
        filter: 'blur(14px)',
      }}
    />
  );
}