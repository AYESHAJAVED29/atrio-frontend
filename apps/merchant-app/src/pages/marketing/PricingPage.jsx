import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTheme from '../../hooks/useTheme.js';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import '../AuthPages.css';
import './home-pricing.css';

// Marketing Pricing, from the Figma "pricing" frame (16:2). Header/footer
// are the shared SiteHeader/SiteFooter, so they are not duplicated here.
// Figma asset URLs expire after 7 days and should be replaced with
// hosted copies before this ships.
const ASSETS =
  '/marketing';
const img = (file) => `${ASSETS}/${file}`;

// Monthly amounts and yearly per-month amounts are both shown in Figma.
const TIERS = [
  {
    name: 'STARTER',
    badge: 'Free Forever',
    title: 'Launch your first brand',
    copy: 'For solo sellers moving off WhatsApp & social DMs onto a real storefront.',
    monthly: '0',
    yearly: '0',
    note: 'No credit card required · 0% COD order fee',
    features: [
      <>
        <strong>1 Single-Vendor Store</strong> on{' '}
        <code>yourstore.atrio.pk</code>
      </>,
      <>
        <strong>3 AI Store Generations</strong> &amp; section rewrites (Urdu,
        Roman Urdu &amp; English)
      </>,
      <>
        <strong>15 Voice Assistant sessions</strong> / month with transcript
        editor
      </>,
      <>
        Up to <strong>25 products</strong> &amp; <strong>50 COD orders</strong>{' '}
        / month
      </>,
      <>3 RTL/LTR templates, SSL hosting &amp; RAG help chatbot</>,
    ],
    cta: 'Start free store',
    primary: false,
  },
  {
    name: 'GROWTH',
    badge: 'Growing Brands',
    flag: 'MOST POPULAR · BEST VALUE',
    featured: true,
    title: 'Scale with unlimited AI & orders',
    copy: 'Everything in Starter, unlocked for active Pakistani stores scaling nationwide COD.',
    monthly: '1,490',
    yearly: '1,190',
    note: 'Billed monthly · Or PKR 1,190/mo billed yearly',
    features: [
      <>
        <strong>Unlimited COD Orders</strong> &amp; up to{' '}
        <strong>500 products</strong> with variants
      </>,
      <>
        <strong>Unlimited Multilingual AI</strong> store generation &amp;
        bilingual copy rewrites
      </>,
      <>
        <strong>Unlimited Voice Assistant</strong> in Urdu, Roman Urdu &amp;
        English
      </>,
      <>
        <strong>AI CSV Catalog Cleanup</strong>, smart column mapping &amp;
        low-stock alerts
      </>,
      <>2 staff seats, discount codes, delivery zones &amp; version rollback</>,
    ],
    cta: 'Get started with Growth',
    primary: true,
  },
  {
    name: 'MARKETPLACE & PRO',
    badge: 'Multi-Vendor',
    title: 'Multi-vendor & multi-store',
    copy: 'For multi-brand operators, local marketplaces, and agencies managing multiple stores.',
    monthly: '3,990',
    yearly: '3,190',
    note: 'Billed monthly · Or PKR 3,190/mo billed yearly',
    features: [
      <>
        <strong>Multi-Vendor Marketplace Mode</strong> with vendor onboarding
        &amp; self-service portals
      </>,
      <>
        <strong>Automated Order Splitting</strong> &amp; vendor-wise commission
        ledgers
      </>,
      <>
        Up to <strong>5 stores per organization</strong>, unlimited products
        &amp; unlimited staff roles
      </>,
      <>
        <strong>1 Free Storefront Export Package</strong> included + full
        JSON/CSV data portability
      </>,
      <>
        Priority support cases &amp; custom domain{' '}
        <span className="mkt-badge mkt-badge-soon">SOON</span>
      </>,
    ],
    cta: 'Launch Marketplace',
    primary: false,
  },
];

const INCLUDED = [
  {
    title: 'Cash on Delivery checkout',
    copy: 'Frictionless guest checkout with name, phone, delivery address, and email—0% platform fee.',
    icon: img('1ff2463f7db9f9f3.svg'),
  },
  {
    title: 'Urdu, English & Roman Urdu',
    copy: 'Native right-to-left (RTL) layouts paired with clean, open-licensed Urdu typography.',
    icon: img('1bc3933289aa9ec1.svg'),
  },
  {
    title: 'You approve everything',
    copy: 'Human-in-the-loop AI: prices, stock, and pages never go live without your explicit approval.',
    icon: img('32daa3e5c779a90c.svg'),
  },
  {
    title: 'Safe, retry-friendly publishing',
    copy: 'Automated storefront health checks, idempotent deployments, and instant version rollback.',
    icon: img('07cccc36d28e6d7e.svg'),
  },
  {
    title: 'HTTPS on your subdomain',
    copy: 'Every store launches on a secure SSL subdomain with strict multi-tenant data isolation.',
    icon: img('b29d01202f79f53a.svg'),
  },
  {
    title: 'Your data stays yours',
    copy: 'Download your products, customer orders, images, and transcripts in CSV/JSON/ZIP anytime.',
    icon: img('6b4d4f3b55ed9cf5.svg'),
  },
];

