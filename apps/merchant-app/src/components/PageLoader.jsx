import { useEffect, useState } from 'react';
import useTheme from '../hooks/useTheme.js';
import useLanguage from '../i18n/useLanguage.js';
import Logo from './Logo.jsx';
import './PageLoader.css';

// Blank screen with the Atrio loading bar, from the Figma "Loading page" frames.
// The bar waits a moment so that it does not flash on a fast connection.
const DELAY_MS = 300;

export default function PageLoader() {
  const { theme } = useTheme();
  const { t, dir } = useLanguage();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="page-loader" data-theme={theme} dir={dir}>
      {visible && (
        <div className="page-loader-bar" role="progressbar" aria-label={t('Loading')}>
          <div className="page-loader-runner">
            <span className="page-loader-mark" aria-hidden="true">
              <Logo width={18} height={15} />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
