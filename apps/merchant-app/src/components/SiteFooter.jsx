import { Link } from 'react-router-dom';
import logoMark from '../assets/atrio-logo-mark.svg';
import youtubeIcon from '../assets/youtube-icon.svg';
import instagramIcon from '../assets/instagram-icon.svg';
import tiktokIcon from '../assets/tiktok-icon.svg';

const COLUMNS = [
  {
    heading: 'Product',
    links: ['Features', 'Pricing', 'Stores on Atrio'],
  },
  {
    heading: 'Resources',
    links: ['Blog', 'Changelog', 'Guides', 'Help'],
  },
  {
    heading: 'Company',
    links: ['About', 'Contact', 'Create your store', 'Log in'],
  },
  {
    heading: 'Legal',
    links: [
      'Privacy Policy',
      'Terms and Conditions',
      'Refund Policy',
      'Shipping Policy',
      'Contact details',
      'Delete your data',
    ],
  },
];

function footerHref(link) {
  if (link === 'Log in') return '/login';
  if (link === 'Create your store') return '/register';
  return `#${link.toLowerCase().replaceAll(' ', '-')}`;
}

// Multi-column footer from the Figma Auth screens design.
export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <Link className="site-logo" to="/login" aria-label="Atrio home">
            <img src={logoMark} alt="" width="32" height="26" />
            <span>Atrio</span>
          </Link>
          <div className="site-socials">
            <a href="#youtube" aria-label="Atrio on YouTube">
              <img src={youtubeIcon} alt="" width="19" height="19" />
            </a>
            <a href="#instagram" aria-label="Atrio on Instagram">
              <img src={instagramIcon} alt="" width="18" height="18" />
            </a>
            <a href="#tiktok" aria-label="Atrio on TikTok">
              <img src={tiktokIcon} alt="" width="18" height="18" />
            </a>
          </div>
        </div>
        <div className="site-footer-columns">
          {COLUMNS.map((column) => (
            <div key={column.heading} className="site-footer-column">
              <h2>{column.heading}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    {link === 'Log in' || link === 'Create your store' ? (
                      <Link to={footerHref(link)}>{link}</Link>
                    ) : (
                      <a href={footerHref(link)}>{link}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer-bottom">
          <p>© 2026 ATRIO.PK. All rights reserved.</p>
          <p>
            By continuing, you agree to Atrio&apos;s{' '}
            <a href="#terms-of-service">Terms of Service</a> and{' '}
            <a href="#privacy-policy">Privacy Policy</a>.
          </p>
        </div>
      </div>
    </footer>
  );
}
