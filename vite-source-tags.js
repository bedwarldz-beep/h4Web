import { useState, useEffect } from 'react';

// Legacy keys migration
const KEY_MIGRATIONS: Record<string, string> = {
  'iiMo_creators': 'iiMooH4_creators',
  'iiMo_rules': 'iiMooH4_rules',
  'iimo_creators': 'iiMooH4_creators',
  'iimo_rules': 'iiMooH4_rules',
  'creators': 'iiMooH4_creators',
  'rules': 'iiMooH4_rules',
};

function migrateAndRead<T>(key: string, initialValue: T): T {
  try {
    // 1) Try current key first — ALWAYS prefer saved data
    const stored = localStorage.getItem(key);
    if (stored !== null) {
      const parsed = JSON.parse(stored) as T;

      // If both are objects (not arrays), merge defaults INTO saved
      // so new fields get defaults but old data is never lost
      if (
        parsed !== null &&
        typeof parsed === 'object' &&
        !Array.isArray(parsed) &&
        initialValue !== null &&
        typeof initialValue === 'object' &&
        !Array.isArray(initialValue)
      ) {
        return { ...(initialValue as object), ...(parsed as object) } as T;
      }

      return parsed;
    }

    // 2) Try legacy keys
    for (const [oldKey, newKey] of Object.entries(KEY_MIGRATIONS)) {
      if (newKey === key) {
        const old = localStorage.getItem(oldKey);
        if (old !== null) {
          localStorage.setItem(key, old);
          localStorage.removeItem(oldKey);
          return JSON.parse(old) as T;
        }
      }
    }

    // 3) Nothing saved — use initial value
    return initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => migrateAndRead(key, initialValue));

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // quota exceeded or private mode
    }
  }, [key, value]);

  return [value, setValue] as const;
}
