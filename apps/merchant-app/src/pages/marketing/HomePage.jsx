import { useState } from 'react';
import { Link } from 'react-router-dom';
import useTheme from '../../hooks/useTheme.js';
import SiteHeader from '../../components/SiteHeader.jsx';
import SiteFooter from '../../components/SiteFooter.jsx';
import '../AuthPages.css';
import './home-pricing.css';

// Marketing Home, from the Figma "home" frame (15:2). Header/footer are
// the shared SiteHeader/SiteFooter, so they are not duplicated here.
// Figma asset URLs expire after 7 days and should be replaced with
// hosted copies before this ships.
const ASSETS =
  '/marketing';
const img = (file) => `${ASSETS}/${file}`;

const HERO_CHECKS = [
  'Cash on Delivery ready',
  'Free .atrio.pk subdomain',
  'Zero coding',
];

const MOCKUP_PRODUCTS = [
  {
    name: 'Mehar Kurta',
    price: 'Rs. 4,200',
    src: img('8be37bb8e1a001ba.svg'),
    alt: 'Image · Embroidered Kurta',
  },
  {
    name: 'Kundan Jhumkas',
    price: 'Rs. 2,450',
    src: img('a3445132af29fccc.svg'),
    alt: 'Image · Handcrafted Earrings',
  },
  {
    name: 'Lahore Tote',
    price: 'Rs. 5,800',
    src: img('8d589bfef32939e5.svg'),
    alt: 'Image · Artisan Leather Tote',
  },
];

const STEPS = [
  {
    title: 'Describe your business',
    copy: 'Type or speak what you sell in Urdu, Roman Urdu, or English.',
  },
  {
    title: 'Atrio drafts the architecture',
    copy: 'Pages, categories, COD checkout, and starter copy are organized automatically.',
  },
  {
    title: 'Review and publish',
    copy: 'Human-in-the-loop control ensures nothing goes live until you approve it.',
  },
];

const STAGES = ['01 Voice / Prompt', '02 Layout Draft', '03 Live Storefront'];

const SHOWCASE = [
  {
    kicker: '01 — FASHION & APPAREL',
    title: 'Make your seasonal collection the centerpiece.',
    copy: 'Size matrices, lookbook grids, and instant COD checkout.',
    src: img('2f894e4b2a645157.svg'),
    alt: 'Image · Fashion & Apparel Storefront',
  },
  {
    kicker: '02 — SKINCARE & WELLNESS',
    title: 'Small rituals, beautifully presented.',
    src: img('fb6c6d0c9d5b59f4.svg'),
    alt: 'Image · Organic Skincare & Beauty Storefront',
  },
  {
    kicker: '03 — ARTISAN & HOME DÉCOR',
    title: 'Handcrafted by you. Discovered nationwide.',
    src: img('10c5ba56879335af.svg'),
    alt: 'Image · Artisan Ceramics & Home Goods Storefront',
  },
];

const BENTO_WIDE = [
  {
    num: '01 / PROMPT TO STORE',
    title: 'A complete store from one prompt',
    copy: 'Pages, product categories, and starter copy generated from a plain description. You inspect and approve every change before publishing.',
  },
  {
    num: '02 / BILINGUAL VOICE',
    title: 'Speak instead of type',
    copy: 'A guided voice assistant understands Urdu, Roman Urdu, and English—making store setup effortless for every merchant.',
    icon: img('d3c42494c2283abb.svg'),
  },
];

const BENTO_SMALL = [
  {
    num: '03',
    title: 'Flexible Templates',
    copy: 'Launch single-vendor boutiques or multi-vendor marketplaces.',
  },
  {
    num: '04',
    title: 'Cash on Delivery',
    copy: 'Built-in COD workflows and order tracking tailored for local buyers.',
  },
  {
    num: '05',
    title: 'Bulk CSV Import',
    copy: 'Upload your existing product catalog and variants in seconds.',
  },
  {
    num: '06',
    title: 'Custom Subdomain',
    copy: 'Go live immediately on yourbrand.atrio.pk with SSL security.',
  },
];

