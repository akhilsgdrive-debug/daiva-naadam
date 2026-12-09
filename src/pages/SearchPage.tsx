import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Clock3, Search, X } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ContentCard } from '../components/ContentCard';
import { Seo } from '../components/Seo';
import { useCatalog } from '../contexts/CatalogContext';
import { useLanguage } from '../contexts/LanguageContext';
import { searchContent } from '../utils/search';
import type { ContentType } from '../types';

export function SearchPage(){
  const {items}=useCatalog(); const {text}=useLanguage(); const [params]=useSearchParams(); const navigate=useNavigate(); const q=params.get('q')||''; const type=(params.get('type')||'all') as ContentType|'all';
  const [history,setHistory]=useState<string[]>(()=>JSON.parse(localStorage.getItem('dn-search-history')||'[]') as string[]);
  useEffect(()=>{ if(!q)return; const next=[q,...history.filter(x=>x!==q)].slice(0,6); setHistory(next); localStorage.setItem('dn-search-history',JSON.stringify(next)); },[q]);
  const results=useMemo(()=>searchContent(items,q,type),[items,q,type]);
  const submit=(event:FormEvent<HTMLFormElement>)=>{event.preventDefault();const data=new FormData(event.currentTarget);navigate(`/search?q=${encodeURIComponent(String(data.get('q')||''))}&type=${String(data.get('type')||'all')}`)};
  return <><Seo title={text('వెతకండి','Search')} description={text('దైవనాదం కంటెంట్‌లో తెలుగు లేదా ఆంగ్లంలో వెతకండి.','Search Daiva Naadam content in Telugu or English.')} path="/search"/><section className="page-hero search-hero"><h1>{text('ఏం వెతుకుతున్నారు?','What are you looking for?')}</h1><form className="large-search" onSubmit={submit}><Search/><input name="q" defaultValue={q} autoFocus placeholder={text('దేవత, స్తోత్రం, ఆలయం లేదా పండుగ…','A deity, stotram, temple or festival…')}/><select name="type" defaultValue={type}><option value="all">{text('అన్ని విభాగాలు','All categories')}</option><option value="deity">{text('దేవతలు','Deities')}</option><option value="stotram">{text('స్తోత్రాలు','Stotrams')}</option><option value="mantra">{text('మంత్రాలు','Mantras')}</option><option value="song">{text('గీతాలు','Songs')}</option><option value="temple">{text('దేవాలయాలు','Temples')}</option><option value="festival">{text('పండుగలు','Festivals')}</option><option value="article">{text('వ్యాసాలు','Articles')}</option></select><button className="button">{text('వెతకండి','Search')}</button></form></section><section className="page-width search-results">{history.length>0&&<div className="history"><Clock3/><strong>{text('ఇటీవలి వెతుకులు','Recent searches')}</strong>{history.map(value=><button onClick={()=>navigate(`/search?q=${encodeURIComponent(value)}`)} key={value}>{value}</button>)}<button className="clear" onClick={()=>{setHistory([]);localStorage.removeItem('dn-search-history')}}><X/> {text('తొలగించు','Clear')}</button></div>}<div className="section-heading"><div><span className="eyebrow">{q?`“${q}”`:text('అన్ని కంటెంట్','All content')}</span><h2>{results.length} {text('ఫలితాలు','results')}</h2></div></div><div className="card-grid three">{results.map(item=><ContentCard item={item} key={`${item.type}-${item.id}`}/>)}</div>{!results.length&&<div className="empty-state"><h2>{text('సరిపోలే కంటెంట్ లేదు','No matching content')}</h2><p>{text('తెలుగు లేదా ఆంగ్లంలో చిన్న పదంతో ప్రయత్నించండి.','Try a shorter phrase in Telugu or English.')}</p></div>}</section></>;
}
