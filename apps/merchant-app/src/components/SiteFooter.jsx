import { Link } from 'react-router-dom';
import Logo from './Logo.jsx';
import useLanguage from '../i18n/useLanguage.js';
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

// Only Sprint 1 pages are links. The other entries stay as designed.
const LINK_TARGETS = {
  'Create your store': '/register',
  'Log in': '/login',
  'Privacy Policy': '/privacy',
  'Terms and Conditions': '/terms',
};

// Multi-column footer from the Figma Auth screens design.
export default function SiteFooter() {
  const { t, dir } = useLanguage();
  return (
    <footer className="site-footer" dir={dir}>
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <Link className="site-logo" to="/login" aria-label="Atrio home">
            <Logo />
          </Link>
          <div className="site-socials">
            <img src={youtubeIcon} alt="" width="19" height="19" />
            <img src={instagramIcon} alt="" width="18" height="18" />
            <img src={tiktokIcon} alt="" width="18" height="18" />
          </div>
        </div>
        <div className="site-footer-columns">
          {COLUMNS.map((column) => (
            <div key={column.heading} className="site-footer-column">
              <h2>{t(column.heading)}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link}>
                    {LINK_TARGETS[link] ? (
                      <Link to={LINK_TARGETS[link]}>{t(link)}</Link>
                    ) : (
                      <span aria-disabled="true">{t(link)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="site-footer-bottom">
          <p>{t('© 2026 ATRIO.PK. All rights reserved.')}</p>
          <p>
            {dir === 'rtl' ? (
              <>
                جاری رکھ کر آپ Atrio کی <Link to="/terms">سروس کی شرائط</Link> اور{' '}
                <Link to="/privacy">رازداری کی پالیسی</Link> سے اتفاق کرتے ہیں۔
              </>
            ) : (
              <>
                By continuing, you agree to Atrio&apos;s{' '}
                <Link to="/terms">Terms of Service</Link> and{' '}
                <Link to="/privacy">Privacy Policy</Link>.
              </>
            )}
          </p>
        </div>
      </div>
    </footer>
  );
}
