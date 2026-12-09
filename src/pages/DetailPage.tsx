import { ArrowLeft, CalendarDays, ExternalLink, MapPin, Share2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { doc,serverTimestamp,setDoc } from 'firebase/firestore';
import { useEffect } from 'react';
import AudioPlayer from '../components/AudioPlayer';
import ContentCard from '../components/ContentCard';
import FavoriteButton from '../components/FavoriteButton';
import { typeMeta } from '../data/content';
import { useLanguage } from '../contexts/LanguageContext';
import { useContent } from '../hooks/useContent';
import { useAuth } from '../contexts/AuthContext';
import { db } from '../services/firebase';

export default function DetailPage() {
  const {slug}=useParams(); const {items,loading}=useContent(); const item=items.find(i=>i.slug===slug); const {language,text}=useLanguage(); const {user}=useAuth();
  useEffect(()=>{if(user&&db&&item)setDoc(doc(db,'history',`${user.uid}_${item.id}`),{ownerId:user.uid,contentId:item.id,contentType:item.type,viewedAt:serverTimestamp()},{merge:true}).catch(()=>{});},[user,item]);
  useEffect(()=>{if(item){document.title=`${language==='te'?item.titleTe:item.titleEn} | దైవనాదం`;return()=>{document.title='దైవనాదం | DAIVA NAADAM — Where Devotion Finds Its Voice'}}},[item,language]);
  if(loading&&!item)return <section className="page-shell"><div className="skeleton h-96"/></section>;
  if(!item)return <section className="page-shell text-center"><h1 className="section-title">{text('ఈ అంశం కనబడలేదు','Content not found')}</h1><Link className="btn-primary mt-6" to="/search">{text('వెతకండి','Search')}</Link></section>;
  const title=language==='te'?item.titleTe:item.titleEn; const description=language==='te'?item.descriptionTe:item.descriptionEn; const body=(language==='te'?item.contentTe:item.contentEn)||description; const related=items.filter(i=>i.type===item.type&&i.id!==item.id).slice(0,3); const route={deity:'deities',stotram:'stotrams',mantra:'mantras',song:'songs',temple:'temples',festival:'festivals',article:'spiritual'}[item.type];
  const share=async()=>{if(navigator.share)await navigator.share({title,text:description,url:window.location.href});else await navigator.clipboard.writeText(window.location.href)};
  return <><section className="hero-glow text-ivory"><div className="page-shell py-14"><Link to={`/${route}`} className="inline-flex items-center gap-2 text-sm text-gold"><ArrowLeft size={16}/>{language==='te'?typeMeta[item.type].te:typeMeta[item.type].en}</Link><div className="mt-8 grid items-end gap-8 lg:grid-cols-[1fr_auto]"><div><span className="tag !bg-gold/20 !text-gold">{item.category}</span><h1 className="telugu mt-5 max-w-4xl text-4xl font-bold leading-[1.35] sm:text-5xl">{title}</h1><p className="mt-5 max-w-3xl text-lg leading-8 text-ivory/70">{description}</p>{item.location&&<p className="mt-4 flex items-center gap-2 text-sm text-gold"><MapPin size={17}/>{item.location}</p>}{item.dateLabel&&<p className="mt-4 flex items-center gap-2 text-sm text-gold"><CalendarDays size={17}/>{item.dateLabel}</p>}</div><div className="flex gap-3"><FavoriteButton itemId={item.id}/><button className="btn-secondary !border-ivory/25 !bg-white/10 !text-ivory" onClick={share}><Share2 size={17}/>{text('పంచుకోండి','Share')}</button></div></div></div></section><article className="page-shell"><div className="prose-devotional">{body.split('\n\n').map((p,i)=><p key={i} className="whitespace-pre-line">{p}</p>)}{item.source&&<aside className="mt-10 rounded-2xl border border-gold/30 bg-gold/10 p-5 text-sm leading-6"><strong>{text('మూలం & సంపాదకీయ గమనిక','Source & editorial note')}:</strong> {item.source}</aside>}{item.officialUrl&&<p><a className="btn-primary" href={item.officialUrl} rel="noreferrer" target="_blank">{text('ధృవీకరించిన అధికారిక వెబ్‌సైట్','Verified official website')}<ExternalLink size={16}/></a></p>}{item.location&&<p><a className="btn-secondary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location)}`} rel="noreferrer" target="_blank"><MapPin size={16}/>{text('Google Maps దిశలు','Google Maps directions')}</a></p>}{item.type==='song'&&<AudioPlayer src={item.audioUrl} title={title}/>}</div></article><section className="border-t border-gold/20 bg-gold/[.06]"><div className="page-shell"><h2 className="section-title">{text('సంబంధిత అంశాలు','Related content')}</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{related.map(i=><ContentCard key={i.id} item={i}/>)}</div></div></section></>;
}
