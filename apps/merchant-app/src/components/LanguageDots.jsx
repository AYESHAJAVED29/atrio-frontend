import { useEffect, useRef, useState } from 'react';

// Three vertical dots (language switcher) as approved in Figma.
// Clicking opens a small dropdown: English / Urdu.
export default function LanguageDots({ thin = false }) {
  const [open, setOpen] = useState(false);
  const [language, setLanguage] = useState(() => {
    try { return window.localStorage.getItem('atrio-language') || 'en'; }
    catch { return 'en'; }
  });
  const wrapRef = useRef(null);

  useEffect(() => {
    function onClick(e) {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  function choose(lang) {
    setLanguage(lang);
    setOpen(false);
    try { window.localStorage.setItem('atrio-language', lang); } catch { /* ignore */ }
    document.documentElement.lang = lang === 'ur' ? 'ur' : 'en';
  }

  return (
    <span className="language-dots-wrap" ref={wrapRef}>
      <button
        type="button"
        className={`language-dots${thin ? ' language-dots-thin' : ''}`}
        aria-label="Change language"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span /><span /><span />
      </button>
      {open && (
        <span className="language-menu" role="menu">
          <p>LANGUAGE</p>
          <button type="button" role="menuitem" onClick={() => choose('en')}>
            English {language === 'en' ? <small>✓</small> : <small>EN</small>}
          </button>
          <button type="button" role="menuitem" onClick={() => choose('ur')}>
            اردو {language === 'ur' ? <small>✓</small> : <small>UR</small>}
          </button>
        </span>
      )}
    </span>
  );
}
