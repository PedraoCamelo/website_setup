'use client';

import { useState, type KeyboardEvent } from 'react';
import { useRouter } from 'next/navigation';

export default function Home() {
  const [input, setInput] = useState('');
  const [error, setError] = useState('');
  const router = useRouter();

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      const word = input.trim().toLowerCase();
      if (!word) {
        setError('Nenhum destino para "".');
        return;
      }

      setError('');
      router.push(`/${word}`);
    }
  };

  return (
    <main style={{
      background: '#0a0a0a', height: '100vh', display: 'flex',
      justifyContent: 'center', alignItems: 'center', fontFamily: 'monospace'
    }}>
      <div style={{ textAlign: 'center' }}>
        <div style={{ color: '#0f0', fontSize: '1.5rem', marginBottom: '1rem' }}>
          Digite um destino:
        </div>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder=""
          autoFocus
          style={{
            background: 'transparent', border: 'none',
            borderBottom: '2px solid #0f0', color: '#0f0',
            fontSize: '1.5rem', textAlign: 'center', outline: 'none',
            width: '300px', caretColor: '#0f0'
          }}
        />
      </div>
    </main>
  );
}