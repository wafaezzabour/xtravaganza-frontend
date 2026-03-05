import { useParams, useNavigate } from 'react-router';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GlassmorphicCard } from '../components/GlassmorphicCard';
import { ElementOrb } from '../components/ElementOrb';
import { elementData, Element } from '../data/quiz';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Share2, Download, X, Instagram, Twitter, Facebook } from 'lucide-react';
import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';

const elementBg: Record<Element, string> = { fire: bgFire, water: bgWater, air: bgAir, earth: bgEarth };
const elementOverlay: Record<Element, string> = {
  fire:  'rgba(28,4,14,0.55)',
  water: 'rgba(0,16,28,0.52)',
  air:   'rgba(10,2,34,0.54)',
  earth: 'rgba(0,18,14,0.52)',
};

/* ── Trait bar gradients per element ── */
const traitBarGradients: Record<Element, string[]> = {
  fire: [
    'linear-gradient(90deg, #FF4500, #D4781A)',
    'linear-gradient(90deg, #D4781A, #FFD700)',
    'linear-gradient(90deg, #A8185C, #FF6B8A)',
  ],
  water: [
    'linear-gradient(90deg, #006080, #00E5F0)',
    'linear-gradient(90deg, #2D7D6F, #00E5F0)',
    'linear-gradient(90deg, #006E7A, #80F0E8)',
  ],
  air: [
    'linear-gradient(90deg, #5B1DB8, #9B6DFF)',
    'linear-gradient(90deg, #8B5CF6, #C4A8F0)',
    'linear-gradient(90deg, #5B1DB8, #A78BDA)',
  ],
  earth: [
    'linear-gradient(90deg, #1A5248, #2D7D6F)',
    'linear-gradient(90deg, #2D7D6F, #5DB8A0)',
    'linear-gradient(90deg, #D4781A, #F0A050)',
  ],
};

/* ── Animated progress bar ── */
function TraitBar({ gradient, delay }: { gradient: string; delay: number }) {
  return (
    <div
      style={{
        position: 'relative',
        height: 7,
        borderRadius: 999,
        background: 'rgba(0,0,0,0.09)',
        overflow: 'hidden',
        width: '100%',
      }}
    >
      <motion.div
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ delay, duration: 1.6, ease: [0.4, 0, 0.2, 1] }}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          borderRadius: 999,
          backgroundImage: gradient,
        }}
      />
    </div>
  );
}

/* ── Element-themed animated button ── */
const elementButtonStyles: Record<Element, {
  background: string;
  animate: Record<string, unknown>;
  transition: Record<string, unknown>;
}> = {
  fire: {
    background: 'linear-gradient(135deg, #A8185C 0%, #D4781A 50%, #FF4500 100%)',
    animate: {
      boxShadow: [
        '0 0 18px #A8185C70, 0 0 36px #D4781A30',
        '0 0 38px #D4781A99, 0 0 65px #A8185C60',
        '0 0 18px #A8185C70, 0 0 36px #D4781A30',
      ],
      scale: [1, 1.012, 1],
    },
    transition: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
  },
  water: {
    background: 'linear-gradient(135deg, #006080 0%, #00E5F0 50%, #2D7D6F 100%)',
    animate: {
      boxShadow: [
        '0 0 18px #00E5F050',
        '0 0 40px #00E5F099, 0 0 70px #2D7D6F50',
        '0 0 18px #00E5F050',
      ],
      y: [0, -2, 0],
    },
    transition: { duration: 2.5, repeat: Infinity, ease: 'easeInOut' },
  },
  air: {
    background: 'linear-gradient(135deg, #5B1DB8 0%, #9B6DFF 50%, #8B4FE8 100%)',
    animate: {
      boxShadow: [
        '0 0 18px #5B1DB860',
        '0 0 38px #9B6DFF88',
        '0 0 55px #5B1DB878',
        '0 0 18px #5B1DB860',
      ],
      x: [0, 2, -2, 1, -1, 0],
    },
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
  earth: {
    background: 'linear-gradient(135deg, #1A4A40 0%, #2D7D6F 50%, #4CAF50 100%)',
    animate: {
      boxShadow: [
        '0 0 18px #2D7D6F55',
        '0 0 38px #2D7D6F99, 0 0 58px #4CAF5050',
        '0 0 18px #2D7D6F55',
      ],
      scale: [1, 1.015, 1],
    },
    transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut' },
  },
};

function ElementAnimatedButton({
  el,
  onClick,
  children,
  icon,
}: {
  el: Element;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: React.ReactNode;
}) {
  const s = elementButtonStyles[el];
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      animate={s.animate as never}
      transition={s.transition}
      className="w-full h-14 text-white font-semibold text-lg uppercase tracking-wide flex items-center justify-center gap-2 overflow-hidden "
      style={{
        fontFamily: 'Poppins, sans-serif',
        backgroundImage: s.background,
        borderRadius: 40,
      }}
    >
      {icon}
      {children}
    </motion.button>
  );
}

