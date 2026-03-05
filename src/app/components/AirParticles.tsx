import { motion } from 'motion/react';
import { useMemo } from 'react';

interface AirParticlesProps {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export function AirParticles({ intensity = 'medium', className = '' }: AirParticlesProps) {
  const counts = { low: 8, medium: 18, high: 28 };
  const particleCount = counts[intensity];

  const orbs = useMemo(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 14 + 4,
      delay: Math.random() * 5,
      duration: Math.random() * 5 + 4,
      driftX: (Math.random() - 0.5) * 180,
      driftY: (Math.random() - 0.5) * 120,
      opacity: Math.random() * 0.55 + 0.15,
    })),
  [particleCount]);

  const streaks = useMemo(() =>
    Array.from({ length: 14 }, (_, i) => ({
      id: i + 400,
      y: Math.random() * 90 + 5,
      width: Math.random() * 100 + 60,
      delay: Math.random() * 4,
      duration: Math.random() * 1.5 + 1,
      opacity: Math.random() * 0.35 + 0.1,
      fromLeft: Math.random() > 0.5,
    })),
  []);

  const spirals = useMemo(() =>
    Array.from({ length: 6 }, (_, i) => ({
      id: i + 500,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      size: Math.random() * 40 + 20,
      delay: Math.random() * 6,
      duration: Math.random() * 4 + 5,
    })),
  []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>

      {/* Ambient purple glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(91,29,184,0.1) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
        animate={{ opacity: [0.5, 1, 0.6, 1, 0.5], scale: [1, 1.05, 0.97, 1.04, 1] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Wind streaks */}
      {streaks.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ top: `${s.y}%`, left: s.fromLeft ? '-10%' : '110%' }}
          animate={{
            x: s.fromLeft ? [0, window.innerWidth + 100] : [0, -(window.innerWidth + 100)],
            opacity: [0, s.opacity, s.opacity, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.2, 0.8, 1],
          }}
        >
          <div
            style={{
              width: s.width,
              height: 2,
              background: `linear-gradient(to ${s.fromLeft ? 'right' : 'left'}, transparent, rgba(196,168,240,0.7), rgba(139,92,246,0.4), transparent)`,
              borderRadius: 2,
              filter: 'blur(1px)',
            }}
          />
        </motion.div>
      ))}

      {/* Floating orbs / pollen dots */}
      {orbs.map((o) => (
        <motion.div
          key={o.id}
          className="absolute rounded-full"
          style={{
            left: `${o.x}%`,
            top: `${o.y}%`,
            width: o.size,
            height: o.size,
            background: `radial-gradient(circle, rgba(196,168,240,0.9), rgba(139,92,246,0.4))`,
            boxShadow: `0 0 ${o.size * 1.2}px rgba(91,29,184,0.5)`,
          }}
          animate={{
            x: [0, o.driftX * 0.4, -o.driftX * 0.3, o.driftX * 0.2, 0],
            y: [0, o.driftY * 0.4, -o.driftY * 0.3, o.driftY * 0.2, 0],
            opacity: [0, o.opacity, o.opacity * 0.8, o.opacity, 0],
            scale: [0.5, 1, 0.8, 1.1, 0.5],
          }}
          transition={{
            duration: o.duration,
            delay: o.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Swirling spiral wisps */}
      {spirals.map((s) => (
        <motion.div
          key={s.id}
          className="absolute"
          style={{ left: `${s.x}%`, top: `${s.y}%` }}
          animate={{
            rotate: [0, 360],
            scale: [0.6, 1.2, 0.8, 1.1, 0.6],
            opacity: [0, 0.4, 0.2, 0.35, 0],
          }}
          transition={{
            duration: s.duration,
            delay: s.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <SpiralWisp size={s.size} />
        </motion.div>
      ))}

      {/* Large drifting wisps */}
      <AirWisp x="10%" y="70%" delay={0} />
      <AirWisp x="45%" y="30%" delay={1.5} />
      <AirWisp x="75%" y="60%" delay={0.8} />
    </div>
  );
}

function SpiralWisp({ size }: { size: number }) {
  return (
    <div style={{ width: size, height: size, position: 'relative' }}>
      {[0, 120, 240].map((rot, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: size * 0.5,
            height: size * 0.15,
            marginTop: -(size * 0.075),
            marginLeft: 0,
            background: `linear-gradient(to right, transparent, rgba(196,168,240,0.6), transparent)`,
            borderRadius: size,
            transform: `rotate(${rot}deg)`,
            transformOrigin: 'left center',
            filter: 'blur(1px)',
          }}
        />
      ))}
    </div>
  );
}

function AirWisp({ x, y, delay }: { x: string; y: string; delay: number }) {
  return (
    <motion.div
      className="absolute"
      animate={{
        x: [0, 60, -40, 50, 0],
        y: [0, -30, 20, -20, 0],
        opacity: [0.03, 0.1, 0.05, 0.09, 0.03],
        scale: [1, 1.3, 0.9, 1.2, 1],
      }}
      transition={{ duration: 7, delay, repeat: Infinity, ease: 'easeInOut' }}
      style={{
        left: x,
        top: y,
        width: 120,
        height: 60,
        background: 'radial-gradient(ellipse, rgba(91,29,184,0.5) 0%, rgba(196,168,240,0.2) 50%, transparent 100%)',
        borderRadius: '50%',
        filter: 'blur(16px)',
      }}
    />
  );
}