// [capability, starter, growth, marketplace] — a leading "*" marks the
// cells Figma sets in semibold.
const TABLE_ROWS = [
  ['COD Transaction Fee', '*0% (Free)', '*0% (Free)', '*0% (Free)'],
  ['Monthly COD Orders', '50 orders / mo', '*Unlimited', '*Unlimited'],
  ['Active Products', 'Up to 25', 'Up to 500', '*Unlimited'],
  [
    'AI Store Builder & Rewrites (Urdu / Roman Urdu / EN)',
    '3 generations',
    '*Unlimited',
    '*Unlimited',
  ],
  [
    'Voice-Guided Setup & Assistant',
    '15 sessions / mo',
    '*Unlimited',
    '*Unlimited',
  ],
  [
    'AI CSV Import & Column Mapping',
    'Standard CSV',
    'AI Auto-Mapping',
    'AI Auto-Mapping',
  ],
  [
    'Store Mode & Organizations',
    '1 Single-Vendor Store',
    '1 Store + 2 Staff',
    '*Multi-Vendor + 5 Stores',
  ],
];

const ADDONS = [
  {
    status: 'AVAILABLE',
    title: 'Website export',
    price: 'PKR 4,990',
    priceNote: 'one-time per store',
    copy: 'Download your store’s configuration, content, and deployable storefront with setup instructions to host anywhere.',
    icon: img('917fd8ccd54f2ba7.svg'),
  },
  {
    status: 'SOON',
    title: 'Agency plan',
    copy: 'Build, hand off, and manage multiple client storefronts from one centralized workspace for freelancers and studios.',
    icon: img('727dfc52e25e81eb.svg'),
  },
  {
    status: 'SOON',
    title: 'AI marketing & shopper chat',
    copy: 'Bilingual product promo copy, WhatsApp broadcast captions, and an AI shopping assistant for your buyers.',
    icon: img('476203451fb2d57a.svg'),
  },
];

// Only the first answer is expanded in Figma; the rest have no answer
// text in the frame, so none is invented here.
const FAQS = [
  {
    question: 'Do I need a credit card or bank account to start?',
    answer:
      'No. The Starter plan is completely free forever, and your shoppers check out using Cash on Delivery, so no card or online payment gateway setup is required when you launch.',
    icon: img('da26abd516055ac7.svg'),
  },
  {
    question: 'What happens when I reach my monthly AI or order limit?',
    icon: img('88cb64f0dbf54ab0.svg'),
  },
  {
    question: 'Can I export my store and host it somewhere else?',
    icon: img('51824776742cdd82.svg'),
  },
  {
    question: 'How does the Urdu & Roman Urdu voice assistant work?',
    icon: img('51824776742cdd82.svg'),
  },
  {
    question: 'Can I switch plans or export my data later?',
    icon: img('51824776742cdd82.svg'),
  },
];

function TableCell({ value }) {
  const strong = value.startsWith('*');
  return (
    <td className={strong ? 'mkt-table-strong' : undefined}>
      {strong ? value.slice(1) : value}
    </td>
  );
}

