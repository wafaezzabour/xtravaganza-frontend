import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';
import logoImg from '../../assets/logo.png';

const BG_IMAGES = [bgFire, bgWater, bgAir, bgEarth];

const genderOptions = [
  { value: 'male', label: 'Male', emoji: '👨' },
  { value: 'female', label: 'Female', emoji: '👩' },
  { value: 'prefer-not-to-say', label: 'Rather not say', emoji: '❌' },
];

export function Gender() {
  const navigate = useNavigate();
  const [bgIndex, setBgIndex] = useState(0);

  useEffect(() => {
    const iv = setInterval(() => setBgIndex((i) => (i + 1) % 4), 3800);
    return () => clearInterval(iv);
  }, []);

  const handleGenderSelect = (gender: string) => {
    localStorage.setItem('userGender', gender);
    setTimeout(() => navigate('/question/1'), 300);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-4 py-8 relative overflow-hidden">
      {/* Cycling background */}
      <AnimatePresence>
        <motion.img
          key={bgIndex}
          src={BG_IMAGES[bgIndex]}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.4 }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/55" style={{ zIndex: 1 }} />

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center w-full max-w-md" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          {/* Logo instead of circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-6"
          >
            <img src={logoImg} alt="Xtravaganza" style={{ width: 160, height: 'auto' }} className="mx-auto" />
          </motion.div>
          <h1 className="text-white text-3xl mb-3" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>
            Tell Us About You
          </h1>
          <p className="text-white/70 text-base px-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            This helps us personalize your festival experience
          </p>
        </motion.div>

        {/* Gender options */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full space-y-3 mb-6"
        >
          {genderOptions.map((option, index) => {
            return (
              <motion.div
                key={option.value}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <motion.button
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleGenderSelect(option.value)}
                  className="w-full group"
                >
                  <div style={{
                    background: '#FFFFFF',
                    borderRadius: 16,
                    padding: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
                  }}>
                    <div style={{
                      width: 48, height: 48, borderRadius: '50%',
                      background: 'rgba(0,0,0,0.06)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0, fontSize: '1.6rem',
                    }} className="group-hover:scale-110 transition-transform">
                      {option.emoji}
                    </div>
                    <span className="text-left flex-1" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: '1.1rem', color: '#1A1A1A' }}>
                      {option.label}
                    </span>
                    <span style={{ color: '#1A1A1A', opacity: 0.4, fontSize: '1.1rem' }} className="group-hover:opacity-80 transition-opacity">→</span>
                  </div>
                </motion.button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        onClick={() => navigate('/question/1')}
        className="text-black font-semibold text-sm mt-4 px-8 h-11"
        style={{
          fontFamily: 'Inter, sans-serif',
          position: 'relative',
          zIndex: 10,
          background: '#FFFFFF',
          borderRadius: 40,
        }}
      >
        Skip this step →
      </motion.button>
    </div>
  );
}