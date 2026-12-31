import { useMemo, useState } from 'react';
import useTheme from '../../hooks/useTheme.js';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import '../AuthPages.css';
import './about-help.css';

const TOPICS = [
  'All Topics',
  'Store & AI Builder',
  'Voice Assistant',
  'COD & Orders',
  'Products & CSV',
  'Marketplace',
  'Export & Billing',
];

const CATEGORIES = [
  {
    topic: 'Store & AI Builder',
    title: 'Getting Started & AI Builder',
    text: 'Generate your storefront from a prompt, switch between Urdu RTL & English LTR layouts, and publish safely.',
    guides: [
      'Launch your first store in 3 minutes',
      'Switching Urdu (RTL) & bilingual copy',
      'Approving AI changes & version rollback',
    ],
  },
  {
    topic: 'Voice Assistant',
    title: 'Voice Assistant & Transcripts',
    text: 'Speak naturally in Urdu, Roman Urdu, or English to add products, edit sections, and review transcripts.',
    guides: [
      'Voice commands in Urdu & Roman Urdu',
      'Editing transcripts before applying updates',
      'How voice audio & privacy are handled',
    ],
  },
  {
    topic: 'COD & Orders',
    title: 'Cash on Delivery & Orders',
    text: 'Configure city-wise delivery charges, manage COD order statuses, and export customer dispatch lists.',
    guides: [
      'How 0% fee COD guest checkout works',
      'Setting city delivery zones & flat rates',
      'Confirming, dispatching & exporting orders',
    ],
  },
  {
    topic: 'Products & CSV',
    title: 'Products & AI CSV Import',
    text: 'Bulk-import messy spreadsheets with AI column mapping, manage size/color variants, and set low-stock alerts.',
    guides: [
      'Using AI CSV cleanup & smart mapping',
      'Adding product variants & PKR pricing',
      'Creating promo & discount codes',
    ],
  },
  {
    topic: 'Marketplace',
    title: 'Multi-Vendor & Team Roles',
    text: 'Onboard sellers into your marketplace, configure automated order splitting, and assign staff permissions.',
    guides: [
      'Enabling Multi-Vendor Marketplace Mode',
      'Automated order splitting & commissions',
      'Inviting staff & managing store roles',
    ],
  },
  {
    topic: 'Export & Billing',
    title: 'Store Export, Billing & Security',
    text: 'Download your deployable self-hosted storefront package, export store data, or manage PKR subscriptions.',
    guides: [
      'Deploying your Self-Hosted Export Package',
      'Downloading full CSV, JSON & ZIP backups',
      'Managing your .atrio.pk SSL subdomain',
    ],
  },
];

const REASONS = [
  {
    label: '1. INSTANT CATALOG',
    title: 'Stop repeating prices & stock in chat',
    text: 'Instead of sending photos and prices one by one in WhatsApp or DMs, share a single store link where buyers browse items, variants, and PKR prices on their own.',
  },
  {
    label: '2. STRUCTURED COD ORDERS',
    title: 'Collect complete delivery details automatically',
    text: 'Customers enter their name, phone number, city, and address in one clean COD checkout form—so you don’t have to chase missing addresses over voice notes.',
  },
  {
    label: '3. BUILT IN YOUR LANGUAGE',
    title: 'Set it up by speaking or typing naturally',
    text: 'You don’t need technical skills. Describe your shop in Urdu, Roman Urdu, or English, review every change before it goes live, and keep 100% of COD sales.',
  },
];

// Only the first answer is present in the Figma design; the rest are
// questions only there, so no answer text is invented for them.
const FAQS = [
  {
    question:
      'My product CSV has Urdu headers or custom columns—will it import?',
    answer:
      'Yes. On Growth and Marketplace plans, Atrio’s AI CSV Cleanup automatically detects column names in English, Urdu, or Roman Urdu, maps prices and variants, and shows you a preview table to confirm before importing.',
  },
  { question: 'How do I undo an AI store edit or restore an older version?' },
  { question: 'What if the voice assistant mishears a product name or price?' },
  { question: 'What details are collected from shoppers at COD checkout?' },
];