export default function PricingPage() {
  const { theme, toggleTheme } = useTheme();
  const [billing, setBilling] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="mkt-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="mkt-main">
        <section className="mkt-wrap-wide mkt-pricing-hero">
          <h1>Simple PKR pricing that speaks your language.</h1>
          <p>
            Start free with AI store generation and voice guidance. Keep 100% of
            your Cash on Delivery sales with no setup fees—upgrade only as your
            brand scales.
          </p>
          <div
            className="mkt-billing"
            role="group"
            aria-label="Billing frequency"
          >
            <button
              type="button"
              aria-pressed={billing === 'monthly'}
              onClick={() => setBilling('monthly')}
            >
              Monthly
            </button>
            <button
              type="button"
              aria-pressed={billing === 'yearly'}
              onClick={() => setBilling('yearly')}
            >
              Yearly <span className="mkt-save">-20%</span>
            </button>
          </div>
        </section>

        <section className="mkt-wrap-wide">
          <div className="mkt-tiers">
            {TIERS.map((tier) => (
              <article
                key={tier.name}
                className={`mkt-card mkt-tier${tier.featured ? ' mkt-tier-featured' : ''}`}
              >
                {tier.flag && (
                  <span className="mkt-tier-flag">{tier.flag}</span>
                )}
                <div className="mkt-tier-top">
                  <p className="mkt-tier-name">{tier.name}</p>
                  <span className="mkt-badge">{tier.badge}</span>
                </div>
                <h2>{tier.title}</h2>
                <p className="mkt-tier-copy">{tier.copy}</p>
                <p className="mkt-tier-price">
                  <span className="mkt-currency">PKR</span>
                  <span className="mkt-amount">
                    {billing === 'yearly' ? tier.yearly : tier.monthly}
                  </span>
                  <span className="mkt-per">/ month</span>
                </p>
                <p className="mkt-tier-note">{tier.note}</p>
                <ul className="mkt-checks">
                  {tier.features.map((feature, index) => (
                    <li key={index}>
                      <span className="mkt-tick" aria-hidden="true">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  className={`mkt-btn${tier.primary ? '' : ' mkt-btn-ghost'}`}
                  to="/register"
                >
                  {tier.cta}
                </Link>
              </article>
            ))}
          </div>

          <div className="mkt-export">
            <img
              className="mkt-export-icon"
              src={img('c8ee3a2dd3ebbfcc.svg')}
              alt=""
              aria-hidden="true"
            />
            <div className="mkt-export-main">
              <p className="mkt-export-meta">
                NO PLATFORM LOCK-IN <span>• Available on any plan</span>
              </p>
              <h2>Self-Hosted Storefront Export Package</h2>
              <p className="mkt-export-copy">
                Prefer hosting on your own server? Generate your store with
                Atrio AI and download a complete, deployable storefront bundle
                (theme config, catalog, RTL/LTR assets &amp; setup guide) for a
                one-time fee.
              </p>
            </div>
            <div className="mkt-export-side">
              <p className="mkt-export-price">PKR 4,990</p>
              <p className="mkt-export-fee">One-time export fee</p>
              <a className="mkt-btn" href="#build-and-export">
                Build &amp; Export
              </a>
            </div>
          </div>
        </section>

        <section className="mkt-wrap-wide mkt-section">
          <p className="mkt-eyebrow">EVERY PLAN</p>
          <h2 className="mkt-h2">Built for how Pakistan sells</h2>
          <div className="mkt-included">
            {INCLUDED.map((item) => (
              <article key={item.title} className="mkt-card mkt-included-card">
                <img src={item.icon} alt="" aria-hidden="true" />
                <h3>{item.title}</h3>
                <p>{item.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-wrap-wide mkt-section">
          <p className="mkt-eyebrow">QUOTAS &amp; LIMITS</p>
          <div className="mkt-table-head">
            <h2 className="mkt-h2">Compare plan limits</h2>
            <p>0% platform cut on Cash on Delivery across all plans</p>
          </div>
          <div className="mkt-table-scroll">
            <table className="mkt-table">
              <thead>
                <tr>
                  <th scope="col">Capability</th>
                  <th scope="col">Starter (Free)</th>
                  <th scope="col" className="mkt-table-growth">
                    Growth
                  </th>
                  <th scope="col">Marketplace &amp; Pro</th>
                </tr>
              </thead>
              <tbody>
                {TABLE_ROWS.map(
                  ([capability, starter, growth, marketplace]) => (
                    <tr key={capability}>
                      <th scope="row">{capability}</th>
                      <TableCell value={starter} />
                      <TableCell value={growth} />
                      <TableCell value={marketplace} />
                    </tr>
                  )
                )}
                <tr>
                  <th scope="row">Domain &amp; Hosting</th>
                  <td>
                    Free <span>.atrio.pk</span>
                  </td>
                  <td className="mkt-table-strong">
                    Free <span>.atrio.pk</span> + SSL
                  </td>
                  <td>
                    Custom Domains
                    <span className="mkt-badge mkt-badge-soon">SOON</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <section className="mkt-wrap-wide mkt-section">
          <p className="mkt-eyebrow">ADD-ONS</p>
          <h2 className="mkt-h2">Take your store further</h2>
          <div className="mkt-addons">
            {ADDONS.map((addon) => (
              <article key={addon.title} className="mkt-card mkt-addon-card">
                <div className="mkt-addon-top">
                  <img src={addon.icon} alt="" aria-hidden="true" />
                  <span
                    className={`mkt-addon-status${addon.status === 'SOON' ? ' mkt-addon-soon' : ''}`}
                  >
                    {addon.status}
                  </span>
                </div>
                <h3>{addon.title}</h3>
                {addon.price ? (
                  <p className="mkt-addon-price">
                    {addon.price} <span>{addon.priceNote}</span>
                  </p>
                ) : (
                  <p className="mkt-addon-soon-text">Coming soon</p>
                )}
                <p className="mkt-addon-copy">{addon.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mkt-section mkt-faq">
          <p className="mkt-eyebrow">FAQ</p>
          <h2 className="mkt-h2">Questions, answered</h2>
          <div className="mkt-faq-list">
            {FAQS.map((faq, index) => (
              <div key={faq.question} className="mkt-card mkt-faq-item">
                <button
                  type="button"
                  aria-expanded={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                >
                  <span>{faq.question}</span>
                  <img src={faq.icon} alt="" aria-hidden="true" />
                </button>
                {openFaq === index && faq.answer && (
                  <p className="mkt-faq-answer">{faq.answer}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mkt-wrap-wide">
          <div className="mkt-pricing-cta">
            <p className="mkt-eyebrow">ATRIO.PK</p>
            <h2>Your store. Your brand. Online in minutes.</h2>
            <p>
              Describe your business by speaking or typing in Urdu, Roman Urdu,
              or English—and let Atrio build your first storefront for free.
            </p>
            <div className="mkt-final-actions">
              <Link className="mkt-btn" to="/register">
                Create your store account
              </Link>
              <a className="mkt-btn mkt-btn-ghost" href="#contact">
                Talk to us
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
