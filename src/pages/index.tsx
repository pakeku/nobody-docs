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
          <Link className="button button--primary button--lg" to="/docs/intro">
            Read the library docs
          </Link>
          <Link
            className="button button--secondary button--lg"
            href={LIBRARY_REPO}>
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
            <Link className="button button--primary" to="/docs/intro">
              Documentation
            </Link>
            <Link className="button button--secondary" href={LIBRARY_REPO}>
              GitHub
            </Link>
            <Link className="button button--secondary" href={LIBRARY_NPM}>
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
          <p className={styles.cardText}>
            Run Twenty CRM on your Coolify instance. A community Coolify
            template for the Twenty CRM. 11 stars on GitHub.
          </p>
          <div className={styles.cardLinks}>
            <Link className="button button--secondary" href={TWENTY_REPO}>
              GitHub
            </Link>
            <Link className="button button--secondary" href={TWENTY_SITE}>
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
