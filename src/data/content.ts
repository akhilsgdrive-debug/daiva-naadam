import type { ContentItem, ContentType } from '../types';

type Seed = Omit<ContentItem, 'id' | 'type' | 'publicationStatus' | 'tags'> & { tags?: string[] };
const make = (type: ContentType, seeds: Seed[]): ContentItem[] => seeds.map((seed, index) => ({
  ...seed,
  id: `demo-${type}-${index + 1}`,
  type,
  tags: seed.tags || [seed.category, seed.titleEn],
  publicationStatus: 'published',
}));

const editorialTe = 'ఈ పరిచయం సంప్రదాయ అవగాహన కోసం రూపొందించిన సంపాదకీయ సారాంశం. పవిత్ర గ్రంథ పాఠ్యాన్ని ప్రచురించే ముందు ప్రమాణిత ముద్రణ లేదా విశ్వసనీయ మూలంతో పరిశీలించాలి.';
const editorialEn = 'This is an editorial introduction for general devotional learning. Any sacred text added to this page must be checked against a recognised edition or a clearly credited source before publication.';

export const deities = make('deity', [
  { slug: 'sri-venkateswara', titleTe: 'శ్రీ వేంకటేశ్వర స్వామి', titleEn: 'Sri Venkateswara', descriptionTe: 'కలియుగ ప్రత్యక్ష దైవంగా భక్తులు ఆరాధించే శ్రీ మహావిష్ణువు స్వరూపం.', descriptionEn: 'A revered form of Vishnu worshipped at Tirumala.', category: 'Vishnu', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-ganesha', titleTe: 'శ్రీ గణేశుడు', titleEn: 'Sri Ganesha', descriptionTe: 'విఘ్నాలను తొలగించే దైవంగా ప్రతి శుభకార్యంలో ముందుగా పూజింపబడే దేవుడు.', descriptionEn: 'The remover of obstacles, invoked at the beginning of auspicious work.', category: 'Ganesha', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-shiva', titleTe: 'శ్రీ శివుడు', titleEn: 'Sri Shiva', descriptionTe: 'శైవ సంప్రదాయంలో పరమేశ్వరునిగా ఆరాధింపబడే మహాదేవుడు.', descriptionEn: 'Mahadeva, the supreme deity of the Shaiva tradition.', category: 'Shiva', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-rama', titleTe: 'శ్రీ రాముడు', titleEn: 'Sri Rama', descriptionTe: 'ధర్మం, సత్యం, ఆదర్శ జీవనానికి ప్రతీకగా ఆరాధింపబడే విష్ణు అవతారం.', descriptionEn: 'An avatar of Vishnu associated with dharma and exemplary conduct.', category: 'Vishnu', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-krishna', titleTe: 'శ్రీ కృష్ణుడు', titleEn: 'Sri Krishna', descriptionTe: 'భగవద్గీత ఉపదేశకుడు, భక్తి సంప్రదాయాలలో ప్రియమైన విష్ణు అవతారం.', descriptionEn: 'The teacher of the Bhagavad Gita and a beloved avatar of Vishnu.', category: 'Vishnu', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-durga', titleTe: 'శ్రీ దుర్గాదేవి', titleEn: 'Sri Durga', descriptionTe: 'శక్తి, ధైర్యం, రక్షణకు ప్రతీకగా ఆరాధింపబడే దేవి.', descriptionEn: 'The Divine Mother worshipped as strength, courage and protection.', category: 'Devi', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-lakshmi', titleTe: 'శ్రీ లక్ష్మీదేవి', titleEn: 'Sri Lakshmi', descriptionTe: 'శ్రేయస్సు, సౌభాగ్యం, సమృద్ధికి అధిష్ఠాన దేవత.', descriptionEn: 'The goddess associated with wellbeing, abundance and auspiciousness.', category: 'Devi', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-hanuman', titleTe: 'శ్రీ హనుమంతుడు', titleEn: 'Sri Hanuman', descriptionTe: 'భక్తి, బలం, సేవాభావానికి ఆదర్శంగా నిలిచే రామభక్తుడు.', descriptionEn: 'The devoted servant of Rama and an exemplar of strength and service.', category: 'Hanuman', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'sri-subrahmanya', titleTe: 'శ్రీ సుబ్రహ్మణ్య స్వామి', titleEn: 'Sri Subrahmanya', descriptionTe: 'జ్ఞానం, ధైర్యం, విజయానికి ప్రతీకగా ఆరాధింపబడే కుమారస్వామి.', descriptionEn: 'Also known as Skanda or Murugan, worshipped for wisdom and courage.', category: 'Subrahmanya', contentTe: editorialTe, contentEn: editorialEn },
]);

export const stotrams = make('stotram', [
  { slug: 'vishnu-sahasranamam', titleTe: 'విష్ణు సహస్రనామం', titleEn: 'Vishnu Sahasranamam', descriptionTe: 'శ్రీ మహావిష్ణువు వేయి నామాల స్తోత్ర సంప్రదాయం.', descriptionEn: 'The devotional tradition of reciting the thousand names of Vishnu.', category: 'Vishnu', featured: true, contentTe: editorialTe, contentEn: editorialEn, source: 'Full text intentionally omitted until a verified edition is selected.' },
  { slug: 'lalitha-sahasranamam', titleTe: 'లలితా సహస్రనామం', titleEn: 'Lalitha Sahasranamam', descriptionTe: 'లలితా త్రిపురసుందరి దేవి వేయి నామాల పవిత్ర స్తోత్రం.', descriptionEn: 'A sacred hymn of one thousand names of Lalitha Tripurasundari.', category: 'Devi', featured: true, contentTe: editorialTe, contentEn: editorialEn, source: 'Full text intentionally omitted until a verified edition is selected.' },
  { slug: 'hanuman-chalisa', titleTe: 'హనుమాన్ చాలీసా', titleEn: 'Hanuman Chalisa', descriptionTe: 'హనుమంతుని గుణాలను స్మరించే ప్రసిద్ధ భక్తి రచన.', descriptionEn: 'A widely recited devotional composition in praise of Hanuman.', category: 'Hanuman', featured: true, contentTe: editorialTe, contentEn: editorialEn, source: 'Full text intentionally omitted until a verified edition is selected.' },
  { slug: 'aditya-hrudayam', titleTe: 'ఆదిత్య హృదయం', titleEn: 'Aditya Hrudayam', descriptionTe: 'సూర్య భగవానుని స్తుతించే ప్రాచీన స్తోత్ర సంప్రదాయం.', descriptionEn: 'An ancient hymn tradition dedicated to Surya.', category: 'Surya', featured: true, contentTe: editorialTe, contentEn: editorialEn, source: 'Full text intentionally omitted until a verified edition is selected.' },
  { slug: 'kanakadhara-stotram', titleTe: 'కనకధారా స్తోత్రం', titleEn: 'Kanakadhara Stotram', descriptionTe: 'శ్రీ మహాలక్ష్మిని స్తుతించే భక్తి స్తోత్రం.', descriptionEn: 'A devotional hymn in praise of Goddess Lakshmi.', category: 'Devi', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'shiva-tandava-stotram', titleTe: 'శివ తాండవ స్తోత్రం', titleEn: 'Shiva Tandava Stotram', descriptionTe: 'శివుని తాండవ వైభవాన్ని వర్ణించే స్తోత్రం.', descriptionEn: 'A hymn celebrating the majesty of Shiva’s cosmic dance.', category: 'Shiva', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'lingashtakam', titleTe: 'లింగాష్టకం', titleEn: 'Lingashtakam', descriptionTe: 'శివలింగ మహిమను స్మరించే అష్టక స్తోత్రం.', descriptionEn: 'An eight-verse hymn honouring the Shiva Linga.', category: 'Shiva', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'venkateswara-suprabhatam', titleTe: 'వేంకటేశ్వర సుప్రభాతం', titleEn: 'Venkateswara Suprabhatam', descriptionTe: 'శ్రీ వేంకటేశ్వర స్వామిని మేల్కొలిపే ప్రాతఃకాల ప్రార్థనా సంప్రదాయం.', descriptionEn: 'A morning prayer tradition offered to Sri Venkateswara.', category: 'Vishnu', contentTe: editorialTe, contentEn: editorialEn },
]);

export const mantras = make('mantra', [
  { slug: 'om-namo-narayanaya', titleTe: 'ఓం నమో నారాయణాయ', titleEn: 'Om Namo Narayanaya', descriptionTe: 'నారాయణునికి నమస్కారాన్ని వ్యక్తం చేసే వైష్ణవ మంత్రం.', descriptionEn: 'A Vaishnava mantra expressing reverence to Narayana.', category: 'Vishnu', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'om-namah-shivaya', titleTe: 'ఓం నమః శివాయ', titleEn: 'Om Namah Shivaya', descriptionTe: 'శివునికి అంకితమైన పంచాక్షరీ మంత్ర సంప్రదాయం.', descriptionEn: 'The five-syllabled mantra tradition dedicated to Shiva.', category: 'Shiva', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'ganesha-mantra', titleTe: 'గణేశ మంత్రం', titleEn: 'Ganesha Mantra', descriptionTe: 'గణపతిని స్మరించే ప్రార్థనా మంత్ర పరిచయం.', descriptionEn: 'An introduction to mantra practice associated with Ganesha.', category: 'Ganesha', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'gayatri-mantra-guide', titleTe: 'గాయత్రీ మంత్ర పరిచయం', titleEn: 'Gayatri Mantra Guide', descriptionTe: 'గాయత్రీ మంత్ర సంప్రదాయం, సందర్భం గురించి బాధ్యతాయుత పరిచయం.', descriptionEn: 'A responsible introduction to the tradition and context of the Gayatri Mantra.', category: 'Vedic', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'mahalakshmi-mantra', titleTe: 'మహాలక్ష్మీ మంత్ర పరిచయం', titleEn: 'Mahalakshmi Mantra Guide', descriptionTe: 'లక్ష్మీదేవి ఆరాధనలో మంత్ర సంప్రదాయాల పరిచయం.', descriptionEn: 'An introduction to mantra traditions in Lakshmi worship.', category: 'Devi', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'hanuman-mantra', titleTe: 'హనుమాన్ మంత్ర పరిచయం', titleEn: 'Hanuman Mantra Guide', descriptionTe: 'హనుమంతుని స్మరణకు సంబంధించిన మంత్ర సంప్రదాయాల పరిచయం.', descriptionEn: 'An introduction to mantra traditions associated with Hanuman.', category: 'Hanuman', contentTe: editorialTe, contentEn: editorialEn },
]);

export const songs = make('song', [
  { slug: 'morning-devotional', titleTe: 'ప్రాతఃకాల భక్తి గీతాలు', titleEn: 'Morning Devotional Songs', descriptionTe: 'ప్రశాంతమైన ఉదయ ప్రార్థనలకు ప్లేలిస్ట్ విభాగం.', descriptionEn: 'A playlist category for peaceful morning prayer.', category: 'Morning', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'evening-bhajans', titleTe: 'సాయంత్ర భజనలు', titleEn: 'Evening Bhajans', descriptionTe: 'సాయంత్ర దీపారాధన సమయానికి భజనల విభాగం.', descriptionEn: 'A bhajan category for evening worship.', category: 'Evening', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'vishnu-songs', titleTe: 'విష్ణు భక్తి గీతాలు', titleEn: 'Vishnu Songs', descriptionTe: 'శ్రీ మహావిష్ణువు రూపాలకు అంకితమైన గీతాల విభాగం.', descriptionEn: 'Songs dedicated to Vishnu and his forms.', category: 'Vishnu', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'shiva-songs', titleTe: 'శివ భక్తి గీతాలు', titleEn: 'Shiva Songs', descriptionTe: 'మహాదేవునికి అంకితమైన గీతాల విభాగం.', descriptionEn: 'Songs dedicated to Mahadeva.', category: 'Shiva', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'devi-songs', titleTe: 'దేవి భక్తి గీతాలు', titleEn: 'Devi Songs', descriptionTe: 'అమ్మవారి ఆరాధనకు అంకితమైన గీతాల విభాగం.', descriptionEn: 'Songs dedicated to the Divine Mother.', category: 'Devi', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'hanuman-songs', titleTe: 'హనుమాన్ భక్తి గీతాలు', titleEn: 'Hanuman Songs', descriptionTe: 'ఆంజనేయ స్వామికి అంకితమైన గీతాల విభాగం.', descriptionEn: 'Songs dedicated to Hanuman.', category: 'Hanuman', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
  { slug: 'telugu-classics', titleTe: 'తెలుగు భక్తి గీతాల క్లాసిక్స్', titleEn: 'Telugu Devotional Classics', descriptionTe: 'తెలుగు భక్తి సంగీత వారసత్వానికి ప్రత్యేక విభాగం.', descriptionEn: 'A category celebrating Telugu devotional music heritage.', category: 'Telugu', contentTe: 'లైసెన్స్ పొందిన ఆడియో ఇంకా జోడించలేదు.', contentEn: 'No licensed audio has been added yet.' },
]);

export const temples = make('temple', [
  { slug: 'tirumala-tirupati', titleTe: 'తిరుమల తిరుపతి దేవస్థానం', titleEn: 'Tirumala Tirupati', descriptionTe: 'తిరుమలలోని శ్రీ వేంకటేశ్వర స్వామి ఆలయం.', descriptionEn: 'The renowned hill temple of Sri Venkateswara at Tirumala.', category: 'Andhra Pradesh', location: 'Tirumala, Andhra Pradesh, India', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'srisailam', titleTe: 'శ్రీశైలం మల్లికార్జున స్వామి', titleEn: 'Srisailam Mallikarjuna', descriptionTe: 'నల్లమల కొండల్లోని శ్రీ మల్లికార్జున స్వామి క్షేత్రం.', descriptionEn: 'The sacred Mallikarjuna temple in the Nallamala hills.', category: 'Andhra Pradesh', location: 'Srisailam, Andhra Pradesh, India', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'yadadri', titleTe: 'యాదాద్రి లక్ష్మీ నరసింహ స్వామి', titleEn: 'Yadadri Lakshmi Narasimha', descriptionTe: 'తెలంగాణలోని శ్రీ లక్ష్మీ నరసింహ స్వామి క్షేత్రం.', descriptionEn: 'The Sri Lakshmi Narasimha temple at Yadadri.', category: 'Telangana', location: 'Yadadri, Telangana, India', featured: true, contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'bhadrachalam', titleTe: 'భద్రాచలం శ్రీ రామాలయం', titleEn: 'Bhadrachalam Sri Rama Temple', descriptionTe: 'గోదావరి తీరంలోని ప్రసిద్ధ శ్రీ సీతారామచంద్ర స్వామి క్షేత్రం.', descriptionEn: 'The celebrated Sri Sita Ramachandra Swamy temple on the Godavari.', category: 'Telangana', location: 'Bhadrachalam, Telangana, India', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'kanipakam', titleTe: 'కాణిపాకం వినాయక స్వామి', titleEn: 'Kanipakam Vinayaka', descriptionTe: 'చిత్తూరు జిల్లాలోని ప్రసిద్ధ శ్రీ వరసిద్ధి వినాయక స్వామి ఆలయం.', descriptionEn: 'The Sri Varasiddhi Vinayaka temple in Chittoor district.', category: 'Andhra Pradesh', location: 'Kanipakam, Andhra Pradesh, India', contentTe: editorialTe, contentEn: editorialEn },
  { slug: 'srikalahasti', titleTe: 'శ్రీకాళహస్తి దేవస్థానం', titleEn: 'Srikalahasti Temple', descriptionTe: 'శైవ సంప్రదాయంలో విశిష్ట స్థానం కలిగిన శ్రీకాళహస్తీశ్వర ఆలయం.', descriptionEn: 'A major Shaiva temple dedicated to Sri Kalahasteeswara.', category: 'Andhra Pradesh', location: 'Srikalahasti, Andhra Pradesh, India', contentTe: editorialTe, contentEn: editorialEn },
]);

const festivalBasis = 'Dates vary by lunar calendar. Displayed without a fixed date until checked for the selected year and Asia/Kolkata timezone.';
export const festivals = make('festival', [
  ['ugadi','ఉగాది','Ugadi','తెలుగు నూతన సంవత్సర ఆరంభాన్ని సూచించే పండుగ.','The festival marking the Telugu New Year.'],
  ['sri-rama-navami','శ్రీ రామ నవమి','Sri Rama Navami','శ్రీ రాముని జన్మోత్సవంగా జరుపుకునే పర్వదినం.','The festival commemorating the birth of Sri Rama.'],
  ['hanuman-jayanti','హనుమాన్ జయంతి','Hanuman Jayanti','హనుమంతుని ఆరాధనకు అంకితమైన పర్వదినం.','A festival dedicated to the worship of Hanuman.'],
  ['vinayaka-chavithi','వినాయక చవితి','Vinayaka Chavithi','శ్రీ గణేశుని ఆరాధించే ప్రధాన పండుగ.','A major festival dedicated to Ganesha.'],
  ['krishna-janmashtami','కృష్ణ జన్మాష్టమి','Krishna Janmashtami','శ్రీ కృష్ణుని జన్మోత్సవం.','The festival celebrating the birth of Sri Krishna.'],
  ['dasara','దసరా','Dasara','దేవి ఆరాధన, ధర్మ విజయాన్ని స్మరించే ఉత్సవ కాలం.','A festival season honouring the Goddess and the victory of dharma.'],
  ['deepavali','దీపావళి','Deepavali','దీపాల వెలుగుతో జరుపుకునే భారతీయ పండుగ.','The Indian festival celebrated with the light of lamps.'],
  ['maha-shivaratri','మహా శివరాత్రి','Maha Shivaratri','శివారాధనకు అంకితమైన పవిత్ర రాత్రి.','A sacred night dedicated to Shiva worship.'],
  ['vaikuntha-ekadashi','వైకుంఠ ఏకాదశి','Vaikuntha Ekadashi','విష్ణు ఆరాధనలో విశిష్టమైన ఏకాదశి.','An especially significant Ekadashi in Vishnu worship.'],
  ['karthika-masam','కార్తీక మాసం','Karthika Masam','దీపారాధన, నియమాలకు ప్రాధాన్యమిచ్చే పవిత్ర మాసం.','A sacred month associated with lamps and devotional observances.'],
].map(([slug,titleTe,titleEn,descriptionTe,descriptionEn]) => ({ slug, titleTe, titleEn, descriptionTe, descriptionEn, category: 'Festival Calendar', dateBasis: festivalBasis, contentTe: editorialTe, contentEn: editorialEn })));

export const articles = make('article', [
  ['bhagavad-gita','భగవద్గీత పరిచయం','Introduction to the Bhagavad Gita','కర్తవ్యం, యోగం, ఆత్మజ్ఞానంపై సంభాషణకు పరిచయం.','An introduction to its dialogue on duty, yoga and self-knowledge.','Scripture'],
  ['ramayana','రామాయణ పరిచయం','Introduction to the Ramayana','రామకథ, ధర్మం, ఆదర్శాలపై సంపాదకీయ పరిచయం.','An editorial introduction to the story of Rama, dharma and ideals.','Itihasa'],
  ['mahabharata','మహాభారత పరిచయం','Introduction to the Mahabharata','భారతీయ ఇతిహాస సంప్రదాయంలోని మహాకావ్యానికి పరిచయం.','An introduction to the great epic in the Indian itihasa tradition.','Itihasa'],
  ['upanishads','ఉపనిషత్తుల పరిచయం','Introduction to the Upanishads','ఆత్మ, బ్రహ్మం, జ్ఞాన విచారణలపై గ్రంథ సంప్రదాయ పరిచయం.','An introduction to texts exploring self, ultimate reality and knowledge.','Scripture'],
  ['puranas','పురాణాల పరిచయం','Introduction to the Puranas','పురాణ సాహిత్య వైవిధ్యానికి సంక్షిప్త మార్గదర్శి.','A concise guide to the diversity of Purana literature.','Scripture'],
  ['sanatana-dharma','సనాతన ధర్మం','Sanatana Dharma','విభిన్న సంప్రదాయాలు, ఆచారాలు, తత్వాలపై సమతుల్య పరిచయం.','A balanced introduction to diverse traditions, practices and philosophies.','Tradition'],
  ['daily-practice','నిత్య ఆధ్యాత్మిక సాధన','Daily Spiritual Practice','స్మరణ, పఠనం, ధ్యానం కోసం సరళమైన దినచర్య సూచనలు.','Simple ideas for remembrance, reading and contemplation.','Practice'],
  ['indian-traditions','భారతీయ సంప్రదాయాలు','Indian Traditions','ప్రాంతానుసారం మారే ఆచారాలను గౌరవంగా అర్థం చేసుకునే మార్గదర్శి.','A respectful guide to practices that vary by region and community.','Tradition'],
].map(([slug,titleTe,titleEn,descriptionTe,descriptionEn,category]) => ({ slug, titleTe, titleEn, descriptionTe, descriptionEn, category, contentTe: editorialTe, contentEn: editorialEn })));

export const sampleContent: ContentItem[] = [...deities, ...stotrams, ...mantras, ...songs, ...temples, ...festivals, ...articles];

export const collectionByType: Record<ContentType, string> = {
  deity: 'deities', stotram: 'stotrams', mantra: 'mantras', song: 'songs', temple: 'temples', festival: 'festivals', article: 'articles',
};
