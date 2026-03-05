import React, { useEffect } from 'react';

export function TestApi() {
  useEffect(() => {
    const testBackend = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/ping');
        const data = await res.json();
        console.log('✅ Test réussi:', data);
      } catch (err) {
        console.error('❌ Test échoué:', err);
      }
    };
    testBackend();
  }, []);

  return <div style={{background: 'yellow', padding: '10px'}}>Test API - Voir console F12</div>;
}