const PLANS = [
  {
    title: 'Hosted by Atrio',
    badge: 'Most popular',
    copy: 'We host, secure, and back up your store automatically. The fastest way to launch and accept orders.',
    features: [
      'Instant .atrio.pk domain & HTTPS',
      'Bilingual AI store & catalog assistant',
      'Cash on Delivery order dashboard',
    ],
    cta: 'Create your store',
    to: '/register',
    primary: true,
  },
  {
    title: 'Export and self-host',
    copy: 'Download your complete storefront package and deploy it on your own infrastructure. Zero platform lock-in.',
    features: [
      'Clean, portable storefront bundle',
      'Connect your custom .pk or .com domain',
      'Full ownership of your store assets',
    ],
    cta: 'Explore self-hosting',
    href: '#explore-self-hosting',
  },
  {
    title: 'For agencies & teams',
    copy: 'Generate, customize, and manage multiple client storefronts from a unified workspace under your brand.',
    features: [
      'Multi-store workspace & client handoff',
      'Multi-vendor marketplace support',
      'Approval workflows for client sign-off',
    ],
    cta: 'Partner with Atrio',
    href: '#partner-with-atrio',
  },
];

const STORES = [
  {
    name: 'Bazaar Crafts',
    url: 'bazaarcrafts.atrio.pk',
    src: img('10c5ba56879335af.svg'),
    alt: 'Image · Bazaar Crafts handmade ceramics',
  },
  {
    name: 'Silverline Studio',
    url: 'silverlinestudio.atrio.pk',
    src: img('c63f620635a0aea6.svg'),
    alt: 'Image · Silverline Studio handcrafted jewellery',
  },
  {
    name: 'Kari Woodcraft',
    url: 'kariwoodcraft.atrio.pk',
    src: img('88ce796c551dacc5.svg'),
    alt: 'Image · Kari Woodcraft artisan studio',
  },
  {
    name: 'Anarkali Handmade',
    url: 'anarkalihandmade.atrio.pk',
    src: img('53098e2f806f6c7f.svg'),
    alt: 'Image · Anarkali Handmade textiles',
  },
  {
    name: 'Noor Botanicals',
    url: 'noorbotanicals.atrio.pk',
    src: img('fb6c6d0c9d5b59f4.svg'),
    alt: 'Image · Noor Botanicals skincare',
  },
];

function Wave() {
  return (
    <span className="mkt-wave" aria-hidden="true">
      {[10, 18, 14, 22].map((height, index) => (
        <i key={index} style={{ height: `${height}px` }} />
      ))}
    </span>
  );
}

