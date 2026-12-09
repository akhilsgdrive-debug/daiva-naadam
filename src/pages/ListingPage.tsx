import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { AudioPlayer } from '../components/AudioPlayer';
import { ContentCard } from '../components/ContentCard';
import { Seo } from '../components/Seo';
import { useCatalog } from '../contexts/CatalogContext';
import { useLanguage } from '../contexts/LanguageContext';
import { searchContent } from '../utils/search';
import type { ContentType } from '../types';

const settings: Record<ContentType, { te: string; en: string; descTe: string; descEn: string; path: string }> = {
  deity: { te:'దేవతలు', en:'Gods & Goddesses', descTe:'భారతీయ భక్తి సంప్రదాయాల్లో ఆరాధింపబడే దేవతల పరిచయాలు.', descEn:'Introductions to deities worshipped across Indian devotional traditions.', path:'deities' },
  stotram: { te:'స్తోత్రాలు', en:'Stotrams', descTe:'మూల నిర్ధారణతో ప్రచురించబడే స్తోత్రాలు, అర్థాలు, పఠన మార్గదర్శకాలు.', descEn:'Stotrams, meanings and reading guides published with source review.', path:'stotrams' },
  mantra: { te:'మంత్రాలు', en:'Mantras', descTe:'గౌరవంతో, సందర్భ వివరణతో రూపొందించిన మంత్ర పరిచయాలు.', descEn:'Respectful mantra introductions with cultural and devotional context.', path:'mantras' },
  song: { te:'భక్తి గీతాలు', en:'Devotional Songs', descTe:'అనుమతి పొందిన ఆడియో కోసం సంగీత వేదిక.', descEn:'A music home reserved for authorised devotional audio.', path:'songs' },
  temple: { te:'దేవాలయాలు', en:'Temples', descTe:'ఆలయ చరిత్ర, ప్రాధాన్యం, స్థానం కోసం జాగ్రత్తగా రూపొందించిన మార్గదర్శి.', descEn:'A careful guide to temple history, significance and location.', path:'temples' },
  festival: { te:'పండుగలు', en:'Festivals', descTe:'సంవత్సరం, ప్రాంతం, సమయ మండలాన్ని పరిగణించే పండుగల మార్గదర్శి.', descEn:'A festival guide designed around year, region and timezone.', path:'festivals' },
  article: { te:'ఆధ్యాత్మికం', en:'Spiritual Knowledge', descTe:'గ్రంథాలు, సంప్రదాయాలు, నిత్య సాధనపై సంపాదకీయ వ్యాసాలు.', descEn:'Editorial guides to scriptures, traditions and daily practice.', path:'spiritual' },
};
export function ListingPage({ type }: { type: ContentType }) {
  const { items, loading } = useCatalog(); const { language, text } = useLanguage(); const [query,setQuery] = useState('');
  const setting = settings[type]; const filtered = useMemo(() => searchContent(items,query,type),[items,query,type]);
  return <>
    <Seo title={language === 'te' ? setting.te : setting.en} description={language === 'te' ? setting.descTe : setting.descEn} path={`/${setting.path}`} />
    <section className="page-hero"><span className="eyebrow">దైవనాదం • DAIVA NAADAM</span><h1>{language === 'te' ? setting.te : setting.en}</h1><p>{language === 'te' ? setting.descTe : setting.descEn}</p></section>
    <section className="page-width listing-content">
      {type === 'song' && <AudioPlayer tracks={filtered} />}
      <div className="filter-bar"><Search/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={text(`${setting.te} వెతకండి…`, `Search ${setting.en.toLowerCase()}…`)} /><span>{filtered.length} {text('ఫలితాలు', 'results')}</span></div>
      {type === 'festival' && <div className="notice"><span className="notice-icon">కా</span><div><strong>{text('తేదీలపై గమనిక', 'A note about dates')}</strong><p>{text('హిందూ పండుగ తేదీలు చాంద్రమాన పంచాంగం, ప్రాంతం, సమయ మండలం ఆధారంగా మారవచ్చు. ధృవీకరించిన సంవత్సరం-నిర్దిష్ట తేదీలను మాత్రమే ప్రచురిస్తాము.', 'Hindu festival dates can vary by lunar calendar, region and timezone. We publish only year-specific dates checked against a named source.')}</p></div></div>}
      {loading && <p>{text('కంటెంట్ లోడ్ అవుతోంది…', 'Loading content…')}</p>}
      <div className="card-grid three">{filtered.map(item=><ContentCard key={`${item.type}-${item.id}`} item={item}/>)}</div>
      {!filtered.length && <div className="empty-state"><h2>{text('ఫలితాలు లేవు', 'No results found')}</h2><p>{text('వేరే పదంతో వెతకండి.', 'Try a different search term.')}</p></div>}
    </section>
  </>;
}
