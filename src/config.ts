// Site configuration
// Shared constants and settings for the OpenNorway website

export const SITE_TITLE = 'OpenNorway';
export const SITE_DESCRIPTION = 'Norsk interesseforeningen for åpne standarder og kildekode';
export const SITE_URL = 'https://opennorway.no';

export const NAV_LINKS = {
  no: [
    { href: '/', label: 'Hjem' },
    { href: '/org', label: 'Om oss' },
    { href: '/nyheter/', label: 'Nyheter' }
  ],
  en: [
    { href: '/en/', label: 'Home' },
    { href: '/en/org', label: 'About' },
    { href: '/en/news/', label: 'News' }
  ]
};