export default function HomePage() {
  const { theme, toggleTheme } = useTheme();
  const [stage, setStage] = useState(0);

  return (
    <div className="mkt-page" data-theme={theme}>
      <SiteHeader theme={theme} onToggleTheme={toggleTheme} />
      <main className="mkt-main">
        <section className="mkt-wrap mkt-hero">
          <div>
            <h1 className="mkt-h1">
              Your store. Your brand.
              <br />
              <span className="mkt-accent">Online in minutes.</span>
            </h1>
            <p className="mkt-hero-sub">
              Tell Atrio about your business by typing or speaking, in Urdu or
              English. It drafts your storefront, you approve every detail, and
              it goes live.
            </p>
            <div className="mkt-prompt">
              <span className="mkt-prompt-text">
                I sell handmade jewellery in Lahore...
              </span>
              <img
                className="mkt-prompt-icon"
                src={img('e8f0416559dddd30.svg')}
                alt=""
                aria-hidden="true"
              />
              <Link className="mkt-btn" to="/register">
                Build my store
              </Link>
            </div>
            <div className="mkt-hero-checks">
              {HERO_CHECKS.map((check) => (
                <span key={check}>
                  <span className="mkt-tick" aria-hidden="true">
                    ✓
                  </span>
                  {check}
                </span>
              ))}
            </div>
          </div>

          <div className="mkt-mockup-wrap">
            <div className="mkt-card mkt-mockup" aria-hidden="true">
              <div className="mkt-mockup-bar">
                <span className="mkt-mockup-dot" />
                <span className="mkt-mockup-dot" />
                <span className="mkt-mockup-dot" />
                <span className="mkt-mockup-url">zoyaatelier.atrio.pk</span>
              </div>
              <div className="mkt-mockup-nav">
                <span className="mkt-mockup-brand">
                  ZOYA<span>.</span>
                </span>
                <span className="mkt-mockup-links">
                  NEW IN · FESTIVE · ABOUT
                </span>
                <span className="mkt-mockup-bag">Bag (1)</span>
              </div>
              <div className="mkt-mockup-hero">
                <div>
                  <p className="mkt-mockup-kicker">AUTUMN LAWN EDIT</p>
                  <p className="mkt-mockup-title">
                    Crafted for effortless grace.
                  </p>
                  <p className="mkt-mockup-copy">
                    Hand-finished kurtas &amp; unstitched ensembles.
                  </p>
                  <p className="mkt-mockup-shop">SHOP COLLECTION ↗</p>
                </div>
                <img
                  src={img('9ed486072234d4f5.svg')}
                  alt="Image · Tailored boutique apparel"
                />
              </div>
              <div className="mkt-mockup-products">
                {MOCKUP_PRODUCTS.map((product) => (
                  <div key={product.name}>
                    <img src={product.src} alt={product.alt} />
                    <p>{product.name}</p>
                    <p className="mkt-price">{product.price}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="mkt-float-card mkt-float-draft">
              <span className="mkt-float-star" aria-hidden="true">
                ✦
              </span>
              <div>
                <p>Draft ready for review</p>
                <p className="mkt-float-sub">
                  3 pages · 12 products structured
                </p>
              </div>
            </div>
            <div className="mkt-float-card mkt-float-voice">
              <Wave />
              <div>
                <p>Speak in your language</p>
                <p className="mkt-float-sub">Urdu · Roman Urdu · English</p>
              </div>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mkt-wrap mkt-section mkt-how">
          <div>
            <p className="mkt-eyebrow">HOW ATRIO WORKS</p>
            <h2 className="mkt-h2">
              From one sentence to a <span className="mkt-accent">store</span>{' '}
              you can sell from.
            </h2>
            <ol className="mkt-steps">
              {STEPS.map((step, index) => (
                <li key={step.title}>
                  <span className="mkt-step-num" aria-hidden="true">
                    {index + 1}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.copy}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="mkt-stage">
            <div className="mkt-stage-tabs">
              {STAGES.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  className="mkt-stage-tab"
                  aria-pressed={stage === index}
                  onClick={() => setStage(index)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="mkt-morph">
              <span className="mkt-morph-icon">
                <img
                  src={img('4e75f25c9a3dd643.svg')}
                  alt=""
                  aria-hidden="true"
                />
              </span>
              <p>
                &ldquo;I sell handmade jewellery in Lahore. Cash on delivery
                only.&rdquo;
              </p>
              <Wave />
            </div>
            <div className="mkt-morph-bar" aria-hidden="true">
              <i style={{ width: `${((stage + 1) / STAGES.length) * 100}%` }} />
            </div>
          </div>
        </section>

        <section id="storefronts" className="mkt-wrap mkt-section">
          <p className="mkt-eyebrow">CURATED STOREFRONTS</p>
          <h2 className="mkt-h2">
            One platform. <span className="mkt-accent">Distinct</span> brand
            identities.
          </h2>
          <p className="mkt-lede">
            Every storefront adapts its typography, layout, and catalog
            structure to match what you sell.
          </p>
          <div className="mkt-showcase">
            {SHOWCASE.map((card) => (
              <article key={card.kicker} className="mkt-showcase-card">
                <img src={card.src} alt={card.alt} />
                <div className="mkt-showcase-text">
                  <p className="mkt-showcase-kicker">{card.kicker}</p>
                  <h3>{card.title}</h3>
                  {card.copy && (
                    <p className="mkt-showcase-copy">{card.copy}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="features" className="mkt-wrap mkt-section">
          <p className="mkt-eyebrow">PLATFORM CAPABILITIES</p>
          <h2 className="mkt-h2">
            Everything a seller needs,{' '}
            <span className="mkt-accent">nothing</span> they have to code.
          </h2>
          <div className="mkt-bento">
            {BENTO_WIDE.map((card) => (
              <article
                key={card.num}
                className="mkt-card mkt-bento-card mkt-bento-wide"
              >
                {card.icon ? (
                  <img
                    className="mkt-bento-icon"
                    src={card.icon}
                    alt=""
                    aria-hidden="true"
                  />
                ) : (
                  <p
                    className="mkt-bento-icon mkt-float-star"
                    aria-hidden="true"
                  >
                    ✦
                  </p>
                )}
                <p className="mkt-bento-num mkt-bento-num-muted">{card.num}</p>
                <h3>{card.title}</h3>
                <p className="mkt-bento-copy">{card.copy}</p>
              </article>
            ))}
            {BENTO_SMALL.map((card) => (
              <article key={card.num} className="mkt-card mkt-bento-card">
                <p className="mkt-bento-num">{card.num}</p>
                <h3>{card.title}</h3>
                <p className="mkt-bento-copy">{card.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="pricing" className="mkt-wrap mkt-section">
          <p className="mkt-eyebrow">DEPLOYMENT &amp; PLANS</p>
          <h2 className="mkt-h2">
            Choose how your store is <span className="mkt-accent">run.</span>
          </h2>
          <div className="mkt-plans">
            {PLANS.map((plan) => (
              <article key={plan.title} className="mkt-card mkt-plan-card">
                <div className="mkt-plan-head">
                  <h3>{plan.title}</h3>
                  {plan.badge && (
                    <span className="mkt-badge">{plan.badge}</span>
                  )}
                </div>
                <p className="mkt-plan-copy">{plan.copy}</p>
                <ul className="mkt-checks">
                  {plan.features.map((feature) => (
                    <li key={feature}>
                      <span className="mkt-tick" aria-hidden="true">
                        ✓
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                {plan.to ? (
                  <Link className="mkt-btn" to={plan.to}>
                    {plan.cta}
                  </Link>
                ) : (
                  <a className="mkt-btn mkt-btn-ghost" href={plan.href}>
                    {plan.cta}
                  </a>
                )}
              </article>
            ))}
          </div>
        </section>

        <section id="stores-on-atrio" className="mkt-stores">
          <p className="mkt-lede">Stores that could launch on Atrio</p>
          <div className="mkt-stores-marquee">
            <div className="mkt-stores-track">
              {[...STORES, ...STORES].map((store, index) => (
                <article
                  key={`${store.name}-${index}`}
                  className="mkt-card mkt-store-card"
                  aria-hidden={index >= STORES.length}
                >
                  <img src={store.src} alt={index < STORES.length ? store.alt : ''} />
                  <div>
                    <p>{store.name}</p>
                    <p className="mkt-store-url">{store.url}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mkt-wrap">
          <div className="mkt-final-cta">
            <img
              className="mkt-final-img"
              src={img('ee5fec4d65caf004.svg')}
              alt="Image · Warm artisan storefront display"
            />
            <div className="mkt-final-inner">
              <h2>
                Ready to open your <span className="mkt-accent">store?</span>
              </h2>
              <p>Describe your business and see your store in minutes.</p>
              <div className="mkt-final-actions">
                <Link className="mkt-btn" to="/register">
                  Create your store
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
