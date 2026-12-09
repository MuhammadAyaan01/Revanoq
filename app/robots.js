import { indexableSite, siteUrl } from './search-metadata';

export default function robots() {
  return {
    rules: {userAgent: '*', allow: '/', disallow: '/api/'},
    ...(indexableSite && {sitemap: siteUrl + '/sitemap.xml'}),
  };
}
