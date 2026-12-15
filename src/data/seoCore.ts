export const SITE_URL = 'https://liferesetpakistan.com';
export const DEFAULT_OG_IMAGE =
  'https://liferesetpakistan.com/images/heritage_clinical_consultation_1791269818478.webp';

export const VERIFIED_ORG_DESCRIPTION =
  'Online counselling and mental wellness support in Pakistan and worldwide, in English and Urdu, by video, phone or text.';

export const VERIFIED_ORGANIZATION = {
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: 'Life Reset Pakistan',
  url: `${SITE_URL}/`,
  telephone: '+92-326-8791594',
  email: 'care@liferesetpakistan.com',
  description: VERIFIED_ORG_DESCRIPTION,
  logo: `${SITE_URL}/images/logo.webp`,
  sameAs: [
    'https://www.instagram.com/liferesetpakistan/',
    'https://www.facebook.com/LifeResetPakistanofficial',
  ],
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Eden Lane Villas 2, House Number 479, Pine Avenue Road',
    addressLocality: 'Lahore',
    addressCountry: 'Pakistan',
  },
};

export interface RouteSEOMeta {
  title: string;
  description: string;
  canonicalUrl: string;
  ogImage?: string;
}

/**
 * Ensures any dynamic text placed into JSON-LD structured data contains only verified facts
 * (no founding dates, licences, degrees, practitioner names, or reviews).
 */
export function sanitizeSchemaText(text: string): string {
  return text
    .replace(/\s*\(e\.g\.?\s*[^)]*(?:Farah Kamran|Tariq Rehman|Ayesha Malik)[^)]*\)/gi, '')
    .replace(/\bDr\.\s*Farah Kamran\b/gi, 'our counselling team')
    .replace(/\bTariq Rehman(?:,\s*M\.?Sc\.?)?/gi, 'our counselling team')
    .replace(/\bAyesha Malik(?:,\s*M\.?Phil\.?)?/gi, 'our female counselling team')
    .replace(/\b(?:M\.?Phil|Ph\.?D|M\.?Sc)\.?/gi, 'postgraduate')
    .replace(/\b(?:advanced\s+)?postgraduate\s+clinical\s+degrees?\s*\([^)]*\)/gi, 'professional counselling training')
    .replace(/\bpostgraduate\s+and\s+postgraduate\s+degrees\b/gi, 'relevant training')
    .replace(/\bfrom\s+prestigious\s+universities\s*\([^)]*\)/gi, 'in mental wellness support')
    .replace(/\bwith\s+(?:certified|qualified)\s+clinical\s+practice\s+registrations\b/gi, 'offering confidential support')
    .replace(/\b(?:registered|qualified)\s+with\s+national\s+psychological\s+associations\b/gi, 'focused on confidential mental wellness support')
    .replace(/\b(?:licensed|certified|registered|accredited)\b/gi, 'dedicated')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .trim();
}

export function buildBreadcrumbSchema(
  canonicalUrl: string,
  items: { name: string; url: string }[]
) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonicalUrl}#breadcrumb`,
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export const HOME_ROUTE_META: Record<string, RouteSEOMeta> = {
  home: {
    title: 'Online Counselling in Pakistan | Life Reset Pakistan',
    description:
      'Confidential online counselling and mental wellness support in Pakistan and worldwide, in English and Urdu, by video, phone or text with Life Reset Pakistan.',
    canonicalUrl: `${SITE_URL}/`,
  },
  services: {
    title: 'Online Counselling Services | Life Reset Pakistan',
    description:
      'Explore confidential individual, couples, family, teen, trauma, and assessment counselling online in English and Urdu via video, phone, or WhatsApp text.',
    canonicalUrl: `${SITE_URL}/services`,
  },
  about: {
    title: 'About Life Reset Pakistan | Online Mental Wellness Care',
    description:
      'Learn about Life Reset Pakistan: private online counselling and mental wellness support in English and Urdu across Pakistan and worldwide via video or text.',
    canonicalUrl: `${SITE_URL}/about`,
  },
  'how-it-works': {
    title: 'How Online Counselling Works | Life Reset Pakistan',
    description:
      'See how online counselling works at Life Reset Pakistan: message WhatsApp, match with a specialist, and attend private video, phone, or text sessions.',
    canonicalUrl: `${SITE_URL}/how-it-works`,
  },
  tools: {
    title: 'Self-Care & Grounding Tools | Life Reset Pakistan',
    description:
      'Use free interactive grounding, paced breathing, cognitive reframing, and sleep wind-down exercises created by Life Reset Pakistan for daily emotional calm.',
    canonicalUrl: `${SITE_URL}/tools`,
  },
  emergency: {
    title: 'Crisis Helplines & Urgent Support | Life Reset Pakistan',
    description:
      'Review urgent crisis guidance, Pakistan mental health helpline numbers including Umang and 1122, and emergency support contacts shared by Life Reset Pakistan.',
    canonicalUrl: `${SITE_URL}/emergency`,
  },
  contact: {
    title: 'Contact & Book Counselling | Life Reset Pakistan',
    description:
      'Book an online counselling session or message Life Reset Pakistan on WhatsApp +92 326 8791594 or care@liferesetpakistan.com in English or Urdu support.',
    canonicalUrl: `${SITE_URL}/contact`,
  },
};
