// Single source of truth for every contact detail, link and legal number.
export const site = {
  name: 'RedLand Masala',
  legalName: 'Deccan Food Products',
  url: 'https://redlandmasala.com',
  since: 1994,
  variants: '133+',
  fssai: '13615007000118',
  gstin: '36AAFFD5514M1ZB',
  email: 'dfpkohir@gmail.com',
  phones: [
    { display: '+91 94416 09423', tel: '+919441609423' },
    { display: '+91 98662 49553', tel: '+919866249553' },
    { display: '+91 85019 87553', tel: '+918501987553' },
  ],
  whatsapp: { number: '919441609423', display: '+91 94416 09423' },
  ga4: import.meta.env.PUBLIC_GA4_ID || '',
  web3forms: import.meta.env.PUBLIC_WEB3FORMS_KEY || '',
  offices: {
    kohir: {
      street: '550/E, MP Road, Kohir', district: 'Sangareddy', region: 'Telangana', postal: '502210',
      map: 'https://www.google.com/maps/search/?api=1&query=Deccan+Food+Products+MP+Road+Kohir+Telangana+502210',
    },
    hyderabad: {
      street: '15-7-630/F, Daulat Market, Begum Bazaar', district: 'Hyderabad', region: 'Telangana', postal: '500012',
      map: 'https://maps.app.goo.gl/B4WHakrNGg6rDEMY7', geo: { lat: 17.3745412, lng: 78.4710565 },
    },
  },
  social: {
    instagram: 'https://www.instagram.com/redland_masala/',
    facebook: 'https://www.facebook.com/Redland-Masala-102146735263556',
    x: 'https://x.com/Redland_spices',
    youtube: 'https://www.youtube.com/channel/UCGgIWl4uMB5pp9MJDuzfKSQ',
  },
  stores: [
    { name: 'Flipkart', url: 'https://www.flipkart.com/search?q=redland+masala' },
  ] as { name: string; url: string }[],
  video: { id: 'YIEWvdq7Yz8' },
};
export const years = () => new Date().getFullYear() - site.since;
