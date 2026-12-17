import logoMark from '../assets/atrio-logo-mark.svg';
import checkIcon from '../assets/check-icon.svg';

const FEATURES = [
  'Generate your complete store from a single prompt',
  'Cash on Delivery built in',
  'Your own custom subdomain',
];

const SECURE_FEATURES = [
  'Encrypted one-time password recovery links',
  'Instant access restoration to your dashboard',
  '24/7 merchant support at support@atrio.pk',
];

// Right-hand brand panel from the Figma Auth screens design.
export default function AuthBrandPanel({ variant }) {
  const secure = variant === 'secure';
  return (
    <aside className="auth-brand" aria-label="About Atrio">
      <div className="auth-brand-logo">
        <img src={logoMark} alt="" width="29" height="24" />
        <span>Atrio</span>
      </div>
      <div className="auth-brand-copy">
        {secure && <p className="auth-eyebrow">SECURE ACCESS</p>}
        <p className="auth-brand-heading">
          {secure
            ? 'Keep your storefront and customer orders protected.'
            : 'Your store. Your brand. Online in minutes.'}
        </p>
        <ul className="auth-brand-features">
          {(secure ? SECURE_FEATURES : FEATURES).map((feature) => (
            <li key={feature}>
              <img src={checkIcon} alt="" width="16" height="16" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className="auth-eyebrow auth-brand-footer">ATRIO.PK</p>
    </aside>
  );
}
