import { site } from '../config/site';
import { categories, inCategory } from '../data/products';

const u = (p: string) => new URL(p, site.url).href;
export const GET = () => new Response(`# ${site.name}

> Masalas, spice powders and Kohir ginger garlic paste made by ${site.legalName}, Kohir, Telangana, India, since ${site.since}.

- WhatsApp and phone: ${site.whatsapp.display}
- Email: ${site.email}
- FSSAI licence: ${site.fssai}
- Head office and works: ${site.offices.kohir.street}, ${site.offices.kohir.district}, ${site.offices.kohir.region} ${site.offices.kohir.postal}
- Hyderabad sale depot: ${site.offices.hyderabad.street}, ${site.offices.hyderabad.district} ${site.offices.hyderabad.postal}
${site.stores.map((s) => `- ${s.name}: ${s.url}`).join('\n')}

## Pages
- [All spices](${u('/spices/')})
${categories.map((c) => `- [${c.name}](${u(`/spices/${c.slug}/`)}): ${inCategory(c.slug).length} products`).join('\n')}
- [Wholesale supply](${u('/wholesale/')})
- [Our story](${u('/our-story/')})
- [Recipes](${u('/kitchen/')})
- [Where to buy](${u('/where-to-buy/')})
- [Contact](${u('/contact/')})
- [Full product list](${u('/llms-full.txt')})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
