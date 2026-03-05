import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { Butterfly } from '../components/Butterfly';
import logoImg from '../../assets/logo.png';
import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';

const BG_IMAGES = [bgFire, bgWater, bgAir, bgEarth];
const BG_OVERLAYS = [
  'rgba(30,6,16,0.52)',
  'rgba(0,18,30,0.50)',
  'rgba(12,4,36,0.52)',
  'rgba(0,22,18,0.50)',
];

export function Welcome() {
  const navigate = useNavigate();
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((i) => (i + 1) % 4);
    }, 3800);
    return () => clearInterval(interval);
  }, []);

  const handleGetStarted = () => {
    navigate('/question/1');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 py-8 relative overflow-hidden">

      {/* Cycling background images with crossfade */}
      <AnimatePresence>
        <motion.img
          key={bgIndex}
          src={BG_IMAGES[bgIndex]}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* Color-tinted dark overlay */}
      <motion.div
        key={`overlay-${bgIndex}`}
        className="absolute inset-0"
        style={{ zIndex: 1, backgroundColor: BG_OVERLAYS[bgIndex] }}
        animate={{ backgroundColor: BG_OVERLAYS[bgIndex] }}
        transition={{ duration: 1.4 }}
      />

      {/* Butterflies */}
      <Butterfly />

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md" style={{ zIndex: 10 }}>
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <motion.img
            src={logoImg}
            alt="Xtravaganza Immersive Music Festival"
            className="mx-auto mb-2"
            style={{ width: 260, cursor: 'pointer' }}
            onClick={handleGetStarted}
            animate={{
              filter: [
                'brightness(0) invert(1) drop-shadow(0 0 14px rgba(168,24,92,0.5)) drop-shadow(0 0 28px rgba(0,229,240,0.3))',
                'brightness(0) invert(1) drop-shadow(0 0 28px rgba(168,24,92,0.9)) drop-shadow(0 0 52px rgba(91,29,184,0.6))',
                'brightness(0) invert(1) drop-shadow(0 0 22px rgba(0,229,240,0.7)) drop-shadow(0 0 44px rgba(45,125,111,0.5))',
                'brightness(0) invert(1) drop-shadow(0 0 14px rgba(168,24,92,0.5)) drop-shadow(0 0 28px rgba(0,229,240,0.3))',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          />
        </motion.div>
      </div>

      {/* CTA Button */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handleGetStarted}
        className="w-full max-w-md h-14 text-black font-semibold text-lg uppercase tracking-wide"
        style={{
          zIndex: 10,
          fontFamily: 'Poppins, sans-serif',
          background: '#FFFFFF',
          borderRadius: 40,
        }}
      >
        GET STARTED
      </motion.button>
    </div>
  );
}
