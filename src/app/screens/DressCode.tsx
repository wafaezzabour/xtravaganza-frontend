import { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { elementData, Element } from '../data/quiz';
import { Share2, Download, X, Instagram, Twitter, Facebook, CheckCircle2, XCircle, ArrowLeft, Sparkles } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';

const elementBg: Record<Element, string> = { fire: bgFire, water: bgWater, air: bgAir, earth: bgEarth };

const elementOverlay: Record<Element, string> = {
  fire:  'rgba(28,4,14,0.62)',
  water: 'rgba(0,16,28,0.60)',
  air:   'rgba(10,2,34,0.62)',
  earth: 'rgba(0,18,14,0.60)',
};

const elementHeaderGradient: Record<Element, string> = {
  fire:  'linear-gradient(135deg, #A8185C 0%, #D4781A 100%)',
  water: 'linear-gradient(135deg, #006080 0%, #00E5F0 100%)',
  air:   'linear-gradient(135deg, #5B1DB8 0%, #9B6DFF 100%)',
  earth: 'linear-gradient(135deg, #1A5248 0%, #2D7D6F 100%)',
};

const elementAccent: Record<Element, string> = {
  fire: '#A8185C', water: '#00E5F0', air: '#8B5CF6', earth: '#2D7D6F',
};

/* ── Actual tribe color palettes (hex + name) ── */
const tribePalette: Record<Element, { hex: string; name: string }[]> = {
  fire: [
    { hex: '#CC2200', name: 'Intense Red' },
    { hex: '#FFB800', name: 'Vibrant Yellow' },
    { hex: '#D4781A', name: 'Burnt Orange' },
    { hex: '#A8185C', name: 'Deep Magenta' },
    { hex: '#FFD580', name: 'Gold Glow' },
  ],
  water: [
    { hex: '#1A6FD4', name: 'Ocean Blue' },
    { hex: '#C0CDD8', name: 'Silver' },
    { hex: '#00E5F0', name: 'Turquoise' },
    { hex: '#006E7A', name: 'Deep Teal' },
    { hex: '#B0E8F0', name: 'Pearl' },
  ],
  air: [
    { hex: '#F5F5F5', name: 'Pure White' },
    { hex: '#F0E8C8', name: 'Rich Cream' },
    { hex: '#C8B4F0', name: 'Pastel Lilac' },
    { hex: '#D4C8E8', name: 'Pale Violet' },
    { hex: '#E8E0F0', name: 'Ethereal' },
  ],
  earth: [
    { hex: '#2D7D6F', name: 'Organic Green' },
    { hex: '#5C3A1E', name: 'Deep Brown' },
    { hex: '#D4A020', name: 'Sun Ochre' },
    { hex: '#8B5E3C', name: 'Warm Sienna' },
    { hex: '#A8C890', name: 'Sage' },
  ],
};

/* ── Element-themed wardrobe panel colors ── */
const wearTheme: Record<Element, { bg: string; border: string; headerColor: string; labelColor: string; cardBorder: string; cardBg: string }> = {
  fire: {
    bg: 'rgba(168,24,92,0.15)',
    border: 'rgba(168,24,92,0.45)',
    headerColor: '#FF80B0',
    labelColor: 'rgba(255,128,176,0.85)',
    cardBorder: 'rgba(212,120,26,0.55)',
    cardBg: 'rgba(168,24,92,0.18)',
  },
  water: {
    bg: 'rgba(0,229,240,0.10)',
    border: 'rgba(0,229,240,0.40)',
    headerColor: '#00E5F0',
    labelColor: 'rgba(0,229,240,0.85)',
    cardBorder: 'rgba(0,110,122,0.55)',
    cardBg: 'rgba(0,229,240,0.10)',
  },
  air: {
    bg: 'rgba(139,92,246,0.15)',
    border: 'rgba(139,92,246,0.45)',
    headerColor: '#C4A8F0',
    labelColor: 'rgba(196,168,240,0.85)',
    cardBorder: 'rgba(91,29,184,0.55)',
    cardBg: 'rgba(139,92,246,0.15)',
  },
  earth: {
    bg: 'rgba(45,125,111,0.15)',
    border: 'rgba(45,125,111,0.45)',
    headerColor: '#80D0C0',
    labelColor: 'rgba(128,208,192,0.85)',
    cardBorder: 'rgba(212,120,26,0.45)',
    cardBg: 'rgba(45,125,111,0.15)',
  },
};

/* ── Tribe data ── */
const tribeData: Record<Element, { name: string; subtitle: string; colors: string; illumination: string; texture: string; accessories: string }> = {
  fire: {
    name: 'Tribe of the Red Sun',
    subtitle: 'ELEMENT: FIRE / LE FEU',
    colors: 'Intense red, vibrant yellow, and burnt orange.',
    illumination: 'Red and orange-yellow LEDs with flamboyant luminous capes.',
    texture: 'Taffeta, satin, or bold sequins for a flamboyant, flickering effect.',
    accessories: 'Fiery tiaras, gold metal accents, and flamboyant flame-patterned scarves.',
  },
  water: {
    name: 'Tribe of the Ocean',
    subtitle: "ELEMENT: WATER / L'EAU",
    colors: 'Shades of blue, silver, and turquoise.',
    illumination: 'Blue and white LEDs, mermaid tiaras, and stylish illuminated lenses.',
    texture: 'Flowing satin or sparkling fabrics designed for a shimmering aquatic effect.',
    accessories: 'Natural shells, starfish, silver jewelry, and ethereal blue tulle fans.',
  },
  air: {
    name: 'Tribe of Sahara Winds',
    subtitle: "ELEMENT: AIR / L'AIR",
    colors: 'Pure white, rich cream, and ethereal pastel tones.',
    illumination: 'White LEDs, luminous scarves, and glowing feather-adorned tiaras.',
    texture: 'Chiffon, muslin, or organza to create an airy, weightless silhouette.',
    accessories: 'Crystal jewelry, feathers, floating hats, and light-up LED gloves.',
  },
  earth: {
    name: 'Tribe of Atlas Lands',
    subtitle: 'ELEMENT: EARTH / LA TERRE',
    colors: 'Organic green, deep brown, and sun-drenched ochre.',
    illumination: 'Warm yellow and orange LEDs with integrated luminous flowers.',
    texture: 'Cotton, linen, or corduroy mimicking the raw textures of the earth.',
    accessories: 'Dried flowers, feathers, wooden bracelets, and leather or jute belts.',
  },
};

/* ── Wear / Avoid data ── */
type WardrobeItem = { emoji: string; label: string };

const wardrobeData: Record<Element, { wear: WardrobeItem[]; avoid: WardrobeItem[] }> = {
  fire: {
    wear: [
      { emoji: '🔥', label: 'Bold Print Dress' },
      { emoji: '🪩', label: 'Metallic Top' },
      { emoji: '👢', label: 'Statement Boots' },
      { emoji: '💎', label: 'Choker Necklace' },
      { emoji: '✨', label: 'Sequin Skirt' },
      { emoji: '💄', label: 'Bold Red Lip' },
    ],
    avoid: [
      { emoji: '🧢', label: 'Plain Cap' },
      { emoji: '👖', label: 'Baggy Joggers' },
      { emoji: '👕', label: 'Blank White Tee' },
      { emoji: '🥿', label: 'Flat Beige Mules' },
      { emoji: '🚫', label: 'Zero Accessories' },
      { emoji: '🫥', label: 'Muted Tones' },
    ],
  },
  water: {
    wear: [
      { emoji: '👗', label: 'Flowy Maxi Dress' },
      { emoji: '🌊', label: 'Iridescent Set' },
      { emoji: '🐚', label: 'Ocean Jewelry' },
      { emoji: '👡', label: 'Strappy Sandals' },
      { emoji: '🩵', label: 'Sheer Layers' },
      { emoji: '💎', label: 'Crystal Bag' },
    ],
    avoid: [
      { emoji: '🧥', label: 'Heavy Leather' },
      { emoji: '👢', label: 'Chunky Dark Boots' },
      { emoji: '🕴️', label: 'Stiff Blazer' },
      { emoji: '👖', label: 'Thick Raw Denim' },
      { emoji: '🧶', label: 'Bulky Sweater' },
      { emoji: '⚙️', label: 'Matte Metals' },
    ],
  },
  air: {
    wear: [
      { emoji: '🌫️', label: 'Sheer Blouse' },
      { emoji: '💜', label: 'Violet Midi Skirt' },
      { emoji: '🪶', label: 'Feather Details' },
      { emoji: '👟', label: 'Light Sneakers' },
      { emoji: '🩱', label: 'Wide-Leg Pants' },
      { emoji: '✨', label: 'Delicate Chain' },
    ],
    avoid: [
      { emoji: '🖤', label: 'All-Black Look' },
      { emoji: '👔', label: 'Structured Blazer' },
      { emoji: '👖', label: 'Dark Heavy Denim' },
      { emoji: '👢', label: 'Platform Boots' },
      { emoji: '🔗', label: 'Chunky Chain' },
      { emoji: '🙅', label: 'Skin-Tight Dress' },
    ],
  },
  earth: {
    wear: [
      { emoji: '🌿', label: 'Linen Wide Pants' },
      { emoji: '🟤', label: 'Rust Wrap Dress' },
      { emoji: '🪵', label: 'Wood Accessories' },
      { emoji: '🥾', label: 'Ankle Boots' },
      { emoji: '🧶', label: 'Knit Layers' },
      { emoji: '💎', label: 'Stone Jewelry' },
    ],
    avoid: [
      { emoji: '🌈', label: 'Neon Colors' },
      { emoji: '🚫', label: 'Plastic Jewelry' },
      { emoji: '👠', label: 'Sky-High Heels' },
      { emoji: '🪩', label: 'Metallic Mini' },
      { emoji: '👕', label: 'Logo Hoodie' },
      { emoji: '🤢', label: 'Synthetic Fur' },
    ],
  },
};

/* ── Item Card ── */
function ItemCard({ item, type, delay, theme }: { item: WardrobeItem; type: 'wear' | 'avoid'; delay: number; theme: typeof wearTheme.fire }) {
  const isWear = type === 'wear';
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -5 }}
      style={{
        background: isWear ? theme.cardBg : 'rgba(239,68,68,0.12)',
        backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)',
        borderRadius: 12,
        border: `1.5px solid ${isWear ? theme.cardBorder : 'rgba(239,68,68,0.40)'}`,
        padding: '20px 12px 14px', cursor: 'default',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10,
        boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
      }}
    >
      <span style={{ fontSize: '2.4rem', lineHeight: 1 }}>{item.emoji}</span>
      <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.78rem', fontWeight: 600, color: '#FFFFFF', textAlign: 'center', lineHeight: 1.3, letterSpacing: '0.01em' }}>
        {item.label}
      </span>
    </motion.div>
  );
}

