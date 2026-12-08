import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './index.module.css';

const LIBRARY_REPO =
  'https://github.com/pakeku/react-native-background-geolocation';
const LIBRARY_NPM =
  'https://www.npmjs.com/package/@nobody-os/react-native-background-geolocation';
const TWENTY_REPO = 'https://github.com/pakeku/twenty-crm-on-coolify';
const TWENTY_SITE = 'https://pakeku.github.io/twenty-crm-on-coolify/';

const BADGE_STYLE = 'style=flat-square&labelColor=111111';
const libraryBadges = [
  {
    alt: 'npm version',
    src: `https://img.shields.io/npm/v/@nobody-os/react-native-background-geolocation?${BADGE_STYLE}&color=262626`,
    href: LIBRARY_NPM,
  },
  {
    alt: 'build status',
    src: `https://img.shields.io/github/actions/workflow/status/pakeku/react-native-background-geolocation/ci.yml?branch=main&${BADGE_STYLE}`,
    href: `${LIBRARY_REPO}/actions/workflows/ci.yml`,
  },
  {
    alt: 'GitHub stars',
    src: `https://img.shields.io/github/stars/pakeku/react-native-background-geolocation?${BADGE_STYLE}&color=262626`,
    href: `${LIBRARY_REPO}/stargazers`,
  },
];
const twentyBadges = [
  {
    alt: 'GitHub stars',
    src: `https://img.shields.io/github/stars/pakeku/twenty-crm-on-coolify?${BADGE_STYLE}&color=262626`,
    href: `${TWENTY_REPO}/stargazers`,
  },
  {
    alt: 'last commit',
    src: `https://img.shields.io/github/last-commit/pakeku/twenty-crm-on-coolify?${BADGE_STYLE}&color=262626`,
    href: `${TWENTY_REPO}/commits`,
  },
];

function Badges({badges}: {badges: typeof libraryBadges}): ReactNode {
  return (
    <div className={styles.badges}>
      {badges.map((badge) => (
        <a key={badge.alt} href={badge.href} aria-label={badge.alt}>
          <img src={badge.src} alt={badge.alt} />
        </a>
      ))}
    </div>
  );
}

function BookIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function GitHubIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

function PackageIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
      <line x1="12" y1="22.08" x2="12" y2="12.01" />
      <line x1="7.55" y1="4.24" x2="16.5" y2="9.4" />
    </svg>
  );
}

function GlobeIcon(): ReactNode {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

const libraryFeatures = [
  'TurboModule built for the new architecture, TypeScript-first',
  'iOS and Android background tracking from one typed API',
  'Motion events: still, walking, running, cycling, driving',
  'Provider and authorization change events',
  'Trip intelligence: TrackRecorder with distance, moving vs stopped time, and per-kilometer splits',
  'Stop detection that pauses GPS when the device sits still',
  'Geofencing with accuracy-aware enter/exit events',
  'Offline fix queue with batch sync through your own storage',
  'MIT licensed. Free forever.',
];

function Hero(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={styles.hero}>
      <div className="container">
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <p className={styles.heroLine}>
          Free forever. Built by a runner, dogfooded in production.
        </p>
        <div className={styles.heroButtons}>
          <Link
            className={`${styles.iconButton} ${styles.heroButtonPrimary}`}
            to="/docs/intro">
            <BookIcon />
            Read the library docs
          </Link>
          <Link
            className={`${styles.iconButton} ${styles.heroButtonSecondary}`}
            href={LIBRARY_REPO}>
            <GitHubIcon />
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

function Gem(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          The Gem
        </Heading>
        <div className={styles.gemCard}>
          <Heading as="h3" className={styles.gemName}>
            react-native-background-geolocation
          </Heading>
          <p className={styles.packageName}>
            <code>@nobody-os/react-native-background-geolocation</code>
          </p>
          <Badges badges={libraryBadges} />
          <p className={styles.cardText}>
            Open-source background geolocation for React Native: continuous
            background location tracking for iOS and Android, MIT licensed.
          </p>
          <ul className={styles.featureList}>
            {libraryFeatures.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
          <div className={styles.cardLinks}>
            <Link
              className={`button button--primary ${styles.iconButton}`}
              to="/docs/intro">
              <BookIcon />
              Documentation
            </Link>
            <Link
              className={`button button--secondary ${styles.iconButton}`}
              href={LIBRARY_REPO}>
              <GitHubIcon />
              GitHub
            </Link>
            <Link
              className={`button button--secondary ${styles.iconButton}`}
              href={LIBRARY_NPM}>
              <PackageIcon />
              npm
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AlsoOpenSource(): ReactNode {
  return (
    <section className={styles.section}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Also open source
        </Heading>
        <div className={styles.card}>
          <Heading as="h3" className={styles.cardName}>
            twenty-crm-on-coolify
          </Heading>
          <Badges badges={twentyBadges} />
          <p className={styles.cardText}>
            Run Twenty CRM on your Coolify instance. A community Coolify
            template for the Twenty CRM.
          </p>
          <div className={styles.cardLinks}>
            <Link
              className={`button button--secondary ${styles.iconButton}`}
              href={TWENTY_REPO}>
              <GitHubIcon />
              GitHub
            </Link>
            <Link
              className={`button button--secondary ${styles.iconButton}`}
              href={TWENTY_SITE}>
              <GlobeIcon />
              Website
            </Link>
          </div>
        </div>
        <p className={styles.closing}>More open source lives here soon.</p>
      </div>
    </section>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={siteConfig.title}
      description="Nobody — Open Source. Free forever. Documentation for @nobody-os/react-native-background-geolocation.">
      <Hero />
      <main>
        <Gem />
        <AlsoOpenSource />
      </main>
    </Layout>
  );
}
