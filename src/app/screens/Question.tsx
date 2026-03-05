import { useState, useEffect } from 'react';
import { fetchQuestions } from '../../services/api';
import { useNavigate, useParams } from 'react-router';
import { motion } from 'motion/react';
import { GlassmorphicCard } from '../components/GlassmorphicCard';
import { ElementOrb } from '../components/ElementOrb';
import { FireParticles }  from '../components/FireParticles';
import { WaterParticles } from '../components/WaterParticles';
import { AirParticles }   from '../components/AirParticles';
import { EarthParticles } from '../components/EarthParticles';
import { Element, questions as localQuestions } from '../data/quiz';

import bgFire  from '../../assets/bg-fire.png';
import bgWater from '../../assets/bg-water.png';
import bgAir   from '../../assets/bg-air.png';
import bgEarth from '../../assets/bg-earth.png';

// Définir le type pour une question telle que renvoyée depuis l'API
interface BackendQuestion {
  id: number;
  text: string;
  options: {
    id: string;   // A, B, C, D
    text: string;
  }[];
}

// forme utilisée par l'UI (chaque option contient l'élément associé)
interface Question {
  id: number;
  text: string;
  options: {
    id: string;
    text: string;
    element: Element;
  }[];
}

const elementBg: Record<Element, string> = {
  fire:  bgFire,
  water: bgWater,
  air:   bgAir,
  earth: bgEarth,
};

const elementOverlay: Record<Element, string> = {
  fire:  'rgba(28,4,14,0.58)',
  water: 'rgba(0,16,28,0.55)',
  air:   'rgba(10,2,34,0.56)',
  earth: 'rgba(0,18,14,0.55)',
};

