import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ElementOrb } from '../components/ElementOrb';
import logoImg from '../../assets/logo.png';
import bgAir from '../../assets/bg-air.png';

interface SplashIntroProps {
  visible: boolean;
  onComplete: () => void;
}

const ELEMENTS = [
  { element: 'fire'  as const, glow: '#D4781A', delay: 0.3  },
  { element: 'air'   as const, glow: '#5B1DB8', delay: 0.5  },
  { element: 'earth' as const, glow: '#2D7D6F', delay: 0.7  },
  { element: 'water' as const, glow: '#00E5F0', delay: 0.9  },
];

export function SplashIntro({ visible, onComplete }: SplashIntroProps) {
  useEffect(() => {
    if (!visible) return;
    const t = setTimeout(onComplete, 2200);
    return () => clearTimeout(t);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 flex flex-col items-center justify-center overflow-hidden"
          style={{ zIndex: 9999 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: 'easeInOut' } }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        >
          {/* Air GIF background */}
          <img
            src={bgAir}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />

          {/* Dark overlay */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(0,10,20,0.15) 0%, rgba(0,10,30,0.55) 100%)',
            }}
          />

          {/* Logo */}
          <motion.div
            className="relative z-10 mb-10"
            initial={{ opacity: 0, y: -20, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          >
            <motion.img
              src={logoImg}
              alt="Xtravaganza"
              style={{ width: 240 }}
              className="mx-auto"
              animate={{
                filter: [
                  'brightness(0) invert(1) drop-shadow(0 0 16px rgba(0,229,240,0.6)) drop-shadow(0 0 32px rgba(0,229,240,0.3))',
                  'brightness(0) invert(1) drop-shadow(0 0 32px rgba(0,229,240,1.0)) drop-shadow(0 0 56px rgba(45,125,111,0.7))',
                  'brightness(0) invert(1) drop-shadow(0 0 16px rgba(0,229,240,0.6)) drop-shadow(0 0 32px rgba(0,229,240,0.3))',
                ],
              }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>

          {/* Four element butterflies */}
          <div className="relative z-10 flex flex-row items-center justify-center gap-8">
            {ELEMENTS.map(({ element, glow, delay }) => (
              <motion.div
                key={element}
                initial={{ opacity: 0, scale: 0.3, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  delay,
                  duration: 0.5,
                  ease: [0.34, 1.56, 0.64, 1],
                }}
              >
                <motion.div
                  animate={{
                    y: [0, -8, 0],
                    filter: [
                      `drop-shadow(0 0 8px ${glow}88)`,
                      `drop-shadow(0 0 20px ${glow}ee)`,
                      `drop-shadow(0 0 8px ${glow}88)`,
                    ],
                  }}
                  transition={{
                    delay: delay + 0.5,
                    duration: 1.8,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                >
                  <ElementOrb element={element} isActive size={64} />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}