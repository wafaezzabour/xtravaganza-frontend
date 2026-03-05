import { motion } from 'motion/react';
import { useMemo } from 'react';

interface WaterParticlesProps {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export function WaterParticles({ intensity = 'medium', className = '' }: WaterParticlesProps) {
  const counts = { low: 8, medium: 16, high: 26 };
  const particleCount = counts[intensity];

  const bubbles = useMemo(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 18 + 5,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 3,
      swayAmount: (Math.random() - 0.5) * 40,
      opacity: Math.random() * 0.5 + 0.2,
    })),
  [particleCount]);

  const droplets = useMemo(() =>
    Array.from({ length: 18 }, (_, i) => ({
      id: i + 200,
      x: Math.random() * 100,
      size: Math.random() * 6 + 3,
      delay: Math.random() * 6,
      duration: Math.random() * 2 + 1.5,
      opacity: Math.random() * 0.7 + 0.2,
    })),
  []);

  const ripples = useMemo(() =>
    Array.from({ length: 5 }, (_, i) => ({
      id: i + 300,
      x: Math.random() * 80 + 10,
      y: Math.random() * 40 + 55,
      delay: Math.random() * 4,
      duration: Math.random() * 2 + 2.5,
      size: Math.random() * 60 + 40,
    })),
  []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>

      {/* Deep water base glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: '200%',
          height: 200,
          background: 'radial-gradient(ellipse at center bottom, rgba(0,229,240,0.22) 0%, rgba(45,125,111,0.12) 45%, transparent 75%)',
          filter: 'blur(24px)',
        }}
        animate={{ opacity: [0.6, 1, 0.7, 1, 0.6], scaleX: [1, 1.06, 0.97, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Top shimmer glow */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2"
        style={{
          width: '160%',
          height: 120,
          background: 'radial-gradient(ellipse at center top, rgba(0,229,240,0.1) 0%, transparent 70%)',
          filter: 'blur(18px)',
        }}
        animate={{ opacity: [0.3, 0.7, 0.4, 0.7, 0.3] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
      />

      {/* Ripples on the "surface" */}
      {ripples.map((r) => (
        <motion.div
          key={r.id}
          className="absolute rounded-full border border-[#00E5F0]/30"
          style={{ left: `${r.x}%`, top: `${r.y}%` }}
          animate={{
            width: [0, r.size],
            height: [0, r.size * 0.3],
            x: [0, -(r.size / 2)],
            y: [0, -(r.size * 0.15)],
            opacity: [0.6, 0],
          }}
          transition={{
            duration: r.duration,
            delay: r.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Rising bubbles */}
      {bubbles.map((b) => (
        <motion.div
          key={b.id}
          className="absolute bottom-0"
          style={{ left: `${b.x}%` }}
          animate={{
            y: [0, -(600 + b.size * 10)],
            x: [0, b.swayAmount * 0.5, -b.swayAmount * 0.3, b.swayAmount * 0.4, 0],
            opacity: [0, b.opacity, b.opacity, b.opacity * 0.5, 0],
          }}
          transition={{
            duration: b.duration,
            delay: b.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.1, 0.6, 0.85, 1],
          }}
        >
          <Bubble size={b.size} />
        </motion.div>
      ))}

      {/* Falling droplets from top */}
      {droplets.map((d) => (
        <motion.div
          key={d.id}
          className="absolute top-0"
          style={{ left: `${d.x}%` }}
          animate={{
            y: [0, 900],
            opacity: [0, d.opacity, d.opacity, 0],
            scaleY: [1, 1.4, 1, 0.8],
          }}
          transition={{
            duration: d.duration,
            delay: d.delay,
            repeat: Infinity,
            ease: 'easeIn',
            times: [0, 0.15, 0.8, 1],
          }}
        >
          <Droplet size={d.size} />
        </motion.div>
      ))}

      {/* Floating water wisps */}
      <WaterWisp x="20%" delay={0} />
      <WaterWisp x="55%" delay={1.2} />
      <WaterWisp x="80%" delay={0.6} />
    </div>
  );
}

function Bubble({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: '50%',
        background: 'radial-gradient(circle at 35% 35%, rgba(255,255,255,0.6), rgba(0,229,240,0.15) 60%, transparent)',
        border: '1px solid rgba(0,229,240,0.5)',
        boxShadow: `0 0 ${size * 0.5}px rgba(0,229,240,0.3), inset 0 0 ${size * 0.3}px rgba(255,255,255,0.2)`,
      }}
    />
  );
}

function Droplet({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size * 0.7,
        height: size * 1.5,
        borderRadius: '50% 50% 60% 60% / 40% 40% 60% 60%',
        background: 'linear-gradient(to bottom, rgba(0,229,240,0.8), rgba(45,125,111,0.4))',
        boxShadow: `0 0 ${size}px rgba(0,229,240,0.5)`,
      }}
    />
  );
}

function WaterWisp({ x, delay }: { x: string; delay: number }) {
  return (
    <motion.div
      className="absolute bottom-0"
      animate={{
        scaleY: [0.6, 1.1, 0.7, 1.05, 0.6],
        scaleX: [1, 0.8, 1.15, 0.9, 1],
        opacity: [0.04, 0.12, 0.06, 0.1, 0.04],
        y: [0, -30, -10, -25, 0],
      }}
      transition={{ duration: 5, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        left: x,
        width: 100,
        height: 260,
        background: 'radial-gradient(ellipse 50% 70% at 50% 90%, #00E5F0 0%, #2D7D6F 40%, transparent 100%)',
        borderRadius: '50% 50% 30% 30%',
        transformOrigin: 'bottom center',
        filter: 'blur(14px)',
      }}
    />
  );
}