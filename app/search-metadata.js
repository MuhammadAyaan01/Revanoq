import { projects, services } from './content';

export const brandName = 'REVANOQ';
export const homeTitle = 'REVANOQ — Digital Growth Studio';
export const homeDescription = 'REVANOQ connects website strategy, UX/UI design, development and SEO with ongoing improvement for businesses internationally.';

const origin = process.env.SITE_URL?.trim();
const parsed = origin ? URL.parse(origin) : null;
export const siteUrl = parsed?.protocol === 'https:' && parsed.origin === origin?.replace(/\/$/, '') ? parsed.origin : null;
export const indexableSite = !!siteUrl && process.env.SITE_INDEXABLE === 'true'
  && (!process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production');

export const searchPages = {
  services: ['Services', 'Explore REVANOQ’s website strategy, UX/UI design, development, SEO and ongoing improvement services.'],
  work: ['Work', 'See how REVANOQ designed and developed websites for Bilotta Traders, Shining Vacation Homes and EduKick.'],
  about: ['About the Studio', 'Get to know REVANOQ, an international digital growth studio with one connected approach to website strategy, design, development and search.'],
  contact: ['Start a Project', 'Share your website goals and project brief with REVANOQ to discuss fit, scope and next steps.'],
  privacy: ['Privacy notice', 'Read about the information requested by the REVANOQ project enquiry form.'],
};

export const serviceDescriptions = {
  strategy: 'Define website goals, audiences, content priorities and page structure before starting design and development.',
  'ux-ui': 'Make your website easier to use with clear visitor journeys, responsive layouts and considered interface states.',
  development: 'Build a responsive business website around the agreed design, content editing needs and core interactions.',
  seo: 'Give important website pages a clearer purpose with on-page SEO, internal linking and technical search foundations.',
  'ongoing-improvement': 'Keep your website useful after launch with scoped care, content updates and evidence-led improvements.',
};

export const publicPaths = [
  '/',
  ...Object.keys(searchPages).filter(key => key !== 'privacy').map(key => '/' + key),
  ...services.map(service => '/services/' + service.id),
  ...projects.map(project => '/work/' + project.id),
];

export function pageMetadata({path, title, description, index = true}) {
  const socialTitle = path === '/' ? homeTitle : title + ' | ' + brandName;
  const url = indexableSite && index ? new URL(path, siteUrl).href : null;

  return {
    title: path === '/' ? {absolute: homeTitle} : title,
    description,
    robots: {index: indexableSite && index, follow: true},
    ...(url && {alternates: {canonical: url}}),
    ...(siteUrl && index && {
      openGraph: {
        type: 'website', siteName: brandName, title: socialTitle, description,
        ...(url && {url}),
        images: [{url: '/social-preview.jpg', width: 1200, height: 630, alt: 'REVANOQ wordmark beside the sculptural Forward Q'}],
      },
      twitter: {card: 'summary_large_image', title: socialTitle, description, images: ['/social-preview.jpg']},
    }),
  };
}
