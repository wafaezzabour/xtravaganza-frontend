import { motion } from 'motion/react';
import { useMemo } from 'react';

interface Particle {
  id: number;
  x: number;
  size: number;
  delay: number;
  duration: number;
  swayAmount: number;
  opacity: number;
  type: 'flame' | 'ember' | 'streak';
}

interface FireParticlesProps {
  intensity?: 'low' | 'medium' | 'high';
  className?: string;
}

export function FireParticles({ intensity = 'medium', className = '' }: FireParticlesProps) {
  const counts = { low: 8, medium: 16, high: 24 };
  const particleCount = counts[intensity];

  const particles: Particle[] = useMemo(() =>
    Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      size: Math.random() * 28 + 10,
      delay: Math.random() * 4,
      duration: Math.random() * 3 + 2.5,
      swayAmount: (Math.random() - 0.5) * 60,
      opacity: Math.random() * 0.6 + 0.2,
      type: i % 5 === 0 ? 'streak' : i % 3 === 0 ? 'ember' : 'flame',
    })),
  [particleCount]);

  const embers: Particle[] = useMemo(() =>
    Array.from({ length: 20 }, (_, i) => ({
      id: i + 100,
      x: Math.random() * 100,
      size: Math.random() * 5 + 2,
      delay: Math.random() * 5,
      duration: Math.random() * 4 + 3,
      swayAmount: (Math.random() - 0.5) * 120,
      opacity: Math.random() * 0.9 + 0.1,
      type: 'ember' as const,
    })),
  []);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {/* Core fire glow at base */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 rounded-full"
        style={{
          width: '200%',
          height: 180,
          background: 'radial-gradient(ellipse at center bottom, rgba(168,24,92,0.28) 0%, rgba(212,120,26,0.14) 40%, transparent 70%)',
          filter: 'blur(20px)',
        }}
        animate={{
          opacity: [0.6, 1, 0.7, 1, 0.6],
          scaleX: [1, 1.05, 0.98, 1.04, 1],
        }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Secondary pulsing glow */}
      <motion.div
        className="absolute bottom-0 left-1/2 -translate-x-1/2"
        style={{
          width: '120%',
          height: 120,
          background: 'radial-gradient(ellipse at center bottom, rgba(212,120,26,0.22) 0%, rgba(168,24,92,0.12) 50%, transparent 80%)',
          filter: 'blur(15px)',
        }}
        animate={{
          opacity: [0.4, 0.9, 0.5, 0.8, 0.4],
          scaleX: [0.95, 1.08, 0.97, 1.05, 0.95],
        }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
      />

      {/* Flame particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute bottom-0"
          style={{ left: `${p.x}%` }}
          initial={{ y: 0, opacity: 0 }}
          animate={{
            y: [0, -(p.size * 8 + 60)],
            x: [0, p.swayAmount * 0.3, -p.swayAmount * 0.4, p.swayAmount * 0.2, 0],
            opacity: [0, p.opacity, p.opacity * 0.8, p.opacity * 0.4, 0],
            scale: [0.4, 1, 0.85, 0.5, 0.1],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
            times: [0, 0.2, 0.5, 0.8, 1],
          }}
        >
          {p.type === 'flame' && (
            <FlameShape size={p.size} />
          )}
          {p.type === 'ember' && (
            <div
              style={{
                width: p.size * 0.4,
                height: p.size * 0.4,
                borderRadius: '50%',
                background: `radial-gradient(circle, #D4781A, #A8185C)`,
                boxShadow: `0 0 ${p.size * 0.6}px rgba(168,24,92,0.8)`,
              }}
            />
          )}
          {p.type === 'streak' && (
            <StreakFlame size={p.size} />
          )}
        </motion.div>
      ))}

      {/* Floating embers (tiny sparks) */}
      {embers.map((e) => (
        <motion.div
          key={e.id}
          className="absolute bottom-0 rounded-full"
          style={{
            left: `${e.x}%`,
            width: e.size,
            height: e.size,
            background: `radial-gradient(circle, ${
              e.id % 3 === 0 ? '#D4781A' : e.id % 3 === 1 ? '#A8185C' : '#7A0E3F'
            }, transparent)`,
            boxShadow: `0 0 ${e.size * 2}px ${
              e.id % 3 === 0 ? 'rgba(212,120,26,0.9)' : 'rgba(168,24,92,0.9)'
            }`,
          }}
          animate={{
            y: [0, -(Math.random() * 300 + 200)],
            x: [0, e.swayAmount],
            opacity: [0, e.opacity, e.opacity * 0.7, 0],
            scale: [1, 0.8, 0.3, 0],
          }}
          transition={{
            duration: e.duration,
            delay: e.delay,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      ))}

      {/* Large background flame tongues */}
      <LargeFlameTongue x="15%" delay={0} />
      <LargeFlameTongue x="50%" delay={0.7} />
      <LargeFlameTongue x="82%" delay={0.35} />
    </div>
  );
}

function FlameShape({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size * 1.6,
        position: 'relative',
      }}
    >
      {/* Outer flame */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: size,
          height: size * 1.6,
          background: 'radial-gradient(ellipse 50% 60% at 50% 80%, #7A0E3F 0%, #A8185C 35%, #D4781A 60%, rgba(212,120,26,0.3) 85%, transparent 100%)',
          borderRadius: `${size * 0.5}px ${size * 0.5}px ${size * 0.4}px ${size * 0.4}px`,
          filter: `blur(${size * 0.08}px)`,
        }}
      />
      {/* Inner bright core */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: size * 0.5,
          height: size * 0.9,
          background: 'radial-gradient(ellipse 50% 60% at 50% 80%, #F0A050 0%, #D4781A 50%, transparent 100%)',
          borderRadius: `${size * 0.3}px ${size * 0.3}px ${size * 0.25}px ${size * 0.25}px`,
        }}
      />
    </div>
  );
}

function StreakFlame({ size }: { size: number }) {
  return (
    <div
      style={{
        width: size * 0.3,
        height: size * 2.5,
        background: 'linear-gradient(to top, #7A0E3F, #A8185C 40%, #D4781A 70%, transparent)',
        borderRadius: '50% 50% 30% 30%',
        filter: `blur(${size * 0.05}px)`,
        opacity: 0.7,
      }}
    />
  );
}

function LargeFlameTongue({ x, delay }: { x: string; delay: number }) {
  return (
    <motion.div
      className="absolute bottom-0"
      animate={{
        scaleY: [0.8, 1.2, 0.9, 1.15, 0.8],
        scaleX: [1, 0.85, 1.1, 0.9, 1],
        opacity: [0.06, 0.14, 0.08, 0.12, 0.06],
      }}
      transition={{
        duration: 3.5,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{
        left: x,
        width: 80,
        height: 220,
        background: 'radial-gradient(ellipse 50% 70% at 50% 90%, #A8185C 0%, #D4781A 30%, #7A0E3F 60%, transparent 100%)',
        borderRadius: '50% 50% 30% 30%',
        transformOrigin: 'bottom center',
        filter: 'blur(12px)',
      }}
    />
  );
}