import type { ContentType } from '../types';
import { deities } from './deities'; import { stotrams } from './stotrams'; import { mantras } from './mantras'; import { songs } from './songs'; import { temples } from './temples'; import { festivals } from './festivals'; import { articles } from './articles';
export { deities,stotrams,mantras,songs,temples,festivals,articles };
export const content=[...deities,...stotrams,...mantras,...songs,...temples,...festivals,...articles];
export const typeMeta:Record<ContentType,{te:string;en:string;introTe:string;introEn:string}>={
 deity:{te:'దేవతలు',en:'Gods & Goddesses',introTe:'దైవ స్వరూపాలు, ఆరాధనా పరంపరల పరిచయం.',introEn:'Introductions to divine forms and worship traditions.'},
 stotram:{te:'స్తోత్రాలు',en:'Stotrams',introTe:'మూలపాఠ ధృవీకరణకు ప్రాధాన్యమిచ్చే భక్తి గ్రంథాలయం.',introEn:'A devotional library prioritising source-text verification.'},
 mantra:{te:'మంత్రాలు',en:'Mantras',introTe:'సందర్భం, ఉచ్చారణ పట్ల గౌరవంతో మంత్రాల పరిచయం.',introEn:'Mantra introductions respectful of context and pronunciation.'},
 song:{te:'భక్తి గీతాలు',en:'Devotional Songs',introTe:'అధీకృత ఆడియోతో కూడిన భక్తి సంగీత విభాగాలు.',introEn:'Devotional music categories prepared for authorised audio.'},
 temple:{te:'దేవాలయాలు',en:'Temples',introTe:'ఆలయ ప్రాముఖ్యత, ధృవీకరించిన సందర్శక సమాచారానికి మార్గం.',introEn:'Temple significance and links to verified visitor information.'},
 festival:{te:'పండుగలు',en:'Festivals',introTe:'ప్రాంతీయ క్యాలెండర్ భేదాలను గౌరవించే పండుగల పరిచయం.',introEn:'Festival guides respecting regional calendar differences.'},
 article:{te:'ఆధ్యాత్మిక జ్ఞానం',en:'Spiritual Knowledge',introTe:'శాస్త్రాలు, ఇతిహాసాలు, తత్వం, నిత్య సాధనపై వ్యాసాలు.',introEn:'Editorial reading on scripture, epics, philosophy and daily practice.'}};
export const findContent=(slug:string)=>content.find(x=>x.slug===slug);
export const byType=(type:ContentType)=>content.filter(x=>x.type===type);
