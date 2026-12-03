import { site } from '../config/site';
import { products, productPath, packLabels } from '../data/products';

const u = (p: string) => new URL(p, site.url).href;
export const GET = () => new Response(`# ${site.name}: products

Made by ${site.legalName}, Telangana, since ${site.since}. Order on WhatsApp ${site.whatsapp.display}. Prices are not listed on the website.

${products.map((p) => `## ${p.name}
- Telugu: ${p.nameTe}${p.nameHi ? `\n- Hindi: ${p.nameHi}` : ''}
- Page: ${u(productPath(p))}
- ${p.summary}
- Used in: ${p.uses.join(', ')}
- Pack sizes: ${packLabels(p).join(', ') || 'on request'}${p.ingredients ? `\n- Ingredients as listed by RedLand: ${p.ingredients}` : ''}${p.flipkart ? `\n- Flipkart: ${p.flipkart}` : ''}`).join('\n\n')}
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
