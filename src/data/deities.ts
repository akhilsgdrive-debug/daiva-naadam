import type { ContentItem } from '../types';
export const deities:ContentItem[]=[
['sri-venkateswara','శ్రీ వేంకటేశ్వర స్వామి','Sri Venkateswara','తిరుమల క్షేత్రంలో కొలువైన శ్రీమన్నారాయణుని దివ్య స్వరూపం.','A form of Vishnu worshipped at the sacred Tirumala shrine.','Vishnu'],
['sri-ganesha','శ్రీ గణేశుడు','Sri Ganesha','విఘ్నాలను తొలగించే దేవునిగా, శుభారంభాలకు అధిపతిగా ఆరాధించబడే దైవం.','Revered as the remover of obstacles and patron of auspicious beginnings.','Ganesha'],
['sri-shiva','శ్రీ శివుడు','Sri Shiva','శైవ సంప్రదాయంలో పరమాత్మ స్వరూపంగా ఆరాధించబడే మహాదేవుడు.','Mahadeva, revered as the supreme divine reality in Shaiva traditions.','Shiva'],
['sri-rama','శ్రీ రాముడు','Sri Rama','ధర్మం, సత్యం, ఆదర్శ జీవనానికి ప్రతీకగా ఆరాధించబడే అవతారం.','An avatar of Vishnu revered as an ideal of dharma and integrity.','Vishnu'],
['sri-krishna','శ్రీ కృష్ణుడు','Sri Krishna','భక్తి, జ్ఞానం, ధర్మబోధకు ప్రతీకగా ఆరాధించబడే దైవం.','A divine form associated with devotion, wisdom and dharma.','Vishnu'],
['sri-durga','శ్రీ దుర్గాదేవి','Sri Durga','శక్తి, ధైర్యం, రక్షణకు ప్రతీకగా ఆరాధించబడే దేవీమాత.','The Divine Mother revered as a symbol of strength and protection.','Devi'],
['sri-lakshmi','శ్రీ లక్ష్మీదేవి','Sri Lakshmi','శ్రేయస్సు, సంపద, సౌభాగ్యానికి అధిదేవతగా ఆరాధించబడే దేవి.','The goddess associated with prosperity and wellbeing.','Devi'],
['sri-hanuman','శ్రీ హనుమంతుడు','Sri Hanuman','అచంచల భక్తి, బలం, సేవాభావానికి ప్రతీక.','Revered as an exemplar of devotion, courage and service.','Hanuman'],
['sri-subrahmanya','శ్రీ సుబ్రహ్మణ్య స్వామి','Sri Subrahmanya','జ్ఞానం, శౌర్యం, విజయానికి ప్రతీకగా ఆరాధించబడే కుమారస్వామి.','Also known as Skanda or Murugan, revered for wisdom and valour.','Subrahmanya']
].map((v,i)=>({id:`d${i+1}`,slug:v[0],type:'deity',titleTe:v[1],titleEn:v[2],descriptionTe:v[3],descriptionEn:v[4],category:v[5],tags:[v[1],v[2],v[5]],icon:'ॐ',featured:true,status:'sample',contentTe:`${v[1]} గురించి ఈ పేజీ సాధారణ భక్తి, సంప్రదాయ పరిచయాన్ని అందిస్తుంది. ఆచారాలు ప్రాంతం, కుటుంబం, సంప్రదాయానుసారం మారవచ్చు.`,contentEn:`This page offers general devotional and traditional context about ${v[2]}. Practices may vary by region, family and lineage.`,source:'Editorial overview; not a scripture quotation.'}));
