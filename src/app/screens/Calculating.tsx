import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'motion/react';
import { ElementOrb } from '../components/ElementOrb';
import { Element } from '../data/quiz';
import { calculateElement } from '../utils/quizLogic';
import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';
import { submitAnswers } from '../../services/api';

const BG_IMAGES = [bgFire, bgWater, bgAir, bgEarth];

export function Calculating() {
  const navigate = useNavigate();
  const [winningElement, setWinningElement] = useState<Element | null>(null);
  const [bgIndex, setBgIndex] = useState(0);
  const [submissionDone, setSubmissionDone] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('quizAnswers');
    if (!stored) {
      navigate('/');
      return;
    }
    
    const answers: Element[] = JSON.parse(stored);
    
    // Convert Element[] to string[] (A, B, C, D format for backend)
    const answerLetters = answers.map(answer => {
      switch(answer) {
        case 'fire': return 'D';
        case 'water': return 'A';
        case 'air': return 'C';
        case 'earth': return 'B';
        default: return 'A';
      }
    });

    // Submit to backend (this effect only runs once)
    submitAnswers(answerLetters, answers)
      .then(result => {
        console.log('✅ Quiz soumis avec succès:', result);
        setSubmissionDone(true);

        const backendElement = (result.tribe || answerLetters[0]).toLowerCase() as Element;
        setWinningElement(backendElement);
        setTimeout(() => navigate(`/results/${backendElement}`), 3500);
      })
      .catch(err => {
        console.error('❌ Erreur soumission quiz:', err);
        import('sonner').then(({ toast }) => {
          toast && toast.error && toast.error('Impossible d\u2019envoyer le quiz au serveur');
        }).catch(() => {});

        const element = calculateElement(answers);
        setWinningElement(element);
        setTimeout(() => navigate(`/results/${element}`), 3500);
      });

    // Local calculation for immediate display
    const element = calculateElement(answers);
    setTimeout(() => {
      if (!winningElement) {
        setWinningElement(element);
      }
    }, 1500);

  }, [navigate]);

  useEffect(() => {
    const iv = setInterval(() => setBgIndex((i) => (i + 1) % 4), 700);
    return () => clearInterval(iv);
  }, []);

  const elements: Element[] = ['fire', 'water', 'air', 'earth'];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
      {/* Cycling background */}
      <AnimatePresence mode="wait">
        <motion.img
          key={bgIndex}
          src={BG_IMAGES[bgIndex]}
          className="absolute inset-0 w-full h-full object-cover"
          style={{ zIndex: 0 }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-black/65" style={{ zIndex: 1 }} />

      {/* Sparkle particles */}
      <div className="absolute inset-0" style={{ zIndex: 2 }}>
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{ left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
            animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      {/* Orbiting elements */}
      <div className="relative mb-8" style={{ zIndex: 10, width: 340, height: 340 }}>
        {elements.map((element, index) => {
          const angle = (index * 90 * Math.PI) / 180;
          const radius = 130;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;
          return (
            <motion.div
              key={element}
              className="absolute"
              style={{ left: '50%', top: '50%' }}
              animate={{
                x: [x, x * 1.15, x],
                y: [y, y * 1.15, y],
                scale: winningElement === element ? [1, 1.8, 1.8] : 1,
                opacity: winningElement && winningElement !== element ? 0.2 : 1,
              }}
              transition={{ duration: 2, repeat: winningElement ? 0 : Infinity }}
            >
              <div style={{ transform: 'translate(-50%, -50%)' }}>
                <ElementOrb
                  element={element}
                  isActive={winningElement === element}
                  size={winningElement === element ? 100 : 75}
                />
              </div>
            </motion.div>
          );
        })}
        <motion.div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="rounded-full bg-white/10 blur-3xl" style={{ width: 200, height: 200 }} />
        </motion.div>
      </div>

      <motion.p
        className="text-white text-2xl text-center"
        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, position: 'relative', zIndex: 10 }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Your element is...
      </motion.p>

      {winningElement && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none" style={{ zIndex: 3 }}>
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full border-2 border-white/20"
              initial={{ width: 0, height: 0, opacity: 1 }}
              animate={{ width: 600, height: 600, opacity: 0 }}
              transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
            />
          ))}
        </div>
      )}
    </div>
  );
}