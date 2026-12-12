import { site } from '../config/site';
import type { Lang } from '../i18n';

const abs = (p: string) => new URL(p, site.url).href;
export const organization = () => ({
  '@type': 'Organization', '@id': abs('/#org'), name: site.name, legalName: site.legalName, url: abs('/'), logo: abs('/icons/icon-512.png'),
  foundingDate: String(site.since), email: site.email, telephone: site.phones[0].tel,
  sameAs: [...Object.values(site.social), ...site.stores.map((s) => s.url)],
});
export const places = () => [
  { '@type': 'LocalBusiness', '@id': abs('/#kohir'), name: `${site.name}, Kohir`, parentOrganization: { '@id': abs('/#org') }, image: abs('/icons/icon-512.png'), telephone: site.phones[0].tel, email: site.email, url: abs('/contact/'),
    address: { '@type': 'PostalAddress', streetAddress: site.offices.kohir.street, addressLocality: site.offices.kohir.district, addressRegion: site.offices.kohir.region, postalCode: site.offices.kohir.postal, addressCountry: 'IN' } },
  { '@type': 'LocalBusiness', '@id': abs('/#hyderabad'), name: `${site.name}, Hyderabad`, parentOrganization: { '@id': abs('/#org') }, image: abs('/icons/icon-512.png'), telephone: site.phones[0].tel, url: abs('/contact/'),
    address: { '@type': 'PostalAddress', streetAddress: site.offices.hyderabad.street, addressLocality: site.offices.hyderabad.district, addressRegion: site.offices.hyderabad.region, postalCode: site.offices.hyderabad.postal, addressCountry: 'IN' },
    geo: { '@type': 'GeoCoordinates', latitude: site.offices.hyderabad.geo.lat, longitude: site.offices.hyderabad.geo.lng } },
];
export const website = (lang: Lang) => ({ '@type': 'WebSite', '@id': abs('/#site'), url: abs('/'), name: site.name, inLanguage: lang === 'te' ? 'te-IN' : 'en-IN', publisher: { '@id': abs('/#org') },
  potentialAction: { '@type': 'SearchAction', target: abs(lang === 'te' ? '/te/spices/' : '/spices/') + '?q={search_term_string}', 'query-input': 'required name=search_term_string' } });
export const breadcrumbs = (items: [string, string][]) => ({ '@type': 'BreadcrumbList', itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })) });
export const faqPage = (qa: [string, string][]) => ({ '@type': 'FAQPage', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
export const graph = (...nodes: object[]) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.flat() }).replace(/</g, '\\u003c');
export { abs };
export const video = () => ({ '@type': 'VideoObject', name: 'Welcome To Redland Masala', description: 'An introduction to RedLand Masala from our YouTube channel.', uploadDate: '2021-03-31', duration: 'PT46S',
  thumbnailUrl: abs(`/video/yt-${site.video.id}.webp`), embedUrl: `https://www.youtube-nocookie.com/embed/${site.video.id}`, publisher: { '@id': abs('/#org') } });