// Figma Help screen (node 13:2) — exact text from the design.
export default function HelpPage() {
  const { theme, toggleTheme } = useTheme();
  const [topic, setTopic] = useState('All Topics');
  const [keyword, setKeyword] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  const visibleCategories = useMemo(() => {
    const term = keyword.trim().toLowerCase();
    return CATEGORIES.filter((category) => {
      if (topic !== 'All Topics' && category.topic !== topic) return false;
      if (!term) return true;
      const haystack = [category.title, category.text, ...category.guides]
        .join(' ')
        .toLowerCase();
      return haystack.includes(term);
    });
  }, [topic, keyword]);

  return (
    <div className="mkt-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="mkt-main">
        <section className="mkt-hero">
          <h1 className="mkt-hero-title">How can we help you build?</h1>
          <p className="mkt-hero-text">
            Pick a topic below or filter guides to find clear answers on AI
            store setup, Urdu &amp; Roman Urdu voice controls, Cash on Delivery
            orders, and exports.
          </p>
          <div className="mkt-chips">
            {TOPICS.map((item) => (
              <button
                key={item}
                type="button"
                className={`mkt-chip${topic === item ? ' mkt-chip-active' : ''}`}
                aria-pressed={topic === item}
                onClick={() => setTopic(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </section>

        <section className="mkt-section">
          <div className="mkt-filter-row">
            <div>
              <p className="mkt-eyebrow">KNOWLEDGE BASE</p>
              <h2 className="mkt-heading">Browse by topic</h2>
            </div>
            <input
              className="mkt-filter"
              type="search"
              value={keyword}
              onChange={(event) => setKeyword(event.target.value)}
              placeholder="Filter by keyword..."
              aria-label="Filter by keyword..."
            />
          </div>
          <div className="mkt-grid-3">
            {visibleCategories.map((category) => (
              <article className="mkt-card" key={category.title}>
                <div className="mkt-card-head">
                  <span className="mkt-icon-badge" aria-hidden="true">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
                    </svg>
                  </span>
                  <span className="mkt-guide-count">3 guides</span>
                </div>
                <h3 className="mkt-card-title">{category.title}</h3>
                <p className="mkt-card-text">{category.text}</p>
                <ul className="mkt-guide-list">
                  {category.guides.map((guide) => (
                    <li key={guide}>
                      <button type="button" className="mkt-guide-link">
                        <span>{guide}</span>
                        <svg className="mkt-guide-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </button>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section">
          <div className="mkt-section-head">
            <p className="mkt-eyebrow">WHY MERCHANTS SWITCH</p>
            <h2 className="mkt-heading">
              Why move from chat DMs to an Atrio store?
            </h2>
            <p className="mkt-body">
              Selling through chat gets messy as orders grow. Here is what
              changes when you set up your store on Atrio:
            </p>
          </div>
          <div className="mkt-grid-3">
            {REASONS.map((reason) => (
              <article className="mkt-card" key={reason.label}>
                <p className="mkt-number">{reason.label}</p>
                <h3 className="mkt-card-title">{reason.title}</h3>
                <p className="mkt-card-text">{reason.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section">
          <div className="mkt-section-head">
            <p className="mkt-eyebrow">TROUBLESHOOTING &amp; FAQ</p>
            <h2 className="mkt-heading">Common merchant questions</h2>
          </div>
          <div className="mkt-faq">
            {FAQS.map((faq, index) => {
              const open = openFaq === index;
              return (
                <div className="mkt-faq-item" key={faq.question}>
                  <button
                    type="button"
                    className="mkt-faq-button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <svg
                      className={`mkt-faq-chevron${open ? ' mkt-faq-chevron-open' : ''}`}
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </button>
                  {open && faq.answer && (
                    <div className="mkt-faq-panel">
                      <p className="mkt-body">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="mkt-section mkt-support">
          <p className="mkt-eyebrow">24/7 MERCHANT SUPPORT</p>
          <h2 className="mkt-heading">Still have a question about your store?</h2>
          <p className="mkt-body">
            Open a support case with our team or compare plans and quotas to
            see which tier fits your store.
          </p>
          <div className="mkt-support-actions">
            <a className="mkt-button" href="#open-a-support-case">
              Open a support case
            </a>
            <a className="mkt-link" href="#compare-plans-and-limits">
              Compare plans &amp; limits
            </a>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
