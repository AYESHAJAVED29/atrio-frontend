import { Link } from 'react-router-dom';
import useTheme from '../../hooks/useTheme.js';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import '../AuthPages.css';
import './about-help.css';

const PROMISES = [
  {
    number: '01',
    title: 'Your language comes first',
    text: 'Urdu, Roman Urdu and English are all welcome here. Nobody should have to translate their business before they are allowed to start it.',
  },
  {
    number: '02',
    title: 'You make the final call',
    text: 'Atrio can suggest, but you decide. If we are unsure about something, we would rather ask you than guess on your behalf.',
  },
  {
    number: '03',
    title: 'What is yours stays yours',
    text: 'Your products, your customers and your shop’s look belong to you. You can take them with you or remove them whenever you choose, and your voice is never kept.',
  },
  {
    number: '04',
    title: 'We are honest about AI',
    text: 'AI can make mistakes. So we mark what it writes, show you everything before it goes live, and say “I don’t know” when that is the truth.',
  },
  {
    number: '05',
    title: 'Respect for every owner',
    text: 'Whether someone reads easily or not at all, they run a business and know it better than anyone. We design for dignity, never for pity.',
  },
];

const AUDIENCES = [
  {
    title: 'Small shop owners',
    text: 'People who run a business they are proud of and want a proper place for it online, without needing to learn a new craft first.',
  },
  {
    title: 'Sellers who want their own name',
    text: 'Those who are ready to step out from behind a marketplace and let customers find them, under their own brand.',
  },
  {
    title: 'The customers who buy from them',
    text: 'Shoppers deserve a store that feels clear, trustworthy and easy, whichever language they are most comfortable in.',
  },
];

const JOURNEY = [
  {
    label: 'Today',
    text: 'Building and testing Atrio alongside real shop owners, and learning something new from every conversation.',
  },
  {
    label: 'Next',
    text: 'Welcoming more sellers as we grow, and shaping Atrio around what they tell us they need.',
  },
  {
    label: 'Later',
    text: 'Reaching further: more ways to help businesses grow, and support for those who build stores for others.',
  },
];

function IconBadge() {
  return (
    <span className="mkt-icon-badge" aria-hidden="true">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 6 9 17l-5-5" />
      </svg>
    </span>
  );
}

// Figma About screen (node 12:2) — exact text from the design.
export default function AboutPage() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="mkt-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="mkt-main">
        <section className="mkt-hero">
          <h1 className="mkt-hero-title">
            Everyone with something to sell deserves a shop of their own.
          </h1>
          <p className="mkt-hero-text">
            Atrio is a Pakistani online store builder that listens. You tell it
            about your business in the language you speak, and it helps you
            take that business online.
          </p>
        </section>

        <section className="mkt-section mkt-split">
          <div>
            <p className="mkt-eyebrow">WHY WE STARTED</p>
            <h2 className="mkt-heading">Plenty of tools. Too little guidance.</h2>
          </div>
          <div className="mkt-split-text">
            <p className="mkt-body">
              Across Pakistan, talented people run businesses that their
              customers love. Yet when it is time to go online, many are left
              standing at the door. Websites speak English, setting one up asks
              for technical know-how, and hiring someone to do it costs money a
              small business may not have to spare.
            </p>
            <p className="mkt-body">
              We started Atrio because we noticed the real gap was never a lack
              of tools. There are plenty of those. What was missing was
              patience, plain words, and a guide who speaks the way you do. So
              that is what we set out to build.
            </p>
            <p className="mkt-quote">
              Starting a business online should feel like a conversation, not
              an exam.
            </p>
          </div>
        </section>

        <section className="mkt-section mkt-grid-2">
          <article className="mkt-card">
            <IconBadge />
            <p className="mkt-eyebrow">OUR MISSION</p>
            <p className="mkt-body">
              To help people in Pakistan start and run an online business in
              their own language, with confidence.
            </p>
          </article>
          <article className="mkt-card">
            <IconBadge />
            <p className="mkt-eyebrow">OUR VISION</p>
            <p className="mkt-body">
              A Pakistan where the size of your English or your technical skill
              never decides whether your business can be seen online.
            </p>
          </article>
        </section>

        <section className="mkt-section">
          <div className="mkt-section-head">
            <p className="mkt-eyebrow">WHAT GUIDES US</p>
            <h2 className="mkt-heading">The promises we hold ourselves to</h2>
          </div>
          <div className="mkt-promises">
            {PROMISES.map((promise) => (
              <article className="mkt-card" key={promise.number}>
                <p className="mkt-number">{promise.number}</p>
                <h3 className="mkt-card-title">{promise.title}</h3>
                <p className="mkt-card-text">{promise.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section">
          <div className="mkt-section-head">
            <p className="mkt-eyebrow">WHO WE BUILD FOR</p>
            <h2 className="mkt-heading">People first, technology second</h2>
          </div>
          <div className="mkt-promises">
            {AUDIENCES.map((audience) => (
              <article className="mkt-card" key={audience.title}>
                <IconBadge />
                <h3 className="mkt-card-title">{audience.title}</h3>
                <p className="mkt-card-text">{audience.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section">
          <div className="mkt-section-head">
            <p className="mkt-eyebrow">WHERE WE ARE</p>
            <h2 className="mkt-heading">
              Early on our journey, and glad to have company
            </h2>
          </div>
          <div className="mkt-journey">
            {JOURNEY.map((step) => (
              <article className="mkt-card" key={step.label}>
                <h3 className="mkt-journey-label">{step.label}</h3>
                <p className="mkt-card-text">{step.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section mkt-cta-grid">
          <article className="mkt-cta-card">
            <p className="mkt-location">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              Proudly from Lahore, Pakistan
            </p>
            <h2 className="mkt-heading">
              Say hello. We love hearing from shop owners.
            </h2>
            <p className="mkt-body">
              Have a question, an idea, or a wish for what Atrio should do?
              Tell us. Every message helps us build something that truly fits
              the way you sell.
            </p>
            <a className="mkt-link" href="#contact">
              Contact us
            </a>
          </article>
          <article className="mkt-cta-card mkt-cta-card-accent">
            <p className="mkt-eyebrow">READY WHEN YOU ARE</p>
            <h2 className="mkt-heading">
              Your store. Your brand. Online in minutes.
            </h2>
            <p className="mkt-body">
              Start with a few words about your business and see where Atrio
              takes it.
            </p>
            <Link className="mkt-button" to="/register">
              Create your store account
            </Link>
          </article>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