export function Question() {
  const navigate = useNavigate();
  const { questionId } = useParams();
  const currentQuestionIndex = parseInt(questionId || '1') - 1;
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Element[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to convert answer letter (A-D) to element string
  function letterToElement(letter: string): Element {
    switch (letter.toUpperCase()) {
      case 'A':
        return 'water';
      case 'B':
        return 'earth';
      case 'C':
        return 'air';
      case 'D':
        return 'fire';
      default:
        return 'water';
    }
  }

  // Charger les questions depuis l'API et réordonner la forme
  useEffect(() => {
    fetchQuestions()
      .then((data: BackendQuestion[]) => {
        console.log('✅ Questions chargées depuis l’API:', data);
        const mapped: Question[] = data.map((q) => ({
          id: q.id,
          text: q.text,
          options: q.options.map((opt) => ({
            ...opt,
            element: letterToElement(opt.id),
          })),
        }));
        setQuestions(mapped);
        setLoading(false);
      })
      .catch((err) => {
        console.error('❌ Erreur chargement questions, utilisation locale:', err);
        // fallback to built-in list; map to the same shape used by the UI
        const mapped: Question[] = localQuestions.map((q) => ({
          id: q.id,
          text: q.text,
          options: q.answers.map((ans, idx) => ({
            id: String.fromCharCode(65 + idx),
            text: ans.text,
            element: ans.element,
          })),
        }));
        setQuestions(mapped);
        setLoading(false);
      });
  }, []);

  // Charger les réponses sauvegardées
  useEffect(() => {
    const saved = localStorage.getItem('quizAnswers');
    if (saved) {
      setAnswers(JSON.parse(saved));
    }
  }, []);

  // simple full-screen placeholder components with dark bg for visibility
  const BusyScreen = ({ message }: { message: string }) => (
    <div className="min-h-screen flex items-center justify-center" style={{ background: '#0D0014' }}>
      <div className="text-white">{message}</div>
    </div>
  );

  if (loading) {
    return <BusyScreen message="Chargement des questions..." />;
  }

  if (!questions.length) {
    return <BusyScreen message="Erreur de chargement des questions" />;
  }

  // guard index range after loading
  if (currentQuestionIndex < 0 || currentQuestionIndex >= questions.length) {
    return <BusyScreen message="Question invalide" />;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const elements: Element[] = ['fire', 'water', 'air', 'earth'];
  const questionElement = elements[currentQuestionIndex % 4];

  const handleAnswer = (element: Element) => {
    // ensure answers array is long enough
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = element;
    setAnswers(newAnswers);
    localStorage.setItem('quizAnswers', JSON.stringify(newAnswers));

    if (currentQuestionIndex < questions.length - 1) {
      setTimeout(() => navigate(`/question/${currentQuestionIndex + 2}`), 300);
    } else {
      setTimeout(() => navigate('/calculating'), 300);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      navigate(`/question/${currentQuestionIndex}`);
    } else {
      navigate('/');
    }
  };

  return (
    <div className="min-h-screen flex flex-col px-4 py-8 relative overflow-hidden">
      {/* Element-specific background image */}
      <motion.img
        key={questionElement}
        src={elementBg[questionElement]}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ zIndex: 0 }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      />
      
      {/* Dark overlay for readability */}
      <div
        className="absolute inset-0"
        style={{ zIndex: 1, backgroundColor: elementOverlay[questionElement] }}
      />

      {/* Particle systems */}
      <div style={{ zIndex: 2 }}>
        {questionElement === 'fire'  && <FireParticles  intensity="medium" />}
        {questionElement === 'water' && <WaterParticles intensity="medium" />}
        {questionElement === 'air'   && <AirParticles   intensity="medium" />}
        {questionElement === 'earth' && <EarthParticles intensity="medium" />}
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
        style={{ position: 'relative', zIndex: 10, marginBottom: '6.5rem' }}
      >
        <p className="text-white/80 text-sm mb-4 mt-40" style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}>
          Question {currentQuestion.id} of {questions.length}
        </p>

        {/* Element orbs */}
        <div className="flex justify-center gap-6">
          {elements.map((element, index) => (
            <ElementOrb
              key={element}
              element={element}
              isActive={index === currentQuestionIndex % 4}
              size={index === currentQuestionIndex % 4 ? 70 : 50}
            />
          ))}
        </div>

        <h2
          className="text-white text-2xl px-4"
          style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900 }}
        >
          {currentQuestion.text}
        </h2>
      </motion.div>

      {/* Answers */}
      <div className="flex flex-col gap-3 max-w-md mx-auto w-full" style={{ position: 'relative', zIndex: 10 }}>
        {currentQuestion.options.map((option, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(option.element)}
              className="w-full"
            >
              <GlassmorphicCard className="p-4 min-h-[64px] flex items-center gap-4 hover:bg-white/10 transition-all">
                <span
                  className="text-white/60 w-7 h-7 flex items-center justify-center rounded-full border border-white/30 shrink-0"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 900, fontSize: '0.85rem' }}
                >
                  {String.fromCharCode(65 + index)}
                </span>
                <span
                  className="text-white text-base text-left"
                  style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 400 }}
                >
                  {option.text}
                </span>
              </GlassmorphicCard>
            </motion.button>
          </motion.div>
        ))}
      </div>

      {/* Back button - inline on mobile */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={handleBack}
        className="md:hidden text-black font-semibold text-sm mt-8 px-8 h-11"
        style={{ fontFamily: 'Montserrat, sans-serif', position: 'relative', zIndex: 100, background: '#FFFFFF', borderRadius: 40 }}
      >
        ← Back
      </motion.button>

      {/* Back button - fixed bottom-left on desktop */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={handleBack}
        className="hidden md:block text-black font-semibold text-sm px-8 h-11"
        style={{ fontFamily: 'Montserrat, sans-serif', position: 'fixed', bottom: '2rem', left: '2rem', zIndex: 100, background: '#FFFFFF', borderRadius: 40 }}
      >
        ← Back
      </motion.button>
    </div>
  );
}