/* ── Wardrobe Panel ── */
function WardrobePanel({ type, items, baseDelay, el }: { type: 'wear' | 'avoid'; items: WardrobeItem[]; baseDelay: number; el: Element }) {
  const isWear = type === 'wear';
  const theme = wearTheme[el];
  return (
    <div style={{
      background: isWear ? theme.bg : 'rgba(239,68,68,0.11)',
      backdropFilter: 'blur(18px)', WebkitBackdropFilter: 'blur(18px)',
      borderRadius: 20,
      border: `1.5px solid ${isWear ? theme.border : 'rgba(239,68,68,0.32)'}`,
      padding: '28px 20px 24px', flex: 1, minWidth: 0,
      boxShadow: isWear ? `0 8px 32px ${theme.border}` : '0 8px 32px rgba(239,68,68,0.10)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
        {isWear
          ? <CheckCircle2 size={26} color={theme.headerColor} strokeWidth={2.5} />
          : <XCircle size={26} color="#F87171" strokeWidth={2.5} />
        }
        <div>
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.25rem', fontWeight: 700, color: '#FFFFFF', lineHeight: 1.2, margin: 0 }}>
            {isWear ? 'What to Wear' : 'What NOT to Wear'}
          </h2>
          <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.73rem', color: isWear ? theme.labelColor : 'rgba(248,113,113,0.85)', margin: 0, fontWeight: 500 }}>
            {isWear ? '6 approved picks' : '6 items to skip'}
          </p>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
        {items.map((item, i) => (
          <ItemCard key={i} item={item} type={type} delay={baseDelay + i * 0.07} theme={theme} />
        ))}
      </div>
    </div>
  );
}

/* ── Tribe Detail Section ── */
function TribeSection({ label, text, accentColor, delay }: { label: string; text: string; accentColor: string; delay: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay, duration: 0.45 }} style={{ marginBottom: 28 }}>
      <p style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.22em', textTransform: 'uppercase', color: accentColor, margin: '0 0 8px' }}>
        {label}
      </p>
      <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '1rem', color: 'rgba(255,255,255,0.88)', margin: 0, lineHeight: 1.65 }}>
        {text}
      </p>
    </motion.div>
  );
}

