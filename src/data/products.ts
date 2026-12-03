// Product catalogue. Ingredients and pack formats come from RedLand's own previous site
// (spelling tidied only). Flipkart links verified 2026-12-03. No prices anywhere by design.
export type Category = 'powders' | 'masalas' | 'pastes' | 'blends';
export interface Product {
  slug: string; category: Category; also?: Category[];
  name: string; nameTe: string; nameHi?: string;
  pigment: string; ink: string;
  sachets: number[]; grams: number[]; kg: number[];
  summary: string; summaryTe: string;
  uses: string[]; usesTe: string[];
  ingredients?: string;
  flipkart?: string; legacy?: string[]; image: boolean;
}
const FK = 'https://www.flipkart.com/';
const P = (p: Omit<Product, 'ink' | 'image' | 'sachets' | 'grams' | 'kg'> & Partial<Pick<Product, 'ink' | 'image' | 'sachets' | 'grams' | 'kg'>>): Product => ({
  sachets: [], grams: [], kg: [], image: true, ink: inkFor(p.pigment), ...p,
});
function lum(h: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
export function inkFor(bg: string) {
  const l = lum(bg);
  const white = 1.05 / (l + 0.05), dark = (l + 0.05) / (lum('#1B110C') + 0.05);
  return white >= dark ? '#FFFFFF' : '#1B110C';
}

export const products: Product[] = [
  // ───── Powders
  P({ slug: 'haldi', category: 'powders', name: 'Haldi Turmeric Powder', nameTe: 'పసుపు పొడి', nameHi: 'हल्दी पाउडर', pigment: '#E3A21A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Ground turmeric root with a warm, earthy flavour and the deep gold that starts most Indian cooking.', summaryTe: 'వెచ్చని మట్టి రుచి, చాలా వంటలకు మొదలయ్యే ముదురు బంగారు రంగుతో పసుపు పొడి.',
    uses: ['Dal', 'Curries', 'Marinades', 'Rice'], usesTe: ['పప్పు', 'కూరలు', 'మారినేడ్', 'అన్నం'],
    flipkart: FK + 'redland-turmeric-haldi-powder-500-g/p/itm126380192cdf0', legacy: ['haldipowder.html'] }),
  P({ slug: 'mirchi', category: 'powders', name: 'Mirchi Red Chilli Powder', nameTe: 'కారం పొడి', nameHi: 'लाल मिर्च पाउडर', pigment: '#B8261A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Dried red chillies ground for heat and a strong red colour in curries, pickles and marinades.', summaryTe: 'కూరలు, పచ్చళ్లు, మారినేడ్‌లకు ఘాటు, ఎర్రని రంగు ఇచ్చే ఎండు మిరప కారం.',
    uses: ['Curries', 'Pickles', 'Chutneys', 'Marinades'], usesTe: ['కూరలు', 'పచ్చళ్లు', 'చట్నీలు', 'మారినేడ్'],
    flipkart: FK + 'redland-red-chilli-powder-500-g/p/itmbf95757a4960d', legacy: ['mirchipowder.html'] }),
  P({ slug: 'stemless-red-chilli', category: 'powders', name: 'Stemless Red Chilli Powder', nameTe: 'తొడిమలు లేని కారం పొడి', pigment: '#C7361F', image: false,
    summary: 'Red chilli powder made from chillies with their stems removed, for a cleaner colour and flavour.', summaryTe: 'తొడిమలు తీసిన మిరపకాయలతో చేసిన కారం, శుభ్రమైన రంగు, రుచి.',
    uses: ['Curries', 'Pickles', 'Fry'], usesTe: ['కూరలు', 'పచ్చళ్లు', 'వేపుళ్లు'] }),
  P({ slug: 'dhaniya', category: 'powders', name: 'Dhaniya Coriander Powder', nameTe: 'ధనియాల పొడి', nameHi: 'धनिया पाउडर', pigment: '#8A8445', sachets: [1, 5], grams: [100, 500],
    summary: 'Ground coriander seed, mild and citrusy, that gives body and aroma to gravies.', summaryTe: 'కూరల గ్రేవీకి చిక్కదనం, సువాసన ఇచ్చే మృదువైన ధనియాల పొడి.',
    uses: ['Gravies', 'Sambar', 'Chutney powders'], usesTe: ['గ్రేవీలు', 'సాంబార్', 'పొడులు'], legacy: ['dhaniyapowder.html'] }),
  P({ slug: 'black-pepper', category: 'powders', name: 'Black Pepper Powder', nameTe: 'మిరియాల పొడి', nameHi: 'काली मिर्च पाउडर', pigment: '#2A2420', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Ground black peppercorns, sharp and warming, for finishing everything from rasam to eggs.', summaryTe: 'రసం నుంచి గుడ్ల వరకు చివర్లో ఘాటు ఇచ్చే మిరియాల పొడి.',
    uses: ['Rasam', 'Eggs', 'Soups', 'Fry'], usesTe: ['రసం', 'గుడ్లు', 'సూప్', 'వేపుడు'], legacy: ['blackpepper.html'] }),
  P({ slug: 'white-pepper', category: 'powders', name: 'White Pepper Powder', nameTe: 'తెల్ల మిరియాల పొడి', nameHi: 'सफेद मिर्च पाउडर', pigment: '#D9CDB8', grams: [50, 500], kg: [1],
    summary: 'Milder than black pepper, for pale sauces, soups and Indo-Chinese dishes.', summaryTe: 'నల్ల మిరియాల కంటే మృదువైనది. సూప్‌లు, ఇండో చైనీస్ వంటలకు.',
    uses: ['Soups', 'Fried rice', 'White sauce'], usesTe: ['సూప్', 'ఫ్రైడ్ రైస్', 'వైట్ సాస్'], legacy: ['whitepepper.html'] }),
  P({ slug: 'zeera', category: 'powders', name: 'Zeera Cumin Powder', nameTe: 'జీలకర్ర పొడి', nameHi: 'जीरा पाउडर', pigment: '#8A5A2E', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Cumin seed, ground, with a toasty depth for raita, dals and chaats.', summaryTe: 'రైతా, పప్పు, చాట్‌లకు వేయించిన పరిమళం ఇచ్చే జీలకర్ర పొడి.',
    uses: ['Raita', 'Dal', 'Chaat', 'Buttermilk'], usesTe: ['రైతా', 'పప్పు', 'చాట్', 'మజ్జిగ'], legacy: ['zeerapowder.html'] }),
  P({ slug: 'methi', category: 'powders', name: 'Methi Fenugreek Powder', nameTe: 'మెంతి పొడి', nameHi: 'मेथी पाउडर', pigment: '#C9A24A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Ground fenugreek seed with a pleasant bitterness, essential in pickles and tamarind curries.', summaryTe: 'పచ్చళ్లు, పులుసు కూరలకు అవసరమైన చిరు చేదు ఉన్న మెంతి పొడి.',
    uses: ['Pickles', 'Pulusu', 'Dosa batter'], usesTe: ['పచ్చళ్లు', 'పులుసు', 'దోస పిండి'], legacy: ['methipowder.html'] }),
  P({ slug: 'sonth', category: 'powders', name: 'Sonth Dry Ginger Powder', nameTe: 'శొంఠి పొడి', nameHi: 'सोंठ पाउडर', pigment: '#CDB28A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Dried ginger root, ground fine, with a strong aroma for tea, sweets and spice blends.', summaryTe: 'టీ, తీపి వంటలు, మసాలాలకు ఘాటైన సువాసనతో శొంఠి పొడి.',
    uses: ['Tea', 'Sweets', 'Blends'], usesTe: ['టీ', 'తీపి వంటలు', 'మసాలాలు'], legacy: ['sonthpowder.html'] }),
  P({ slug: 'aamchoor', category: 'powders', name: 'Aamchoor Dry Mango Powder', nameTe: 'ఆమ్‌చూర్ పొడి', nameHi: 'अमचूर पाउडर', pigment: '#D7B56D', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Dried unripe mango, ground, for a fruity sourness without adding liquid.', summaryTe: 'నీరు చేర్చకుండా పులుపు ఇచ్చే ఎండిన పచ్చి మామిడి పొడి.',
    uses: ['Chaat', 'Bhindi fry', 'Pani puri'], usesTe: ['చాట్', 'బెండ వేపుడు', 'పానీ పూరి'], legacy: ['aamchoorpowder.html'] }),
  P({ slug: 'rai', category: 'powders', name: 'Rai Mustard Powder', nameTe: 'ఆవ పొడి', nameHi: 'राई पाउडर', pigment: '#B8913A', grams: [500], image: false,
    summary: 'Ground mustard seed, pungent and bright, the backbone of Andhra and Telangana pickles.', summaryTe: 'ఆవకాయ వంటి పచ్చళ్లకు ప్రాణం, ఘాటైన ఆవ పొడి.',
    uses: ['Avakaya', 'Pickles', 'Marinades'], usesTe: ['ఆవకాయ', 'పచ్చళ్లు', 'మారినేడ్'],
    flipkart: FK + 'redland-rai-mustard-powder-500-g/p/itm65f09796a387e' }),

  // ───── Masalas
  P({ slug: 'chicken', category: 'masalas', name: 'Chicken Masala', nameTe: 'చికెన్ మసాలా', nameHi: 'चिकन मसाला', pigment: '#C4471F', sachets: [1, 2, 5, 10], grams: [50, 100, 200, 500], kg: [1],
    summary: 'A blend for chicken curry and roast, with Kashmiri chilli for colour and whole-spice warmth.', summaryTe: 'కాశ్మీరీ మిర్చి రంగు, ఘుమఘుమలాడే మసాలాలతో చికెన్ కూర, రోస్ట్ కోసం.',
    uses: ['Chicken curry', 'Tandoori roast', 'Fry'], usesTe: ['చికెన్ కూర', 'తందూరి', 'ఫ్రై'],
    ingredients: 'Coriander, cinnamon, clove, black pepper, cardamom, cumin, Kashmiri chilli, turmeric, dry ginger and garlic, stone flower, poppy seeds, nut powder, salt, corn flour and citric acid.',
    flipkart: FK + 'redland-chicken-masala/p/itm24abad2bdea10', legacy: ['chickenmasala.html'] }),
  P({ slug: 'mutton', category: 'masalas', name: 'Mutton Meat Masala', nameTe: 'మటన్ మసాలా', nameHi: 'मीट मसाला', pigment: '#7A2E1C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Deep, slow-cooking spice for mutton, with fennel, mace and shahzeera.', summaryTe: 'సోంపు, జాపత్రి, షాజీరాతో మటన్‌కు లోతైన రుచి.',
    uses: ['Mutton curry', 'Keema', 'Pressure cooking'], usesTe: ['మటన్ కూర', 'కీమా', 'కుక్కర్ వంట'],
    ingredients: 'Coriander, cardamom, clove, cinnamon, cumin, fennel seeds, stone flower, turmeric, mace, poppy seeds, red chilli, black pepper, shahzeera, dry ginger and garlic, and salt.',
    flipkart: FK + 'redland-mutton-masala/p/itm7f7f1139d0f18', legacy: ['muttonmasala.html'] }),
  P({ slug: 'hyderabadi-biryani', category: 'masalas', name: 'Hyderabadi Biryani Masala', nameTe: 'హైదరాబాదీ బిర్యానీ మసాలా', nameHi: 'हैदराबादी बिरयानी मसाला', pigment: '#9C4A1A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Whole-spice depth with saffron and shahzeera, made for dum biryani the Hyderabad way.', summaryTe: 'కుంకుమ పువ్వు, షాజీరాతో హైదరాబాదీ దమ్ బిర్యానీ కోసం.',
    uses: ['Dum biryani', 'Mutton', 'Chicken'], usesTe: ['దమ్ బిర్యానీ', 'మటన్', 'చికెన్'],
    ingredients: 'Cumin, coriander, black pepper, tejpatta, chilli, cardamom, clove leaves, cloves, mace, shahzeera, saffron, cinnamon, poppy seeds, dry ginger and garlic, and salt.',
    flipkart: FK + 'redland-hyderabdi-biryani-masala/p/itmfe1002b104b73', legacy: ['hyderabadibiryanimasala.html'] }),
  P({ slug: 'chicken-biryani', category: 'masalas', name: 'Chicken Biryani Masala', nameTe: 'చికెన్ బిర్యానీ మసాలా', pigment: '#9C4A1A', grams: [50],
    summary: 'A ready biryani blend with dried onion and tomato, balanced for chicken.', summaryTe: 'ఎండు ఉల్లి, టమాటాతో చికెన్ బిర్యానీకి సరిపోయే మిశ్రమం.',
    uses: ['Chicken biryani', 'Pulao'], usesTe: ['చికెన్ బిర్యానీ', 'పులావ్'],
    ingredients: 'Cumin, coriander, cloves, black pepper, bay leaves, red chilli, clove leaves, shahzeera, mace, saffron, cinnamon, poppy seeds, dry ginger and garlic, salt, dry onion, dry tomato, special spices and citric acid.',
    legacy: ['chickenbiryanimasala.html'] }),
  P({ slug: 'mutton-biryani', category: 'masalas', name: 'Mutton Biryani Masala', nameTe: 'మటన్ బిర్యానీ మసాలా', pigment: '#8A3E16', grams: [50],
    summary: 'A fuller biryani spice for mutton, with mace, saffron and shahzeera.', summaryTe: 'జాపత్రి, కుంకుమ పువ్వుతో మటన్ బిర్యానీకి ఘనమైన మసాలా.',
    uses: ['Mutton biryani', 'Dum'], usesTe: ['మటన్ బిర్యానీ', 'దమ్'],
    ingredients: 'Cumin, coriander, black pepper, tejpatta, chilli, cardamom, clove leaves, cloves, mace, shahzeera, saffron, cinnamon, poppy seeds, dry ginger and garlic, and salt.', legacy: ['muttonbiryanimasala.html'] }),
  P({ slug: 'veg-biryani', category: 'masalas', name: 'Veg Biryani Masala', nameTe: 'వెజ్ బిర్యానీ మసాలా', pigment: '#6F7A3A', grams: [50],
    summary: 'A fragrant, lighter blend for vegetable biryani and pulao.', summaryTe: 'కూరగాయల బిర్యానీ, పులావ్ కోసం సువాసనగల తేలికైన మసాలా.',
    uses: ['Veg biryani', 'Pulao'], usesTe: ['వెజ్ బిర్యానీ', 'పులావ్'],
    ingredients: 'Cumin, coriander, black pepper, tejpatta, chilli, cardamom, cloves, mace, shahzeera, cinnamon, dry ginger, dry garlic and salt.', legacy: ['vegmasala.html'] }),
  P({ slug: 'hyderabadi-traditional', category: 'masalas', name: 'Hyderabadi Traditional Masala', nameTe: 'హైదరాబాదీ సంప్రదాయ మసాలా', pigment: '#8E3B22', image: false,
    summary: 'A Hyderabadi house blend for everyday gravies and special meals.', summaryTe: 'రోజువారీ గ్రేవీలు, ప్రత్యేక భోజనాలకు హైదరాబాదీ మిశ్రమం.',
    uses: ['Gravies', 'Kurma'], usesTe: ['గ్రేవీలు', 'కుర్మా'] }),
  P({ slug: 'chicken-65', category: 'masalas', name: 'Chicken 65 Masala', nameTe: 'చికెన్ 65 మసాలా', pigment: '#B8321C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'The red, crisp starter mix: marinate, deep fry, toss with curry leaves.', summaryTe: 'నానబెట్టి, వేయించి, కరివేపాకుతో కలిపే ఎర్రని స్టార్టర్ మిక్స్.',
    uses: ['Chicken 65', 'Gobi 65'], usesTe: ['చికెన్ 65', 'గోబీ 65'],
    ingredients: 'Corn flour, maida, green chilli, sugar, black pepper, citric acid, ajinomoto, red chilli, onion, ginger and garlic powder, salt, soya bean powder and garam masala.', legacy: ['chicken65masala.html'] }),
  P({ slug: 'tandoori-chicken', category: 'masalas', name: 'Tandoori Chicken Masala', nameTe: 'తందూరి చికెన్ మసాలా', pigment: '#C4471F', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'For marinating chicken with curd before roasting or grilling.', summaryTe: 'పెరుగుతో చికెన్ మారినేట్ చేసి కాల్చడానికి.',
    uses: ['Tandoori', 'Grill', 'Tikka'], usesTe: ['తందూరి', 'గ్రిల్', 'టిక్కా'],
    ingredients: 'Coriander, chilli, cumin, cassia, clove, toor dal, dry garlic and ginger, black pepper, mustard, big cardamom, poppy seed, cassia leaf, asafoetida, turmeric, salt, star anise, triphala and black salt.', legacy: ['tandoorichickenmasala.html'] }),
  P({ slug: 'fish', category: 'masalas', name: 'Fish Masala', nameTe: 'ఫిష్ మసాలా', nameHi: 'मछली मसाला', pigment: '#1F6B5E', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'A tangy, warm blend for fish fry and fish curry.', summaryTe: 'చేపల వేపుడు, పులుసుకు పుల్లని వెచ్చని మిశ్రమం.',
    uses: ['Fish fry', 'Fish pulusu'], usesTe: ['చేప వేపుడు', 'చేపల పులుసు'],
    ingredients: 'Coriander, tejpatta, turmeric, fenugreek, chilli, cumin, lavang patta, black pepper, mustard seeds, dry ginger, garlic, onion and salt, all in powder form.', legacy: ['fishmasala.html'] }),
  P({ slug: 'nihari', category: 'masalas', name: 'Nihari Masala', nameTe: 'నిహారీ మసాలా', pigment: '#7A2E1C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'For the slow, rich stew of the old city mornings.', summaryTe: 'నెమ్మదిగా ఉడికే ఘనమైన నిహారీ కోసం.',
    uses: ['Nihari', 'Paya'], usesTe: ['నిహారీ', 'పాయా'],
    ingredients: 'Red chilli, coriander, cumin, fenugreek, putana dal, bay leaf, poppy seeds, panjad, turmeric, dry onion, dry garlic, dry ginger, citric acid, khus ki kadi, salt, potato starch, tomato powder, kalonji, kapoor kachri and other spices.', legacy: ['niharimasala.html'] }),
  P({ slug: 'bhojwar', category: 'masalas', also: ['blends'], name: 'Bhojwar Masala', nameTe: 'భోజ్‌వార్ మసాలా', pigment: '#A8486E', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'A nutty traditional blend with sesame, dry coconut and groundnut.', summaryTe: 'నువ్వులు, ఎండు కొబ్బరి, వేరుశెనగతో సంప్రదాయ మసాలా.',
    uses: ['Gravies', 'Bagara', 'Stuffed brinjal'], usesTe: ['గ్రేవీలు', 'బగారా', 'గుత్తి వంకాయ'],
    ingredients: 'Coriander, sesame, cumin, phutana dal, dry coconut, red chilli, groundnut, pan methi, lavang patta, tej patta, dry ginger and garlic, corn, salt and black salt.', legacy: ['bhojwarmasala.html'] }),
  P({ slug: 'garam', category: 'masalas', also: ['blends'], name: 'Garam Masala', nameTe: 'గరం మసాలా', nameHi: 'गरम मसाला', pigment: '#6B3A22', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'The finishing spice for curries, kurma, fried dishes and biryani.', summaryTe: 'కూరలు, కుర్మా, వేపుళ్లు, బిర్యానీలకు చివరి మసాలా.',
    uses: ['Curries', 'Kurma', 'Kofta', 'Pulao'], usesTe: ['కూరలు', 'కుర్మా', 'కోఫ్తా', 'పులావ్'],
    ingredients: 'Coriander, tej patta, lavang patta, salt, cardamom, cumin, mustard, fenugreek, dry ginger and garlic powder, and black salt.', legacy: ['garammasala.html'] }),
  P({ slug: 'special-garam', category: 'masalas', also: ['blends'], name: 'Special Garam Masala', nameTe: 'స్పెషల్ గరం మసాలా', pigment: '#5A3A18', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'A richer garam blend for aroma and texture in any dish.', summaryTe: 'ఏ వంటకైనా సువాసన, చిక్కదనం ఇచ్చే ప్రత్యేక గరం మసాలా.',
    uses: ['Curries', 'Fry', 'Rice'], usesTe: ['కూరలు', 'వేపుడు', 'అన్నం'],
    ingredients: 'Coriander, lavang kadi, tejpatta, red chilli, cumin, mustard, fenugreek, big cardamom, cinnamon, kawab chini, stone flower, black pepper, shahzeera, panjad and salt.', legacy: ['specialgarammasala.html'] }),
  P({ slug: 'shahi-garam', category: 'masalas', name: 'Shahi Garam Masala', nameTe: 'షాహీ గరం మసాలా', pigment: '#4F5E4A', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'For Mughlai, Hyderabadi and North Indian cooking.', summaryTe: 'మొఘలాయీ, హైదరాబాదీ, ఉత్తర భారత వంటలకు.',
    uses: ['Mughlai', 'Korma', 'Paneer'], usesTe: ['మొఘలాయీ', 'కుర్మా', 'పనీర్'],
    ingredients: 'Shahzeera, clove, cardamom, black pepper, cinnamon leaf, turmeric, red chilli, coriander, kawab chini, stone flower, karan phool, phool methi and rock salt.', legacy: ['shanigarammasala.html'] }),
  P({ slug: 'non-veg', category: 'masalas', name: 'Non Veg Masala', nameTe: 'నాన్ వెజ్ మసాలా', pigment: '#8C2F1E', image: false,
    summary: 'One blend for chicken, mutton and egg curries at home.', summaryTe: 'ఇంట్లో చికెన్, మటన్, గుడ్డు కూరలకు ఒకే మసాలా.',
    uses: ['Egg curry', 'Chicken', 'Mutton'], usesTe: ['గుడ్డు కూర', 'చికెన్', 'మటన్'] }),
  P({ slug: 'sabji', category: 'masalas', name: 'Sabji Vegetable Masala', nameTe: 'కూరగాయల మసాలా', nameHi: 'सब्जी मसाला', pigment: '#8A3D78', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Everyday vegetable curry spice with sesame and groundnut.', summaryTe: 'నువ్వులు, వేరుశెనగతో రోజువారీ కూరగాయల మసాలా.',
    uses: ['Mixed veg', 'Potato', 'Brinjal'], usesTe: ['మిక్స్‌డ్ వెజ్', 'ఆలూ', 'వంకాయ'],
    ingredients: 'Coriander, red chilli, sesame, groundnut, stone flower, tej and lavang patta, cumin, poppy seed, nagkesar, phutana dal and salt.', legacy: ['sabjimasala.html'] }),
  P({ slug: 'paneer-butter', category: 'masalas', name: 'Paneer Butter Masala', nameTe: 'పనీర్ బటర్ మసాలా', pigment: '#AE4559', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'For a smooth, mildly sweet paneer gravy with kasuri methi.', summaryTe: 'కసూరీ మేతీతో మృదువైన పనీర్ గ్రేవీ కోసం.',
    uses: ['Paneer butter', 'Kofta'], usesTe: ['పనీర్ బటర్', 'కోఫ్తా'],
    ingredients: 'Coriander, red chilli, cumin, black pepper, fennel, clove, cinnamon, cardamom, ajwain, turmeric, nutmeg, aamchoor, shahzeera, black salt, kasuri methi, big cardamom, star anise, dry ginger and salt.', legacy: ['paneerbuttermasala.html'] }),
  P({ slug: 'choley', category: 'masalas', name: 'Choley Masala', nameTe: 'ఛోలే మసాలా', nameHi: 'छोले मसाला', pigment: '#2F4E8C', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Dark, tangy spice for chickpea curry.', summaryTe: 'శనగల కూరకు పుల్లని ముదురు మసాలా.',
    uses: ['Choley', 'Bhature'], usesTe: ['ఛోలే', 'భతూరే'], legacy: ['choleymasala.html'] }),
  P({ slug: 'pav-bhaji', category: 'masalas', name: 'Pav Bhaji Masala', nameTe: 'పావ్ భాజీ మసాలా', pigment: '#B5331C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'The buttery street favourite, with dry mango and curry leaf.', summaryTe: 'ఆమ్‌చూర్, కరివేపాకుతో వీధి రుచి పావ్ భాజీ.',
    uses: ['Pav bhaji', 'Masala pav'], usesTe: ['పావ్ భాజీ', 'మసాలా పావ్'],
    ingredients: 'Red chilli, coriander, black pepper, tejpatta, dry mango, cloves, taj, big cardamom, cumin, fennel seeds, nutmeg, curry leaves, badiyan, black salt, mace and salt.', legacy: ['pavbhajimasala.html'] }),
  P({ slug: 'sambar', category: 'masalas', name: 'Sambar Masala', nameTe: 'సాంబార్ పొడి', nameHi: 'सांभर मसाला', pigment: '#B5561E', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Roasted South Indian blend with toor dal, curry leaf and hing.', summaryTe: 'కందిపప్పు, కరివేపాకు, ఇంగువతో వేయించిన సాంబార్ పొడి.',
    uses: ['Sambar', 'Pulusu'], usesTe: ['సాంబార్', 'పులుసు'],
    ingredients: 'Coriander, clove, shahzeera, ghee, black pepper, rice, curry leaves, hing, red chilli, toor dal, urad dal, turmeric and salt.', legacy: ['sambarmasala.html'] }),
  P({ slug: 'rasam', category: 'masalas', name: 'Rasam Powder', nameTe: 'రసం పొడి', pigment: '#A8361C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'For thin, peppery tamarind rasam.', summaryTe: 'పల్చని ఘాటైన చింతపండు రసం కోసం.',
    uses: ['Rasam', 'Charu'], usesTe: ['రసం', 'చారు'],
    ingredients: 'Coriander, cumin, red chilli, salt, fenugreek, asafoetida and food colour, all in powder form.', legacy: ['rasampowder.html'] }),
  P({ slug: 'idli-karam', category: 'masalas', name: 'Idli Karam', nameTe: 'ఇడ్లీ కారం', pigment: '#3E7A3A', grams: [50, 500], kg: [1],
    summary: 'Lentil and garlic podi for idli, vada, dosa and uttapam.', summaryTe: 'ఇడ్లీ, వడ, దోస, ఊతప్పంకు పప్పు వెల్లుల్లి కారం.',
    uses: ['Idli', 'Dosa', 'Uttapam'], usesTe: ['ఇడ్లీ', 'దోస', 'ఊతప్పం'],
    ingredients: 'Bengal gram dal, red gram dal, coriander, garlic, rice bran oil, cumin, chilli, turmeric, black pepper and salt.', legacy: ['idlikarammasala.html'] }),
  P({ slug: 'dosa', category: 'masalas', name: 'Dosa Masala', nameTe: 'దోస మసాలా', pigment: '#B07A22', image: false,
    summary: 'For dosa filling and dosa-side spice.', summaryTe: 'దోస ఫిల్లింగ్, కారం కోసం.',
    uses: ['Masala dosa'], usesTe: ['మసాలా దోస'] }),
  P({ slug: 'chat', category: 'masalas', name: 'Chat Masala', nameTe: 'చాట్ మసాలా', nameHi: 'चाट मसाला', pigment: '#6A4A9A', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Tangy khatta-meetha sprinkle with dry mango, black salt and pomegranate seed.', summaryTe: 'ఆమ్‌చూర్, నల్ల ఉప్పు, దానిమ్మ గింజలతో పుల్లని చాట్ మసాలా.',
    uses: ['Chaat', 'Fruit', 'Sprouts', 'Sandwiches'], usesTe: ['చాట్', 'పండ్లు', 'మొలకలు', 'శాండ్‌విచ్'],
    ingredients: 'Dry mango, coriander, black pepper, chilli, black salt, mint leaves, pomegranate seeds, citric acid and salt.',
    flipkart: FK + 'redland-chat-masala/p/itm04a3cb0e2bcd5', legacy: ['chatmasala.html'] }),
  P({ slug: 'pani-puri', category: 'masalas', name: 'Pani Puri Masala', nameTe: 'పానీ పూరి మసాలా', pigment: '#274A8A', sachets: [10], grams: [50, 500], kg: [1],
    summary: 'Mix into mint water for sharp, cooling pani puri.', summaryTe: 'పుదీనా నీటిలో కలిపితే ఘాటైన చల్లని పానీ పూరి.',
    uses: ['Pani puri', 'Jal jeera'], usesTe: ['పానీ పూరి', 'జల్ జీరా'],
    ingredients: "Rock salt, dry mango, cumin, red chilli, black salt, mint leaf, black pepper, tamarind, dry ginger and garlic, salt, asafoetida, citric acid, bishop's weed and green chilli, all in powder form.", legacy: ['panipurimasala.html'] }),
  P({ slug: 'tea', category: 'masalas', name: 'Tea Masala', nameTe: 'టీ మసాలా', nameHi: 'चाय मसाला', pigment: '#8C5A3C', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Pepper, dry ginger, clove, nutmeg and cardamom for masala chai.', summaryTe: 'మిరియాలు, శొంఠి, లవంగం, జాజికాయ, యాలకులతో మసాలా టీ.',
    uses: ['Masala chai', 'Lemon tea'], usesTe: ['మసాలా టీ', 'లెమన్ టీ'],
    ingredients: 'Black pepper, dry ginger, clove, nutmeg, mace, cardamom and cinnamon.', legacy: ['teamasala.html'] }),
  P({ slug: 'noodles-fried-rice', category: 'masalas', name: 'Noodles Fried Rice Masala', nameTe: 'నూడుల్స్ ఫ్రైడ్ రైస్ మసాలా', pigment: '#C23A1A', sachets: [10], grams: [50, 100, 500], kg: [1],
    summary: 'Quick Indo-Chinese flavour for noodles and fried rice.', summaryTe: 'నూడుల్స్, ఫ్రైడ్ రైస్‌కు తక్షణ ఇండో చైనీస్ రుచి.',
    uses: ['Noodles', 'Fried rice'], usesTe: ['నూడుల్స్', 'ఫ్రైడ్ రైస్'],
    ingredients: 'White pepper, garlic, onion, chilli, black pepper, coriander, soya beans, soya sauce, mate and salt, all in powder form.', legacy: ['noodlesfriedricemasala.html'] }),
  P({ slug: 'pasta', category: 'masalas', name: 'Pasta Masala', nameTe: 'పాస్తా మసాలా', pigment: '#A5381E', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Chilli flakes, onion and garlic for an Indian-style pasta.', summaryTe: 'చిల్లీ ఫ్లేక్స్, ఉల్లి, వెల్లుల్లితో దేశీ పాస్తా.',
    uses: ['Pasta', 'Macaroni'], usesTe: ['పాస్తా', 'మాకరోనీ'],
    ingredients: 'Red chilli flakes, soya bean, sugar, citric acid, potato flour, onion powder, garlic powder, coriander, cumin, cinnamon, purslane leaves, fenugreek, fenugreek leaf flakes, salt, black pepper and mixed spices.', legacy: ['pastamasala.html'] }),
  P({ slug: 'fryums-kurkura', category: 'masalas', name: 'Fryums Kurkura Masala', nameTe: 'ఫ్రయమ్స్ కుర్‌కురా మసాలా', pigment: '#AD4E12', sachets: [1, 5], grams: [50, 100, 200, 500],
    summary: 'Toss over hot fryums and kurkura straight from the oil.', summaryTe: 'నూనెలోంచి తీసిన వెంటనే ఫ్రయమ్స్, కుర్‌కురాపై చల్లండి.',
    uses: ['Fryums', 'Kurkura', 'Popcorn'], usesTe: ['ఫ్రయమ్స్', 'కుర్‌కురా', 'పాప్‌కార్న్'],
    ingredients: 'Red chilli, dry mango, dry onion, dry ginger and garlic, citric acid, salt, black pepper, dry tomato and black salt, all in powder form.', legacy: ['fryumsmasala.html'] }),
  P({ slug: 'potli', category: 'masalas', name: 'Potli Masala', nameTe: 'పోట్లీ మసాలా', pigment: '#1E6478', grams: [35, 50],
    summary: 'Whole spices for the potli bag, used in paya, nihari, Hyderabadi biryani and haleem.', summaryTe: 'పాయా, నిహారీ, బిర్యానీ, హలీమ్ కోసం మూట మసాలా.',
    uses: ['Paya', 'Nihari', 'Biryani', 'Haleem'], usesTe: ['పాయా', 'నిహారీ', 'బిర్యానీ', 'హలీమ్'] }),

  // ───── Pastes
  P({ slug: 'ginger-garlic-paste', category: 'pastes', name: "Kohir’s Ginger Garlic Paste", nameTe: 'అల్లం వెల్లుల్లి పేస్ట్', nameHi: 'अदरक लहसुन पेस्ट', pigment: '#C9B27C', sachets: [2, 3, 5], grams: [100, 200, 500], kg: [1, 5, 10],
    summary: 'Made with Kohir ginger, ready for gravies, biryani and marinades. Sachets to 10 kg tubs.', summaryTe: 'కోహిర్ అల్లంతో చేసిన పేస్ట్. సాషేల నుంచి 10 కిలోల టబ్‌ల వరకు.',
    uses: ['Biryani', 'Gravies', 'Marinades'], usesTe: ['బిర్యానీ', 'గ్రేవీలు', 'మారినేడ్'],
    ingredients: 'Ginger, garlic, salt and acetic acid.', flipkart: FK + 'redland-ginger-garlic-paste/p/itma03ddf8153f77', legacy: ['ggpaste.html'] }),
  P({ slug: 'ginger-garlic-paste-premium', category: 'pastes', name: 'Premium Ginger Garlic Paste', nameTe: 'ప్రీమియం అల్లం వెల్లుల్లి పేస్ట్', pigment: '#8FC3C0', sachets: [5], grams: [50, 100, 200, 500], kg: [1],
    summary: 'The premium jar, made with Kohir ginger.', summaryTe: 'కోహిర్ అల్లంతో ప్రీమియం జార్.',
    uses: ['Curries', 'Pulao', 'Paneer'], usesTe: ['కూరలు', 'పులావ్', 'పనీర్'],
    ingredients: 'Ginger, garlic, salt and acetic acid.', flipkart: FK + 'redland-premium-ginger-garlic-paste/p/itm380cab3fbac69', legacy: ['ggpastepre.html'] }),
  P({ slug: 'ginger-garlic-paste-gold', category: 'pastes', name: 'Gold Ginger Garlic Paste', nameTe: 'గోల్డ్ అల్లం వెల్లుల్లి పేస్ట్', pigment: '#E0A23A', sachets: [5], grams: [50, 100, 200, 500], kg: [1],
    summary: 'The Gold jar of Kohir ginger garlic paste.', summaryTe: 'కోహిర్ అల్లం వెల్లుల్లి పేస్ట్ గోల్డ్ జార్.',
    uses: ['Curries', 'Biryani', 'Chana'], usesTe: ['కూరలు', 'బిర్యానీ', 'చనా'],
    ingredients: 'Ginger, garlic, salt and acetic acid.', legacy: ['ggpastegold.html'] }),
];

export const categories: { slug: Category; name: string; nameTe: string; pigment: string; cover: string[] }[] = [
  { slug: 'powders', name: 'Powders', nameTe: 'పొడులు', pigment: '#E3A21A', cover: ['haldi', 'mirchi', 'dhaniya'] },
  { slug: 'masalas', name: 'Masalas', nameTe: 'మసాలాలు', pigment: '#B8321C', cover: ['chicken', 'hyderabadi-biryani', 'chat'] },
  { slug: 'pastes', name: 'Pastes', nameTe: 'పేస్ట్‌లు', pigment: '#C9B27C', cover: ['ginger-garlic-paste', 'ginger-garlic-paste-gold', 'ginger-garlic-paste-premium'] },
  { slug: 'blends', name: 'Blends', nameTe: 'మిశ్రమాలు', pigment: '#6B3A22', cover: ['garam', 'special-garam', 'bhojwar'] },
];

export const inCategory = (c: Category) => products.filter((p) => p.category === c || p.also?.includes(c));
export const bySlug = (s: string) => products.find((p) => p.slug === s)!;
export const productPath = (p: Product) => `/spices/${p.category}/${p.slug}/`;
export function packLabels(p: Product, te = false) {
  return [
    ...p.sachets.map((r) => (te ? `₹${r} సాషే` : `₹${r} sachet`)),
    ...p.grams.map((g) => (te ? `${g} గ్రా` : `${g} g`)),
    ...p.kg.map((k) => (te ? `${k} కిలో` : `${k} kg`)),
  ];
}
