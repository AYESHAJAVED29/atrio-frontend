import { useSyncExternalStore } from 'react';
import UR from './ur.js';

const KEY = 'atrio-language';
const listeners = new Set();

function read() {
  try {
    return window.localStorage.getItem(KEY) === 'ur' ? 'ur' : 'en';
  } catch {
    return 'en';
  }
}

let current = read();
document.documentElement.lang = current;

export function setLanguage(language) {
  current = language === 'ur' ? 'ur' : 'en';
  try {
    window.localStorage.setItem(KEY, current);
  } catch {
    // Storage can be unavailable; the choice then lasts for this visit.
  }
  document.documentElement.lang = current;
  listeners.forEach((notify) => notify());
}

const subscribe = (listener) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

// t() takes the English text and returns it in the chosen language. Text with no
// translation is shown in English.
export default function useLanguage() {
  const language = useSyncExternalStore(subscribe, () => current);
  const t = (text) => (language === 'ur' && UR[text]) || text;
  return { language, dir: language === 'ur' ? 'rtl' : 'ltr', t };
}
