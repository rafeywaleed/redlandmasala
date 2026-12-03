import type { Category } from './products';
export interface CatCopy { title: string; titleTe: string; meta: string; metaTe: string; intro: string; introTe: string; body: string[]; bodyTe: string[]; faq: [string, string][]; faqTe: [string, string][] }
export const categoryCopy: Record<Category, CatCopy> = {
  powders: {
    title: 'Spice powders', titleTe: 'మసాలా పొడులు',
    meta: 'RedLand turmeric, red chilli, coriander, cumin, pepper and more spice powders from Telangana. Sachets to 1 kg. Order on WhatsApp.',
    metaTe: 'తెలంగాణ నుంచి RedLand పసుపు, కారం, ధనియాలు, జీలకర్ర, మిరియాల పొడులు. సాషేల నుంచి 1 కిలో వరకు.',
    intro: 'Single spices, ground and packed on their own.', introTe: 'ఒక్కో దినుసుతో చేసిన పొడులు.',
    body: ['Every kitchen runs on a handful of powders: turmeric for colour and warmth, chilli for heat, coriander for body, cumin and pepper to finish. These are the ones we pack, in small sachets for daily buying and larger packs for busy kitchens.', 'Pack sizes differ by spice. Haldi and mirchi come as sachets and 50 g to 500 g packs, while pepper and cumin also go up to 1 kg. Each product page lists its sizes. For quantities larger than these, see our wholesale page.'],
    bodyTe: ['ప్రతి వంటింటికి కొన్ని పొడులు తప్పనిసరి: రంగుకు పసుపు, ఘాటుకు కారం, చిక్కదనానికి ధనియాలు, చివర్లో జీలకర్ర, మిరియాలు. మేము ప్యాక్ చేసేవి ఇవే, రోజువారీ చిన్న సాషేలు, పెద్ద వంటశాలలకు పెద్ద ప్యాక్‌లు.', 'ప్యాక్ సైజులు మసాలాను బట్టి మారతాయి. ప్రతి ఉత్పత్తి పేజీలో సైజులు ఉన్నాయి. ఇంతకంటే పెద్ద పరిమాణం కావాలంటే హోల్‌సేల్ పేజీ చూడండి.'],
    faq: [['Which spice powders does RedLand make?', 'Haldi, mirchi, dhaniya, black pepper, white pepper, zeera, methi, sonth, aamchoor, rai and stemless red chilli powder.'], ['Can I order small quantities?', 'Yes. Message us on WhatsApp with the spice and pack size, or buy the listed packs on Flipkart.']],
    faqTe: [['RedLand ఏ పొడులు తయారు చేస్తుంది?', 'పసుపు, కారం, ధనియాలు, నల్ల మిరియాలు, తెల్ల మిరియాలు, జీలకర్ర, మెంతులు, శొంఠి, ఆమ్‌చూర్, ఆవ పొడి, తొడిమలు లేని కారం.'], ['చిన్న పరిమాణం ఆర్డర్ చేయవచ్చా?', 'చేయవచ్చు. మసాలా పేరు, ప్యాక్ సైజుతో వాట్సాప్ చేయండి, లేదా ఫ్లిప్‌కార్ట్‌లో కొనండి.']],
  },
  masalas: {
    title: 'Masala blends for every dish', titleTe: 'ప్రతి వంటకు మసాలా',
    meta: 'Chicken, mutton, Hyderabadi biryani, sambar, chat, pani puri and more RedLand masalas, made in Telangana. Order on WhatsApp or Flipkart.',
    metaTe: 'చికెన్, మటన్, హైదరాబాదీ బిర్యానీ, సాంబార్, చాట్, పానీ పూరి మసాలాలు. వాట్సాప్ లేదా ఫ్లిప్‌కార్ట్‌లో ఆర్డర్.',
    intro: 'Blends built for a dish: biryani, curry, fry, chaat and chai.', introTe: 'బిర్యానీ, కూర, వేపుడు, చాట్, టీ కోసం ప్రత్యేక మిశ్రమాలు.',
    body: ['A masala should save you measuring ten jars. Ours are blended around one job each, from Hyderabadi dum biryani and chicken 65 to sambar, pav bhaji and tea.', 'Each page lists the ingredients as published by RedLand, the pack sizes and the dishes the blend suits, so you can choose before you order.'],
    bodyTe: ['పది డబ్బాలు కొలవాల్సిన పని లేకుండా చేసేదే మసాలా. మా ప్రతి మిశ్రమం ఒక వంట కోసమే: హైదరాబాదీ దమ్ బిర్యానీ, చికెన్ 65, సాంబార్, పావ్ భాజీ, టీ.', 'ప్రతి పేజీలో పదార్థాలు, ప్యాక్ సైజులు, సరిపోయే వంటలు ఉన్నాయి.'],
    faq: [['Which masala should I use for biryani?', 'We make Hyderabadi biryani, chicken biryani, mutton biryani and veg biryani masalas. Use the one that matches your dish.'], ['Where can I buy RedLand masalas online?', 'RedLand sells on Flipkart. You can also order by WhatsApp on +91 94416 09423.']],
    faqTe: [['బిర్యానీకి ఏ మసాలా వాడాలి?', 'హైదరాబాదీ, చికెన్, మటన్, వెజ్ బిర్యానీ మసాలాలు ఉన్నాయి. మీ వంటకు సరిపోయేది తీసుకోండి.'], ['ఆన్‌లైన్‌లో ఎక్కడ కొనాలి?', 'ఫ్లిప్‌కార్ట్‌లో, లేదా +91 94416 09423 కు వాట్సాప్ చేయండి.']],
  },
  pastes: {
    title: 'Ginger garlic paste', titleTe: 'అల్లం వెల్లుల్లి పేస్ట్',
    meta: "RedLand Kohir's ginger garlic paste, from ₹2 sachets to 10 kg tubs. Premium and Gold jars. Bulk supply for hotels and caterers.",
    metaTe: 'RedLand కోహిర్ అల్లం వెల్లుల్లి పేస్ట్: ₹2 సాషే నుంచి 10 కిలోల టబ్ వరకు. హోటళ్లకు బల్క్ సరఫరా.',
    intro: 'Made with Kohir ginger. Ginger, garlic, salt and acetic acid.', introTe: 'కోహిర్ అల్లంతో. అల్లం, వెల్లుల్లి, ఉప్పు, అసిటిక్ ఆమ్లం.',
    body: ['Kohir is known for its ginger, and our paste is made there. It goes into gravies, biryani marinades and chana, and saves the peeling and grinding on a busy day.', 'Choose from three jars: the original Kohir paste, Premium and Gold. The original also comes in sachets and in 5 kg and 10 kg tubs for commercial kitchens.'],
    bodyTe: ['కోహిర్ అల్లానికి పేరు. మా పేస్ట్ అక్కడే తయారవుతుంది. గ్రేవీలు, బిర్యానీ మారినేడ్, చనాలో వాడండి.', 'మూడు రకాలు: అసలు కోహిర్ పేస్ట్, ప్రీమియం, గోల్డ్. అసలు పేస్ట్ సాషేలు, 5, 10 కిలోల టబ్‌లలో కూడా దొరుకుతుంది.'],
    faq: [['What is in the paste?', 'Ginger, garlic, salt and acetic acid, as listed by RedLand.'], ['Do you supply large tubs?', 'Yes, 5 kg and 10 kg tubs of ginger garlic paste for hotels, caterers and institutions. See the bulk paste page.']],
    faqTe: [['పేస్ట్‌లో ఏముంటుంది?', 'అల్లం, వెల్లుల్లి, ఉప్పు, అసిటిక్ ఆమ్లం.'], ['పెద్ద టబ్‌లు సరఫరా చేస్తారా?', 'అవును, హోటళ్లు, క్యాటరర్ల కోసం 5, 10 కిలోల టబ్‌లు.']],
  },
  blends: {
    title: 'Garam masala blends', titleTe: 'గరం మసాలా మిశ్రమాలు',
    meta: 'RedLand Garam, Special Garam and Bhojwar masala blends from Telangana. Order on WhatsApp.',
    metaTe: 'RedLand గరం, స్పెషల్ గరం, భోజ్‌వార్ మసాలాలు. వాట్సాప్‌లో ఆర్డర్ చేయండి.',
    intro: 'The finishing blends: garam, special garam and Bhojwar.', introTe: 'చివర్లో వేసే మిశ్రమాలు: గరం, స్పెషల్ గరం, భోజ్‌వార్.',
    body: ['These three blends go in near the end, or anywhere a dish needs depth. Garam masala suits curry, kurma and pulao. Special garam is richer. Bhojwar brings sesame, dry coconut and groundnut for a nutty body.', 'All three are packed from ₹1 sachets to 500 g.'],
    bodyTe: ['ఈ మూడూ చివర్లో, లేదా లోతైన రుచి కావాల్సినప్పుడు వేస్తారు. గరం మసాలా కూర, కుర్మా, పులావ్‌కు. స్పెషల్ గరం ఘనమైనది. భోజ్‌వార్‌లో నువ్వులు, ఎండు కొబ్బరి, వేరుశెనగ.', 'మూడూ ₹1 సాషేల నుంచి 500 గ్రా వరకు.'],
    faq: [['What is Bhojwar masala?', 'A traditional blend with coriander, sesame, dry coconut and groundnut, among other spices.'], ['When should garam masala be added?', 'Usually near the end of cooking, so the aroma stays.']],
    faqTe: [['భోజ్‌వార్ మసాలా అంటే ఏమిటి?', 'ధనియాలు, నువ్వులు, ఎండు కొబ్బరి, వేరుశెనగ ఉన్న సంప్రదాయ మిశ్రమం.'], ['గరం మసాలా ఎప్పుడు వేయాలి?', 'సాధారణంగా వంట చివర్లో, సువాసన నిలవడానికి.']],
  },
};
