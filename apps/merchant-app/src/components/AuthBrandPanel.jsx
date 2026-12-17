import logoMark from '../assets/atrio-logo-mark.svg';
import checkIcon from '../assets/check-icon.svg';

const FEATURES = [
  'Generate your complete store from a single prompt',
  'Cash on Delivery built in',
  'Your own custom subdomain',
];

// Right-hand brand panel from the Figma Auth screens design.
export default function AuthBrandPanel() {
  return (
    <aside className="auth-brand" aria-label="About Atrio">
      <div className="auth-brand-logo">
        <img src={logoMark} alt="" width="29" height="24" />
        <span>Atrio</span>
      </div>
      <div className="auth-brand-copy">
        <p className="auth-brand-heading">
          Your store. Your brand. Online in minutes.
        </p>
        <ul className="auth-brand-features">
          {FEATURES.map((feature) => (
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
