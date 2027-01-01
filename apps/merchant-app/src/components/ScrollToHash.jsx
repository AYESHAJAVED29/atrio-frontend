import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Brings the section named in the address into view, and starts other pages at the top.
export default function ScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const target = hash && document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
      else window.scrollTo(0, 0);
    }, 0);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);
  return null;
}
