import { useEffect, useState } from 'react';

// Dark is the default theme; choice is saved and shared across screens.
export default function useTheme() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('atrio_admin_theme') || 'dark'
  );
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    localStorage.setItem('atrio_admin_theme', theme);
  }, [theme]);
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))];
}
