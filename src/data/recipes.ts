// Recipes adapted from the cooking notes RedLand published for each masala. Quantities are RedLand's; wording is cleaned up.
export interface Recipe {
  slug: string; title: string; titleTe: string; products: string[]; minutes: number; serves: number; image: string;
  intro: string; introTe: string;
  ingredients: string[]; ingredientsTe: string[];
  steps: string[]; stepsTe: string[];
  note: string; noteTe: string;
}
export const recipes: Recipe[] = [
  {
    slug: 'hyderabadi-biryani', title: 'Hyderabadi dum biryani', titleTe: 'హైదరాబాదీ దమ్ బిర్యానీ', products: ['hyderabadi-biryani', 'ginger-garlic-paste', 'mirchi', 'haldi'], minutes: 180, serves: 6, image: 'biryani',
    intro: 'Marinated meat, half-cooked rice and a slow finish in a closed pot. This follows the method printed for our Hyderabadi biryani masala.',
    introTe: 'మారినేట్ చేసిన మాంసం, సగం ఉడికిన అన్నం, మూత పెట్టిన పాత్రలో నెమ్మదిగా దమ్. ఇది మా హైదరాబాదీ బిర్యానీ మసాలా పద్ధతి.',
    ingredients: ['1 kg mutton or chicken', '750 g basmati rice', '200 g ghee', 'Onions, sliced', '25 g RedLand Hyderabadi Biryani Masala', '4 tsp RedLand Ginger Garlic Paste', '3 tsp RedLand chilli powder', '1 tsp RedLand turmeric powder', '200 g curd', 'Juice of 3 lemons', '5 to 8 green chillies', 'Coriander, mint, tomato paste, whole garam masala and salt'],
    ingredientsTe: ['1 కిలో మటన్ లేదా చికెన్', '750 గ్రా బాస్మతి బియ్యం', '200 గ్రా నెయ్యి', 'సన్నగా తరిగిన ఉల్లిపాయలు', '25 గ్రా RedLand హైదరాబాదీ బిర్యానీ మసాలా', '4 టీస్పూన్ల RedLand అల్లం వెల్లుల్లి పేస్ట్', '3 టీస్పూన్ల RedLand కారం', '1 టీస్పూన్ RedLand పసుపు', '200 గ్రా పెరుగు', '3 నిమ్మకాయల రసం', '5 నుంచి 8 పచ్చిమిర్చి', 'కొత్తిమీర, పుదీనా, టమాటా పేస్ట్, గరం మసాలా దినుసులు, ఉప్పు'],
    steps: ['Heat the ghee and fry the onions until brown and crisp.', 'Mix the chilli powder, turmeric, biryani masala, ginger garlic paste, curd, fried onions, lemon juice, green chillies, herbs, tomato paste, whole spices and salt into a paste.', 'Coat the meat well and leave it for 2 hours.', 'Boil the rice until half cooked.', 'Layer the rice over the meat in a heavy non-stick pot, cover tightly and cook on low heat for about 20 minutes, until the meat is tender.', 'Rest for 10 minutes before opening.'],
    stepsTe: ['నెయ్యి వేడి చేసి ఉల్లిపాయలు బంగారు రంగు వచ్చే వరకు వేయించండి.', 'కారం, పసుపు, బిర్యానీ మసాలా, అల్లం వెల్లుల్లి పేస్ట్, పెరుగు, వేయించిన ఉల్లిపాయలు, నిమ్మరసం, పచ్చిమిర్చి, ఆకుకూరలు, టమాటా పేస్ట్, ఉప్పు కలపండి.', 'మాంసానికి బాగా పట్టించి 2 గంటలు ఉంచండి.', 'బియ్యం సగం ఉడికించండి.', 'బరువైన పాత్రలో మాంసంపై అన్నం పరిచి, గట్టిగా మూత పెట్టి సన్నని మంటపై మాంసం మెత్తబడే వరకు ఉడికించండి.', '10 నిమిషాలు ఉంచి తెరవండి.'],
    note: 'Mutton needs longer than chicken. Check it before serving.', noteTe: 'చికెన్ కంటే మటన్‌కు ఎక్కువ సమయం పడుతుంది. వడ్డించే ముందు చూసుకోండి.',
  },
  {
    slug: 'chicken-65', title: 'Chicken 65', titleTe: 'చికెన్ 65', products: ['chicken-65', 'mirchi'], minutes: 90, serves: 4, image: 'chicken65',
    intro: 'Boneless chicken, one hour in the marinade, then fried and tossed with curry leaves.', introTe: 'బోన్‌లెస్ చికెన్ గంట మారినేట్ చేసి, వేయించి, కరివేపాకుతో కలపండి.',
    ingredients: ['500 g boneless chicken, in 2 inch pieces', '2 tbsp RedLand Chicken 65 Masala', '1 egg', '1 lemon', '1 tbsp chilli sauce', '1 tbsp vinegar', '10 garlic cloves, chopped', '6 green chillies', '1 cup curd', '20 to 30 curry leaves', 'Coriander leaves, oil for frying and salt'],
    ingredientsTe: ['500 గ్రా బోన్‌లెస్ చికెన్ ముక్కలు', '2 టేబుల్ స్పూన్ల RedLand చికెన్ 65 మసాలా', '1 గుడ్డు', '1 నిమ్మకాయ', '1 టేబుల్ స్పూన్ చిల్లీ సాస్', '1 టేబుల్ స్పూన్ వెనిగర్', '10 వెల్లుల్లి రెబ్బలు', '6 పచ్చిమిర్చి', '1 కప్పు పెరుగు', '20 నుంచి 30 కరివేపాకులు', 'కొత్తిమీర, నూనె, ఉప్పు'],
    steps: ['Mix the chicken with the masala, lemon juice, egg, chilli sauce, vinegar and salt.', 'Leave it to marinate for 1 hour.', 'Deep fry until cooked through and crisp.', 'In a separate pan, warm a little oil and add curry leaves, garlic and green chillies, then the curd.', 'Add the fried chicken and toss on high heat until coated.', 'Garnish with coriander and serve hot.'],
    stepsTe: ['చికెన్‌లో మసాలా, నిమ్మరసం, గుడ్డు, చిల్లీ సాస్, వెనిగర్, ఉప్పు కలపండి.', 'గంట సేపు ఉంచండి.', 'లోపల ఉడికి కరకరలాడే వరకు నూనెలో వేయించండి.', 'వేరే పాన్‌లో కొద్ది నూనెలో కరివేపాకు, వెల్లుల్లి, పచ్చిమిర్చి వేసి పెరుగు కలపండి.', 'వేయించిన చికెన్ వేసి పెద్ద మంటపై కలపండి.', 'కొత్తిమీర చల్లి వేడిగా వడ్డించండి.'],
    note: 'The same method works with cauliflower for gobi 65.', noteTe: 'ఇదే పద్ధతిలో కాలీఫ్లవర్‌తో గోబీ 65 చేయవచ్చు.',
  },
  {
    slug: 'sambar', title: 'Everyday sambar', titleTe: 'రోజువారీ సాంబార్', products: ['sambar', 'haldi'], minutes: 45, serves: 4, image: 'sambar',
    intro: 'Toor dal, vegetables, tamarind and our sambar masala.', introTe: 'కందిపప్పు, కూరగాయలు, చింతపండు, మా సాంబార్ పొడి.',
    ingredients: ['125 g toor dal', '1 litre water', '1 tsp RedLand turmeric powder', '1 tsp ghee', 'Onion and vegetables of your choice, diced', '4 to 5 tsp RedLand Sambar Masala', 'Tamarind extract and salt', 'Mustard seeds, dry red chilli and curry leaves for tempering', 'Coconut and coriander to garnish'],
    ingredientsTe: ['125 గ్రా కందిపప్పు', '1 లీటర్ నీరు', '1 టీస్పూన్ RedLand పసుపు', '1 టీస్పూన్ నెయ్యి', 'ఉల్లిపాయ, మీకిష్టమైన కూరగాయ ముక్కలు', '4 నుంచి 5 టీస్పూన్ల RedLand సాంబార్ పొడి', 'చింతపండు రసం, ఉప్పు', 'తాలింపుకు ఆవాలు, ఎండుమిర్చి, కరివేపాకు', 'కొబ్బరి, కొత్తిమీర'],
    steps: ['Cook the dal in the water with turmeric and ghee until half done.', 'Add the onion and vegetables and cook until tender.', 'Add the sambar masala, salt and tamarind extract.', 'Simmer for 10 minutes.', 'Temper with mustard seeds, red chilli and curry leaves.', 'Garnish with coconut and coriander.'],
    stepsTe: ['పసుపు, నెయ్యితో పప్పును సగం ఉడికించండి.', 'ఉల్లిపాయ, కూరగాయలు వేసి మెత్తగా ఉడికించండి.', 'సాంబార్ పొడి, ఉప్పు, చింతపండు రసం కలపండి.', '10 నిమిషాలు మరిగించండి.', 'ఆవాలు, ఎండుమిర్చి, కరివేపాకుతో తాలింపు వేయండి.', 'కొబ్బరి, కొత్తిమీర చల్లండి.'],
    note: 'Serve with idli, rice or dosa.', noteTe: 'ఇడ్లీ, అన్నం లేదా దోసతో వడ్డించండి.',
  },
  {
    slug: 'pani-puri', title: 'Pani puri water for 100 puris', titleTe: '100 పూరీలకు పానీ పూరి నీరు', products: ['pani-puri', 'aamchoor'], minutes: 40, serves: 10, image: 'panipuri',
    intro: 'A sharp mint water, built on our pani puri masala.', introTe: 'మా పానీ పూరి మసాలాతో ఘాటైన పుదీనా నీరు.',
    ingredients: ['2 cups mint leaves', '8 to 10 green chillies', '1 piece ginger', '1 sour lime', '1.5 litres water', '2 tbsp RedLand Pani Puri Masala', 'A little RedLand Aamchoor powder, for extra tang', 'Boiled potato, boiled green peas and soaked salted boondi', 'Salt to taste'],
    ingredientsTe: ['2 కప్పుల పుదీనా', '8 నుంచి 10 పచ్చిమిర్చి', 'అల్లం ముక్క', '1 పుల్లని నిమ్మ', '1.5 లీటర్ల నీరు', '2 టేబుల్ స్పూన్ల RedLand పానీ పూరి మసాలా', 'కొద్దిగా RedLand ఆమ్‌చూర్', 'ఉడికించిన ఆలూ, బఠానీ, నానబెట్టిన బూందీ', 'ఉప్పు'],
    steps: ['Grind the mint, green chillies, ginger and lime to a paste.', 'Stir into the water and add salt.', 'Add the pani puri masala and, if you like, aamchoor.', 'Chill and strain.', 'Serve with the potato, peas and boondi as filling.'],
    stepsTe: ['పుదీనా, పచ్చిమిర్చి, అల్లం, నిమ్మ రుబ్బండి.', 'నీటిలో కలిపి ఉప్పు వేయండి.', 'పానీ పూరి మసాలా, కావాలంటే ఆమ్‌చూర్ కలపండి.', 'చల్లబరిచి వడకట్టండి.', 'ఆలూ, బఠానీ, బూందీతో వడ్డించండి.'],
    note: 'Make it a few hours ahead. The flavour improves as it chills.', noteTe: 'కొన్ని గంటల ముందు చేస్తే రుచి ఇంకా బాగుంటుంది.',
  },
  {
    slug: 'pav-bhaji', title: 'Pav bhaji', titleTe: 'పావ్ భాజీ', products: ['pav-bhaji', 'mirchi', 'ginger-garlic-paste'], minutes: 50, serves: 4, image: 'pavbhaji',
    intro: 'Mashed vegetables, butter and pav bhaji masala.', introTe: 'మెదిపిన కూరగాయలు, వెన్న, పావ్ భాజీ మసాలా.',
    ingredients: ['500 g boiled potato, peas, cauliflower and capsicum', '2 onions and 2 tomatoes, chopped', '2 tsp RedLand Ginger Garlic Paste', '1 tbsp RedLand Pav Bhaji Masala', 'RedLand chilli powder and salt', '2 tbsp oil, butter, coriander', 'Pav, chopped raw onion and lemon'],
    ingredientsTe: ['500 గ్రా ఉడికించిన ఆలూ, బఠానీ, కాలీఫ్లవర్, క్యాప్సికం', '2 ఉల్లిపాయలు, 2 టమాటాలు', '2 టీస్పూన్ల RedLand అల్లం వెల్లుల్లి పేస్ట్', '1 టేబుల్ స్పూన్ RedLand పావ్ భాజీ మసాలా', 'RedLand కారం, ఉప్పు', '2 టేబుల్ స్పూన్ల నూనె, వెన్న, కొత్తిమీర', 'పావ్, పచ్చి ఉల్లిపాయ, నిమ్మకాయ'],
    steps: ['Soften the ginger garlic paste and onions in the oil.', 'Add the tomatoes, pav bhaji masala, chilli powder and salt, and roast.', 'Add the boiled vegetables and cook, mashing, for 2 to 3 minutes.', 'Finish with butter and coriander.', 'Serve with hot buttered pav, raw onion and lemon.'],
    stepsTe: ['నూనెలో అల్లం వెల్లుల్లి పేస్ట్, ఉల్లిపాయలు మెత్తబడే వరకు వేయించండి.', 'టమాటా, పావ్ భాజీ మసాలా, కారం, ఉప్పు వేసి వేయించండి.', 'కూరగాయలు వేసి 2, 3 నిమిషాలు మెదుపుతూ ఉడికించండి.', 'వెన్న, కొత్తిమీర వేయండి.', 'వెన్న రాసిన పావ్, ఉల్లిపాయ, నిమ్మతో వడ్డించండి.'],
    note: 'A splash of hot water loosens the bhaji if it thickens.', noteTe: 'భాజీ గట్టిపడితే కొద్దిగా వేడి నీరు కలపండి.',
  },
  {
    slug: 'mutton-curry', title: 'Pressure cooker mutton curry', titleTe: 'కుక్కర్ మటన్ కూర', products: ['mutton', 'garam', 'ginger-garlic-paste', 'mirchi'], minutes: 100, serves: 4, image: 'mutton',
    intro: 'Marinate for an hour, then let the pressure cooker do the slow work.', introTe: 'గంట మారినేట్ చేసి, కుక్కర్‌లో ఉడికించండి.',
    ingredients: ['500 g mutton', '4 tbsp strained curd', '2 tomatoes and 1 green chilli', '2 tsp RedLand Ginger Garlic Paste', '1 tsp RedLand chilli powder', '½ tsp RedLand turmeric powder', '2 onions, sliced', '4 tbsp butter', '3 tbsp RedLand Mutton Masala', '1 tbsp RedLand Garam Masala', 'Salt and 3 cups water'],
    ingredientsTe: ['500 గ్రా మటన్', '4 టేబుల్ స్పూన్ల వడకట్టిన పెరుగు', '2 టమాటాలు, 1 పచ్చిమిర్చి', '2 టీస్పూన్ల RedLand అల్లం వెల్లుల్లి పేస్ట్', '1 టీస్పూన్ RedLand కారం', '½ టీస్పూన్ RedLand పసుపు', '2 ఉల్లిపాయలు', '4 టేబుల్ స్పూన్ల వెన్న', '3 టేబుల్ స్పూన్ల RedLand మటన్ మసాలా', '1 టేబుల్ స్పూన్ RedLand గరం మసాలా', 'ఉప్పు, 3 కప్పుల నీరు'],
    steps: ['Mix the mutton with the curd, tomatoes, chilli, ginger garlic paste, chilli powder, turmeric and salt. Leave for 1 hour.', 'Melt the butter in the cooker and fry the onions until crisp.', 'Add the marinated mutton and the mutton masala and stir well.', 'Add 3 cups of water and pressure cook for about 10 minutes, or until tender.', 'Sprinkle with garam masala and serve with onion rings, with paratha or rice.'],
    stepsTe: ['మటన్‌లో పెరుగు, టమాటా, మిర్చి, అల్లం వెల్లుల్లి పేస్ట్, కారం, పసుపు, ఉప్పు కలిపి గంట ఉంచండి.', 'కుక్కర్‌లో వెన్న కరిగించి ఉల్లిపాయలు కరకరలాడే వరకు వేయించండి.', 'మటన్, మటన్ మసాలా వేసి కలపండి.', '3 కప్పుల నీరు పోసి మెత్తబడే వరకు కుక్కర్‌లో ఉడికించండి.', 'గరం మసాలా చల్లి పరాటా లేదా అన్నంతో వడ్డించండి.'],
    note: 'Cooking time depends on the cut and the cooker. Check tenderness before serving.', noteTe: 'మాంసం, కుక్కర్‌ను బట్టి సమయం మారుతుంది.',
  },
];