export function DressCode() {
  const { element } = useParams<{ element: Element }>();
  const navigate = useNavigate();
  const [showShareModal, setShowShareModal] = useState(false);
  const shareRef = useRef<HTMLDivElement>(null);

  if (!element || !elementData[element as Element]) {
    navigate('/');
    return null;
  }

  const data = elementData[element as Element];
  const el = element as Element;
  const wardrobe = wardrobeData[el];
  const tribe = tribeData[el];
  const accent = elementAccent[el];
  const emojiMap: Record<Element, string> = { fire: '🔥', water: '💧', air: '💨', earth: '🌿' };

  return (
    <>
      <div style={{ minHeight: '100vh', position: 'relative', display: 'flex', flexDirection: 'column' }}>

        {/* Background */}
        <img src={elementBg[el]} style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', objectFit: 'cover', zIndex: 0 }} />
        <div style={{ position: 'fixed', inset: 0, backgroundColor: elementOverlay[el], zIndex: 1 }} />

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0) 100%)', padding: '52px 24px 28px', position: 'relative', zIndex: 10 }}
        >
          <button
            onClick={() => navigate(-1)}
            style={{ background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', borderRadius: 50, width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', marginBottom: 28 }}
          >
            <ArrowLeft size={20} color="#fff" />
          </button>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.22em', textTransform: 'uppercase', color: accent, margin: '0 0 10px' }}
          >
            {tribe.subtitle}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '2.5rem', fontWeight: 900, color: '#F5F0E0', margin: '0 0 4px', lineHeight: 1.1 }}
          >
            {tribe.name}
          </motion.h1>
        </motion.div>

        {/* Main content */}
        <div style={{ flex: 1, padding: '8px 24px 160px', maxWidth: 1440, margin: '0 auto', width: '100%', position: 'relative', zIndex: 10, boxSizing: 'border-box' }}>

          <motion.div
            initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.3, duration: 0.5 }}
            style={{ height: 1, background: `linear-gradient(90deg, ${accent}80, transparent)`, marginBottom: 32, transformOrigin: 'left' }}
          />

          <TribeSection label="Colors" text={tribe.colors} accentColor={accent} delay={0.35} />

          {/* Color swatches */}
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.42 }}
            style={{ display: 'flex', gap: 10, marginBottom: 32, flexWrap: 'wrap' }}
          >
            {tribePalette[el].map((color, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.44 + i * 0.07, type: 'spring', stiffness: 260, damping: 18 }}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, backgroundColor: color.hex, border: '2px solid rgba(255,255,255,0.25)', boxShadow: `0 4px 14px ${color.hex}70` }} />
                <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.62rem', color: 'rgba(255,255,255,0.65)', textAlign: 'center', maxWidth: 52, lineHeight: 1.3 }}>
                  {color.name}
                </span>
              </motion.div>
            ))}
          </motion.div>

          <TribeSection label="Illumination" text={tribe.illumination} accentColor={accent} delay={0.45} />
          <TribeSection label="Texture"      text={tribe.texture}      accentColor={accent} delay={0.55} />
          <TribeSection label="Accessories"  text={tribe.accessories}  accentColor={accent} delay={0.65} />

          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
            style={{ height: 1, background: 'rgba(255,255,255,0.12)', marginBottom: 24 }}
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}
            className="flex flex-col md:flex-row"
            style={{ gap: 14 }}
          >
            <WardrobePanel type="wear"  items={wardrobe.wear}  baseDelay={0.85} el={el} />
            <WardrobePanel type="avoid" items={wardrobe.avoid} baseDelay={1.0}  el={el} />
          </motion.div>

          {/* Style DNA */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
            style={{ marginTop: 16 }}
          >
            <div style={{ background: 'rgba(255,255,255,0.10)', backdropFilter: 'blur(16px)', WebkitBackdropFilter: 'blur(16px)', borderRadius: 16, padding: '18px 20px', border: '1px solid rgba(255,255,255,0.18)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
                <Sparkles size={17} color="rgba(255,255,255,0.9)" />
                <span style={{ fontFamily: 'Poppins, sans-serif', fontSize: '0.93rem', fontWeight: 700, color: '#FFFFFF' }}>Your Style DNA</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {data.styleKeywords.map((kw, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1.15 + i * 0.04 }}
                    style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.76rem', fontWeight: 600, color: '#FFFFFF', background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.25)', borderRadius: 999, padding: '5px 13px', letterSpacing: '0.02em' }}
                  >
                    {kw}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Fixed CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }}
          style={{ position: 'fixed', bottom: 0, left: 0, right: 0, padding: '16px 20px 30px', background: 'linear-gradient(to top, rgba(0,0,0,0.88) 55%, transparent)', zIndex: 20 }}
        >
          <div style={{ maxWidth: 420, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button style={{ width: '100%', height: 54, background: '#FFFFFF', color: '#1A1A1A', border: 'none', borderRadius: 40, fontFamily: 'Poppins, sans-serif', fontSize: '0.88rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', cursor: 'pointer' }}>
              SAVE MY DRESS CODE
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              style={{ width: '100%', height: 48, background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', color: '#FFFFFF', border: '1.5px solid rgba(255,255,255,0.35)', borderRadius: 40, fontFamily: 'Poppins, sans-serif', fontSize: '0.88rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}
            >
              <Share2 size={16} />
              SHARE MY ELEMENT
            </button>
          </div>
        </motion.div>
      </div>

      {/* Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50, padding: '0 20px' }}
            onClick={() => setShowShareModal(false)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.92, opacity: 0 }}
              onClick={e => e.stopPropagation()}
              style={{ background: '#1A1A2E', borderRadius: 24, padding: 24, maxWidth: 360, width: '100%', position: 'relative', overflow: 'hidden' }}
              ref={shareRef}
            >
              <img src={elementBg[el]} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.18 }} />
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(26,26,46,0.75)' }} />
              <div style={{ position: 'relative', zIndex: 2 }}>
                <button onClick={() => setShowShareModal(false)} style={{ position: 'absolute', top: 0, right: 0, background: 'none', border: 'none', color: 'rgba(255,255,255,0.6)', cursor: 'pointer' }}>
                  <X size={24} />
                </button>
                <h3 style={{ fontFamily: 'Poppins, sans-serif', fontSize: '1.15rem', fontWeight: 700, color: '#fff', textAlign: 'center', marginBottom: 20 }}>
                  Share Your Element
                </h3>
                <div style={{ width: '100%', aspectRatio: '1', borderRadius: 16, marginBottom: 20, position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <img src={elementBg[el]} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
                  <div style={{ position: 'absolute', inset: 0, backgroundImage: elementHeaderGradient[el], opacity: 0.75 }} />
                  <div style={{ position: 'relative', zIndex: 2, textAlign: 'center', padding: '0 16px' }}>
                    <div style={{ fontSize: '3.5rem', marginBottom: 8 }}>{emojiMap[el]}</div>
                    <h2 style={{ fontFamily: 'Montserrat, sans-serif', fontSize: '1.5rem', fontWeight: 900, color: '#F5F0E0', margin: '0 0 4px', lineHeight: 1.2 }}>{tribe.name}</h2>
                    <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.75rem', color: 'rgba(255,255,255,0.75)', marginTop: 4, letterSpacing: '0.12em' }}>ELEMENTAL FESTIVAL QUIZ</p>
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 20 }}>
                  {[
                    { Icon: Instagram, color: data.colors.primary },
                    { Icon: Twitter,   color: data.colors.secondary },
                    { Icon: Facebook,  color: data.colors.tertiary },
                  ].map(({ Icon, color }, i) => (
                    <button key={i} style={{ width: 48, height: 48, borderRadius: '50%', background: `${color}30`, border: 'none', color, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Icon size={20} />
                    </button>
                  ))}
                </div>
                <button style={{ width: '100%', height: 48, borderRadius: 40, border: 'none', backgroundImage: elementHeaderGradient[el], color: '#fff', fontFamily: 'Poppins, sans-serif', fontSize: '0.85rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                  <Download size={16} />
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
