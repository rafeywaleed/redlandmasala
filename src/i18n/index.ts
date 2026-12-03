export type Lang = 'en' | 'te';

export const ui = {
  en: {
    spices: 'Spices', wholesale: 'Wholesale', story: 'Our story', kitchen: 'Kitchen', buy: 'Where to buy', contact: 'Contact', faq: 'Questions', privacy: 'Privacy', terms: 'Terms',
    menu: 'Menu', close: 'Close', skip: 'Skip to content', home: 'Home',
    whatsapp: 'WhatsApp', orderWa: 'Order on WhatsApp', call: 'Call', email: 'Email', explore: 'Explore the spices', view: 'View', all: 'All', search: 'Search spices',
    buyOn: 'Buy on', sizes: 'Pack sizes', sizesOnReq: 'Pack sizes on request', ingredients: 'Ingredients', about: 'About this masala', useIn: 'Use it in', pairs: 'Goes well with', recipes: 'Recipes',
    madeBy: 'Manufactured by Deccan Food Products, Kohir, Telangana', fssai: 'FSSAI licence', gstin: 'GSTIN', format: 'Formats', category: 'Category', store: 'Storage', storeText: 'Keep in an airtight container in a cool, dry place.',
    checkPack: 'Ingredients as listed by RedLand. Please check the pack label before use.',
    headOffice: 'Head office and works', depot: 'Hyderabad sale depot', openMaps: 'Open in Google Maps', follow: 'Follow us', noResults: 'No spices match that search.',
    sachet: 'Sachets', since: 'Since 1994', licensed: 'FSSAI licensed', allSpices: 'All spices', ingredientsNone: '',
    notice: 'We use analytics cookies to improve this site.', ok: 'OK',
    waGeneral: 'Hello RedLand, ', waProduct: (p: string, k: string) => `Hello RedLand, I would like to order ${p} (${k}). Quantity: . Delivery PIN code: .`,
    waWholesale: 'Hello RedLand, I am interested in wholesale supply. Business type: . City: . Products: .',
  },
  te: {
    spices: 'మసాలాలు', wholesale: 'హోల్‌సేల్', story: 'మా కథ', kitchen: 'వంటిల్లు', buy: 'ఎక్కడ కొనాలి', contact: 'సంప్రదించండి', faq: 'ప్రశ్నలు', privacy: 'గోప్యత', terms: 'నిబంధనలు',
    menu: 'మెనూ', close: 'మూసివేయి', skip: 'విషయానికి వెళ్ళండి', home: 'హోమ్',
    whatsapp: 'వాట్సాప్', orderWa: 'వాట్సాప్‌లో ఆర్డర్', call: 'కాల్', email: 'ఈమెయిల్', explore: 'మసాలాలు చూడండి', view: 'చూడండి', all: 'అన్నీ', search: 'మసాలా వెతకండి',
    buyOn: 'కొనండి:', sizes: 'ప్యాక్ సైజులు', sizesOnReq: 'ప్యాక్ సైజుల కోసం సంప్రదించండి', ingredients: 'పదార్థాలు', about: 'ఈ మసాలా గురించి', useIn: 'వాడే వంటలు', pairs: 'వీటితో బాగుంటుంది', recipes: 'వంటకాలు',
    madeBy: 'తయారీదారు: డెక్కన్ ఫుడ్ ప్రొడక్ట్స్, కోహిర్, తెలంగాణ', fssai: 'FSSAI లైసెన్స్', gstin: 'GSTIN', format: 'ప్యాక్ రకాలు', category: 'విభాగం', store: 'నిల్వ', storeText: 'గాలి చొరబడని డబ్బాలో చల్లని, పొడి చోట ఉంచండి.',
    checkPack: 'పదార్థాల జాబితా RedLand ఇచ్చినది. వాడే ముందు ప్యాక్ లేబుల్ చూడండి.',
    headOffice: 'ప్రధాన కార్యాలయం, తయారీ కేంద్రం', depot: 'హైదరాబాద్ సేల్ డిపో', openMaps: 'గూగుల్ మ్యాప్స్‌లో చూడండి', follow: 'ఫాలో అవ్వండి', noResults: 'ఆ పేరుతో మసాలా లేదు.',
    sachet: 'సాషేలు', since: '1994 నుంచి', licensed: 'FSSAI లైసెన్స్ ఉంది', allSpices: 'అన్ని మసాలాలు', ingredientsNone: '',
    notice: 'సైట్ మెరుగుపరచడానికి మేము అనలిటిక్స్ కుకీలు వాడతాం.', ok: 'సరే',
    waGeneral: 'నమస్తే RedLand, ', waProduct: (p: string, k: string) => `నమస్తే RedLand, ${p} (${k}) ఆర్డర్ చేయాలనుకుంటున్నాను. పరిమాణం: . పిన్ కోడ్: .`,
    waWholesale: 'నమస్తే RedLand, హోల్‌సేల్ సరఫరా గురించి తెలుసుకోవాలి. వ్యాపారం: . ఊరు: . ఉత్పత్తులు: .',
  },
};

export const t = (l: Lang) => ui[l];
export const href = (l: Lang, path: string) => (l === 'te' ? `/te${path}` : path);
export const pick = <T,>(l: Lang, en: T, te: T) => (l === 'te' ? te : en);
export const langPaths = () => [{ params: { lang: undefined }, props: { lang: 'en' as Lang } }, { params: { lang: 'te' }, props: { lang: 'te' as Lang } }];
