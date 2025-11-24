import { useEffect, useState } from 'react';

const moods = ['Calm', 'Playful', 'Fierce', 'Hopeful', 'Reflective'] as const;

export const useMoodMeter = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % moods.length);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  return {
    currentMood: moods[index]
  };
};
