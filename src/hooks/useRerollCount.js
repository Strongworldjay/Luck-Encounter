import { useState } from 'react';
import { readStorage, writeStorage } from '../utils/storage.js';

function savedRolls(key) {
  const value = readStorage(key, 0);
  return Number.isSafeInteger(value) && value >= 0 ? value : 0;
}

export function useRerollCount(key) {
  const [rolls, setRolls] = useState(() => savedRolls(key));

  function recordRoll() {
    const next = Math.min(Number.MAX_SAFE_INTEGER, Math.max(rolls, savedRolls(key)) + 1);
    writeStorage(key, next);
    setRolls(next);
  }

  return { rerolls: Math.max(0, rolls - 1), recordRoll };
}
