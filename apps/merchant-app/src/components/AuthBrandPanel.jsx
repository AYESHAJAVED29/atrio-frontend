import Logo from './Logo.jsx';
import useLanguage from '../i18n/useLanguage.js';

const FEATURES = [
  'Set up your store with AI assistance',
  'Cash on Delivery built in',
  'Manage your store from one dashboard',
];

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M1.33333 8L5.73333 12.4L14.6667 3.33333" stroke="currentColor"
        strokeWidth="2.66667" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// Right-hand brand panel, exactly as in the finalized Figma auth screens.
export default function AuthBrandPanel() {
  const { t } = useLanguage();
  return (
    <aside className="auth-brand" aria-label="About Atrio">
      <div className="auth-brand-logo"><Logo /></div>
      <div className="auth-brand-copy">
        <p className="auth-brand-heading">
          {t('Your store. Your brand. Online in minutes.')}
        </p>
        <ul className="auth-brand-features">
          {FEATURES.map((feature) => (
            <li key={feature}><CheckIcon /><span>{t(feature)}</span></li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
