import { Element } from './app/data/quiz';

// base URL for API; set with VITE_API_URL in your .env (e.g. http://localhost:4000)
const BASE = import.meta.env.VITE_API_URL || '';

export interface QuizResult {
  element: Element;
  answers: Element[];
  // add other fields returned by your backend if any (id, timestamp, etc.)
}

/**
 * Submit quiz answers to the backend. The server should calculate the element (or
 * accept the one provided) and return whatever metadata you need for the
 * results screen.
 */
export async function postQuizResult(answers: Element[]): Promise<QuizResult> {
  const res = await fetch(`${BASE}/quiz`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ answers }),
  });
  if (!res.ok) {
    throw new Error(`Failed to post quiz result: ${res.status}`);
  }
  return res.json();
}

/**
 * Optionally load the question list from the server instead of the hardcoded
 * array. This example shows how you might fetch remote data when the app
 * initializes.
 */
export async function getQuestions(): Promise<any> {
  const res = await fetch(`${BASE}/questions`);
  if (!res.ok) throw new Error('Failed to load questions');
  return res.json();
}
