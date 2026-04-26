// Central registry for every app on the site.
// To launch a new app: add an entry here, then duplicate `src/pages/apps/folio/`
// renaming the folder to your new slug.

export interface AppInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  contactEmail: string;
  /** ISO date string (YYYY-MM-DD) of the most recent legal update. */
  legalUpdated: string;
}

export const COMPANY_NAME = 'PixelLabs';
export const COMPANY_CONTACT = 'support@pixellabs.app';

export const apps: Record<string, AppInfo> = {
  folio: {
    slug: 'folio',
    name: 'Folio',
    tagline: 'Notes, drawings, and ideas — all in one place.',
    description:
      'Folio is a beautiful note-taking app for capturing thoughts, sketches, and study material on iOS and Android.',
    contactEmail: 'support@pixellabs.app',
    legalUpdated: '2026-01-01',
  },
  drobe: {
    slug: 'drobe',
    name: 'Drobe',
    tagline: 'Your virtual closet, simplified.',
    description:
      'Drobe helps you organize your wardrobe, plan outfits, and pack for trips with a clean, focused interface.',
    contactEmail: 'support@pixellabs.app',
    legalUpdated: '2026-01-01',
  },
};

export const appList = Object.values(apps);
