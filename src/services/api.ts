// src/services/api.ts
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export interface Question {
  id: number;
  text: string;
  options: {
    id: string;
    text: string;
  }[];
}

export interface QuizResult {
  success: boolean;
  tribe: string;
  details: {
    name: string;
    title: string;
    description: string;
    colors: {
      primary: string;
      secondary: string;
    };
  };
  redirectUrl: string;
}

export async function fetchQuestions(): Promise<Question[]> {
  try {
    const response = await fetch(`${API_URL}/api/questions`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data.questions;
  } catch (error) {
    console.error('❌ Erreur chargement questions:', error);
    throw error;
  }
}

export async function submitAnswers(
  answers: string[],
  elements?: string[] // human-readable element names, optional
): Promise<QuizResult> {
  try {
    const body: any = { answers };
    if (elements) body.elements = elements;

    console.log('📤 Sending quiz payload to backend', body);

    const response = await fetch(`${API_URL}/api/quiz/submit`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.error || 'Erreur lors de la soumission');
    }

    const data = await response.json();
    console.log('📥 Quiz submission response', data);
    return data;
  } catch (error) {
    console.error('❌ Erreur soumission:', error);
    throw error;
  }
}

// Pour tester rapidement
export async function testConnection() {
  try {
    const response = await fetch(`${API_URL}/api/ping`);
    const data = await response.json();
    console.log('✅ Connexion OK:', data);
    return true;
  } catch (error) {
    console.error('❌ Connexion échouée:', error);
    return false;
  }
}