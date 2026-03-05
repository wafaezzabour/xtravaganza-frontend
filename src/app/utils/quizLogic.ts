// src/utils/quizLogic.ts (ou là où se trouve ton fichier)

// Importer les types depuis ton fichier de données
import { Element } from '../data/quiz';

// Configuration de l'API
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

/**
 * Calcule l'élément dominant à partir des réponses (version locale)
 * Gardée au cas où, mais tu n'en auras probablement plus besoin
 */
export function calculateElement(answers: Element[]): Element {
  const counts: Record<Element, number> = {
    fire: 0,
    water: 0,
    air: 0,
    earth: 0,
  };

  answers.forEach(answer => {
    counts[answer]++;
  });

  let maxCount = 0;
  let dominantElement: Element = 'fire';

  (Object.keys(counts) as Element[]).forEach(element => {
    if (counts[element] > maxCount) {
      maxCount = counts[element];
      dominantElement = element;
    }
  });

  return dominantElement;
}

/**
 * Récupère les questions depuis le backend
 */
export async function fetchQuestions() {
  try {
    const response = await fetch(`${API_URL}/api/questions`);
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data.questions; // Le backend retourne { success, total, questions }
  } catch (error) {
    console.error('❌ Erreur chargement questions:', error);
    throw error;
  }
}

/**
 * Envoie les réponses au backend et récupère le résultat
 * @param answers - Tableau des réponses (ex: ["A", "B", "C", "A", ...])
 */
export async function submitAnswers(answers: string[]) {
  try {
    const response = await fetch(`${API_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        answers: answers,  // Le backend attend des lettres (A, B, C, D)
        // userName: "Optional" // Tu peux ajouter un nom si tu veux
      }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Erreur lors de la soumission');
    }

    const data = await response.json();
    
    // Transformer la réponse du backend en format attendu par ton frontend
    return {
      element: data.tribe.toLowerCase() as Element, // "Water" → "water"
      details: data.details,
      redirectUrl: data.redirectUrl
    };
  } catch (error) {
    console.error('❌ Erreur soumission:', error);
    throw error;
  }
}

/**
 * Version simplifiée pour tester rapidement
 */
export async function testBackendConnection() {
  try {
    const response = await fetch(`${API_URL}/api/ping`);
    const data = await response.json();
    console.log('✅ Backend connecté:', data);
    return true;
  } catch (error) {
    console.error('❌ Backend non joignable:', error);
    return false;
  }
}