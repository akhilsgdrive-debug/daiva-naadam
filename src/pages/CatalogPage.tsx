import { Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import ContentCard from '../components/ContentCard';
import { typeMeta } from '../data/content';
import type { ContentType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { useContent } from '../hooks/useContent';

export default function CatalogPage({type}:{type:ContentType}) {
  const {language,text}=useLanguage(); const meta=typeMeta[type]; const {items:all,loading}=useContent(type); const [query,setQuery]=useState(''); const [category,setCategory]=useState('all');
  const categories=['all',...Array.from(new Set(all.map(i=>i.category)))];
  const filtered=useMemo(()=>all.filter(i=>{const hay=[i.titleTe,i.titleEn,i.descriptionTe,i.descriptionEn,...i.tags].join(' ').toLowerCase();return(category==='all'||i.category===category)&&hay.includes(query.toLowerCase())}),[all,query,category]);
  return <><section className="border-b border-gold/20 bg-gold/[.08]"><div className="page-shell py-14"><p className="eyebrow">DAIVA NAADAM COLLECTION</p><h1 className="display-title telugu">{language==='te'?meta.te:meta.en}</h1><p className="muted mt-4 max-w-2xl text-lg leading-8">{language==='te'?meta.introTe:meta.introEn}</p></div></section><section className="page-shell"><div className="mb-8 grid gap-3 rounded-3xl border border-gold/25 bg-white/60 p-4 dark:bg-brown/30 md:grid-cols-[1fr_auto]"><label className="relative"><span className="sr-only">{text('వెతకండి','Search')}</span><Search className="muted absolute left-4 top-1/2 -translate-y-1/2" size={18}/><input className="field pl-11" value={query} onChange={e=>setQuery(e.target.value)} placeholder={text('ఈ విభాగంలో వెతకండి…','Search this collection…')}/></label><label className="relative"><span className="sr-only">Category</span><SlidersHorizontal className="muted absolute left-4 top-1/2 -translate-y-1/2" size={18}/><select className="field min-w-52 pl-11" value={category} onChange={e=>setCategory(e.target.value)}>{categories.map(c=><option key={c} value={c}>{c==='all'?text('అన్ని వర్గాలు','All categories'):c}</option>)}</select></label></div>{loading&&<div className="mb-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"><div className="skeleton h-72"/><div className="skeleton h-72"/></div>}{filtered.length?<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{filtered.map(item=><ContentCard key={`${item.type}-${item.id}`} item={item}/>)}</div>:!loading&&<div className="card p-12 text-center"><Search className="mx-auto text-gold" size={36}/><h2 className="mt-4 text-xl font-semibold">{text('ఫలితాలు లేవు','No results')}</h2><p className="muted mt-2">{text('వేరే పదం లేదా వర్గంతో ప్రయత్నించండి.','Try a different term or category.')}</p></div>}</section></>;
}
