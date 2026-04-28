// Central registry for every app on the site.
// To launch a new app: add an entry here, then duplicate `src/pages/apps/folio/`
// renaming the folder to your new slug.

export interface AppInfo {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  audience: string;
  status: string;
  icon: string;
  heroImage: string;
  accent: string;
  features: string[];
  contactEmail: string;
  /** ISO date string (YYYY-MM-DD) of the most recent legal update. */
  legalUpdated: string;
  showInCatalog?: boolean;
}

export const COMPANY_NAME = 'PixelLabs';
export const COMPANY_CONTACT = 'support@pixellabs.app';

export const apps: Record<string, AppInfo> = {
  folio: {
    slug: 'folio',
    name: 'Folio',
    tagline: 'A focused notebook for writing, sketching, recording, and studying.',
    description:
      'Folio brings typed notes, freeform drawing, document scans, recordings, PDF tools, and AI-assisted study workflows into one organized mobile workspace.',
    audience: 'For students, creators, and people who think better when their ideas have room to move.',
    status: 'In development',
    icon: '/apps/folio/icon.png',
    heroImage: '/apps/folio/onboarding-notes.png',
    accent: '#2f6fed',
    features: ['Structured notebooks', 'Freeform canvas', 'Study tools', 'PDF workflows'],
    contactEmail: 'support@pixellabs.app',
    legalUpdated: '2026-01-01',
  },
  drobe: {
    slug: 'drobe',
    name: 'Drobe',
    tagline: 'A visual closet for organizing what you own and planning what to wear.',
    description:
      'Drobe helps you capture clothing, organize wardrobe details, build outfits, plan looks around your calendar, and prepare for trips from the pieces you already own.',
    audience: 'For people who want their closet to feel searchable, intentional, and easier to use every day.',
    status: 'In development',
    icon: '/apps/drobe/icon.png',
    heroImage: '/apps/drobe/onboarding-capture.png',
    accent: '#7c4a5f',
    features: ['Wardrobe catalog', 'Outfit planning', 'Calendar planning', 'Packing support'],
    contactEmail: 'support@pixellabs.app',
    legalUpdated: '2026-01-01',
    showInCatalog: false,
  },
};

export const appList = Object.values(apps).filter((app) => app.showInCatalog !== false);
