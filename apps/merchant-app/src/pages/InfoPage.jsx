import useTheme from '../hooks/useTheme.js';
import { Link } from 'react-router-dom';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import INFO_PAGES from './infoContent.js';
import './AuthPages.css';
import './InfoPage.css';

// Terms and privacy pages. The text lives in infoContent.js.
export default function InfoPage({ page }) {
  const { theme, toggleTheme } = useTheme();
  const content = INFO_PAGES[page];
  return (
    <div className="auth-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="info-main">
        <article className="info-article" lang="en" dir="ltr">
          <h1>{content.title}</h1>
          {content.note && <p className="info-note">{content.note}</p>}
          {content.sections.map(([heading, text]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <p>{text}</p>
            </section>
          ))}
          <p>
            <Link to="/login">Back to log in</Link>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
