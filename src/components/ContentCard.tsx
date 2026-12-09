import { ArrowUpRight, Headphones, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ContentItem } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import FavoriteButton from './FavoriteButton';

export default function ContentCard({ item }: { item: ContentItem }) {
  const { language,text } = useLanguage();
  const title = language==='te'?item.titleTe:item.titleEn;
  const description = language==='te'?item.descriptionTe:item.descriptionEn;
  return <article className="card card-hover group flex h-full flex-col overflow-hidden">
    <div className="relative grid h-40 place-items-center overflow-hidden bg-gradient-to-br from-maroon to-brown text-gold">
      {item.image?<img src={item.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-70 transition duration-700 group-hover:scale-105" loading="lazy"/>:<div className="sacred-disc absolute h-56 w-56 rounded-full opacity-60 transition duration-700 group-hover:rotate-12 group-hover:scale-110"/>}
      <span className="relative font-serif text-4xl font-bold" aria-hidden="true">{item.image?'':item.icon || 'ॐ'}</span>
      <span className="absolute left-4 top-4 rounded-full border border-gold/35 bg-brown/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-ivory">{item.category}</span>
      <div className="absolute right-3 top-3"><FavoriteButton itemId={item.id} compact/></div>
    </div>
    <div className="flex flex-1 flex-col p-5"><h3 className="telugu text-xl font-semibold leading-8 text-maroon dark:text-ivory">{title}</h3><p className="muted mt-2 line-clamp-3 text-sm leading-6">{description}</p>{item.location&&<span className="muted mt-3 flex items-center gap-1.5 text-xs"><MapPin size={14}/>{item.location}</span>}{item.type==='song'&&<span className="muted mt-3 flex items-center gap-1.5 text-xs"><Headphones size={14}/>{item.audioUrl?text('ఆడియో అందుబాటులో ఉంది','Audio available'):text('అధీకృత ఆడియో ఇంకా జోడించలేదు','Authorised audio not yet added')}</span>}<Link to={`/content/${item.slug}`} className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold text-saffron hover:text-maroon dark:text-gold">{text('వివరాలు చూడండి','View details')}<ArrowUpRight size={16}/></Link></div>
  </article>;
}
