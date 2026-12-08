import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Nobody',
  tagline: 'Open Source',
  favicon: 'img/favicon.svg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://docs.nobody-os.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  baseUrl: '/',

  // GitHub pages deployment config.
  organizationName: 'pakeku', // Usually your GitHub org/user name.
  projectName: 'nobody-docs', // Usually your repo name.

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: 'https://github.com/pakeku/nobody-docs/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      respectPrefersColorScheme: false,
      disableSwitch: false,
    },
    navbar: {
      title: 'Nobody',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'librarySidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          href: 'https://github.com/pakeku/react-native-background-geolocation',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Projects',
          items: [
            {
              label: 'react-native-background-geolocation',
              href: 'https://github.com/pakeku/react-native-background-geolocation',
            },
            {
              label: 'twenty-crm-on-coolify',
              href: 'https://github.com/pakeku/twenty-crm-on-coolify',
            },
          ],
        },
        {
          title: 'Docs',
          items: [
            {
              label: 'Library documentation',
              to: '/docs/intro',
            },
          ],
        },
      ],
      copyright: 'Built by Erick Pacheco. MIT where it applies.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