export function Results() {
  const { element } = useParams<{ element: Element }>();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);

  if (!element || !elementData[element as Element]) {
    navigate('/');
    return null;
  }

  const data = elementData[element as Element];
  const el = element as Element;

  return (
    <>
      <div className="min-h-screen flex flex-col relative overflow-hidden">
        {/* Element background image */}
        <img
          src={elementBg[el]}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
        />
        <div className="absolute inset-0" style={{ zIndex: 1, backgroundColor: elementOverlay[el] }} />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white/20"
              style={{
                width: Math.random() * 10 + 3,
                height: Math.random() * 10 + 3,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: el === 'fire' ? [-20, -100] : el === 'water' ? [0, -50, 0] : [0, 20, 0],
                x: el === 'air' ? [-20, 20] : 0,
                opacity: [0.2, 0.6, 0.2],
              }}
              transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 2 }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col items-center justify-between px-5 py-8" style={{ position: 'relative', zIndex: 10 }}>
          {/* Top section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 flex flex-col items-center justify-center w-full max-w-md"
          >
            {/* Element illustration */}
            <div className="relative mb-6 w-full flex items-center justify-center" style={{ minHeight: 200 }}>
              {el === 'fire' && (
                <motion.div className="flex items-center justify-center"
                  animate={{ y: [0,-14,4,-10,0], scale: [1,1.1,0.96,1.06,1], filter: ['drop-shadow(0 0 18px #A8185C99)','drop-shadow(0 0 44px #D4781Add)','drop-shadow(0 0 22px #A8185Cbb)','drop-shadow(0 0 40px #D4781Aee)','drop-shadow(0 0 18px #A8185C99)'] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}>
                  <ElementOrb element="fire" isActive size={200} />
                </motion.div>
              )}
              {el === 'water' && (
                <div style={{ paddingTop: 0, marginRight: -1, paddingBottom: 0, marginLeft: -30 }}>
                  <ElementOrb element="water" isActive size={200} />
                </div>
              )}
              {el === 'air' && (
                <motion.div className="flex items-center justify-center"
                  animate={{ x: [0,12,-12,8,-8,0], y: [0,-10,-6,-14,-4,0], rotate: [0,4,-4,3,-3,0], filter: ['drop-shadow(0 0 18px #5B1DB899)','drop-shadow(0 0 42px #5B1DB8dd)','drop-shadow(0 0 18px #5B1DB899)'] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}>
                  <ElementOrb element="air" isActive size={200} />
                </motion.div>
              )}
              {el === 'earth' && (
                <motion.div className="flex items-center justify-center"
                  animate={{ y: [0,-8,0], scale: [1,1.05,1.02,1.05,1], filter: ['drop-shadow(0 0 18px #2D7D6F99)','drop-shadow(0 0 40px #2D7D6Fdd)','drop-shadow(0 0 18px #2D7D6F99)'] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}>
                  <ElementOrb element="earth" isActive size={200} />
                </motion.div>
              )}
            </div>

            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
              className="text-white text-5xl mb-2 tracking-wider text-center w-full" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
              {data.name}
            </motion.h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 0.85 }} transition={{ delay: 0.4 }}
              className="text-white text-xl mb-8 text-center w-full" style={{ fontFamily: 'Poppins, sans-serif' }}>
              {data.tagline}
            </motion.p>
          </motion.div>

          {/* Description card — clean minimalist */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="w-full max-w-md mb-6"
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 16,
                border: '1px solid rgba(0,0,0,0.08)',
                padding: '28px 24px',
              }}
            >
              {/* Headline */}
              <p
                style={{
                  fontFamily: 'Inter, sans-serif',
                  fontSize: '0.97rem',
                  lineHeight: 1.65,
                  color: '#1a1a1a',
                  marginBottom: 24,
                  fontWeight: 400,
                }}
              >
                {data.description}
              </p>

              {/* Divider */}
              <div style={{ height: 1, background: 'rgba(0,0,0,0.07)', marginBottom: 20 }} />

              {/* Trait list */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {data.traits.map((trait, index) => {
                  // Each bar starts after the previous reaches ~70%: 0.9 + (index * 1.5 * 0.7)
                  const barDelay = 0.9 + index * 1.05;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.85 + index * 0.15 }}
                      style={{ display: 'flex', flexDirection: 'column', gap: 8 }}
                    >
                      {/* Label row */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: '1rem', lineHeight: 1 }}>{trait.emoji}</span>
                          <span
                            style={{
                              fontFamily: 'Inter, sans-serif',
                              fontSize: '0.88rem',
                              fontWeight: 500,
                              color: '#2a2a2a',
                              letterSpacing: '0.01em',
                            }}
                          >
                            {trait.text}
                          </span>
                        </div>
                        <motion.span
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: barDelay + 1.35 }}
                          style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.78rem',
                            fontWeight: 600,
                            color: '#888',
                            letterSpacing: '0.02em',
                          }}
                        >
                          100%
                        </motion.span>
                      </div>
                      {/* Progress bar */}
                      <TraitBar gradient={traitBarGradients[el][index]} delay={barDelay} />
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* CTA Buttons — element-themed animated */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="w-full max-w-md space-y-3">
            <ElementAnimatedButton el={el} onClick={() => navigate(`/dress-code/${el}`)}>
              SEE YOUR DRESS CODE
            </ElementAnimatedButton>
            <ElementAnimatedButton el={el} onClick={() => setShowShareModal(true)} icon={<Share2 size={18} />}>
              SHARE MY ELEMENT
            </ElementAnimatedButton>
          </motion.div>
        </div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 px-5"
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#1A1A2E] rounded-3xl p-6 max-w-sm w-full relative overflow-hidden"
            >
              <img src={elementBg[el]} className="absolute inset-0 w-full h-full object-cover opacity-20" />
              <div className="absolute inset-0 bg-[#1A1A2E]/70" />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <button onClick={() => setShowShareModal(false)} className="absolute top-0 right-0 text-white/60 hover:text-white">
                  <X size={24} />
                </button>
                <h3 className="text-white text-xl mb-6 text-center" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>
                  Share Your Element
                </h3>
                <div className="w-full aspect-square rounded-2xl mb-6 flex flex-col items-center justify-center relative overflow-hidden">
                  <img src={elementBg[el]} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0" style={{ backgroundColor: elementOverlay[el] }} />
                  <div className="relative z-10 text-center">
                    <div className="text-6xl mb-4">
                      {el === 'fire' ? '🔥' : el === 'water' ? '💧' : el === 'air' ? '💨' : '🌿'}
                    </div>
                    <h2 className="text-white text-4xl mb-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
                      I'm {data.name}
                    </h2>
                    <p className="text-white/80 text-sm" style={{ fontFamily: 'Inter, sans-serif' }}>ELEMENTAL FESTIVAL QUIZ</p>
                  </div>
                </div>
                <div className="flex justify-center gap-4 mb-6">
                  {[
                    { Icon: Instagram, color: data.colors.primary, action: () => {
                        // open Instagram app/website; no simple share URL so just go to profile or home
                        window.open('https://www.instagram.com/', '_blank');
                      }
                    },
                    { Icon: Twitter, color: data.colors.secondary, action: () => {
                        const text = encodeURIComponent(`I'm ${data.name} on the Elemental Festival Quiz!`);
                        const url = encodeURIComponent(window.location.href);
                        window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, '_blank');
                      }
                    },
                    { Icon: Facebook, color: data.colors.tertiary, action: () => {
                        const shareUrl = encodeURIComponent(window.location.href);
                        window.open(`https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`, '_blank');
                      }
                    }
                  ].map(({ Icon, color, action }, index) => (
                    <button key={index}
                      onClick={action}
                      className="w-12 h-12 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${color}33`, color }}>
                      <Icon size={20} />
                    </button>
                  ))}
                </div>
                <button
                  className="w-full h-12 text-white font-semibold text-sm uppercase tracking-wide flex items-center justify-center gap-2"
                  style={{ fontFamily: 'Poppins, sans-serif', background: `linear-gradient(135deg, ${data.colors.primary}, ${data.colors.secondary})`, borderRadius: 40 }}
                >
                  <Download size={18} />
                  Download Image
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}