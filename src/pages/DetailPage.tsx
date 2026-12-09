import { useEffect } from 'react';
import { ExternalLink, Heart, MapPin, Share2 } from 'lucide-react';
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom';
import { AudioPlayer } from '../components/AudioPlayer';
import { ContentCard } from '../components/ContentCard';
import { Seo } from '../components/Seo';
import { useAuth } from '../contexts/AuthContext';
import { useCatalog } from '../contexts/CatalogContext';
import { useLanguage } from '../contexts/LanguageContext';
import { recordRecentlyViewed, setFavorite } from '../services/userData';
import type { ContentType } from '../types';

const plural: Record<ContentType,string> = { deity:'deities',stotram:'stotrams',mantra:'mantras',song:'songs',temple:'temples',festival:'festivals',article:'spiritual' };
export function DetailPage({ type }: { type: ContentType }) {
  const { slug } = useParams(); const { items } = useCatalog(); const { language,text }=useLanguage(); const { user,configured }=useAuth(); const navigate=useNavigate();
  const item=items.find(entry=>entry.type===type && entry.slug===slug);
  useEffect(()=>{ if(user&&item) void recordRecentlyViewed(user.uid,item); },[user,item]);
  if(!item) return <Navigate to="/not-found" replace/>;
  const title=language==='te'?item.titleTe:item.titleEn; const description=language==='te'?item.descriptionTe:item.descriptionEn;
  const save=async()=>{ if(!user){navigate('/auth');return;} if(configured) await setFavorite(user.uid,item,true); };
  const share=async()=>{ if(navigator.share) await navigator.share({title,text:description,url:location.href}); else await navigator.clipboard.writeText(location.href); };
  const related=items.filter(entry=>entry.type===type && entry.id!==item.id).slice(0,3);
  return <>
    <Seo title={title} description={description} path={`/${plural[type]}/${item.slug}`} />
    <section className="detail-hero"><div className="page-width"><nav className="breadcrumbs"><Link to="/">{text('హోమ్','Home')}</Link><span>/</span><Link to={`/${plural[type]}`}>{text('విభాగం','Browse')}</Link><span>/</span><span>{title}</span></nav><span className="eyebrow">{item.category}</span><h1>{title}</h1><p>{description}</p><div className="detail-actions"><button className="button" onClick={save}><Heart/> {text('ఇష్టమైన వాటిలో సేవ్ చేయండి','Save to favourites')}</button><button className="button secondary" onClick={share}><Share2/> {text('పంచుకోండి','Share')}</button></div></div></section>
    <article className="reading-layout page-width"><div className="reading-main">
      {type==='song' && <AudioPlayer tracks={[item]}/>}<h2>{text('పరిచయం','Introduction')}</h2><p>{language==='te'?item.contentTe:item.contentEn}</p>
      {item.transliteration&&<><h2>{text('లిప్యంతరీకరణ','Transliteration')}</h2><p>{item.transliteration}</p></>}
      {item.source&&<div className="source-note"><strong>{text('మూల గమనిక','Source note')}</strong><p>{item.source}</p></div>}
      {item.dateBasis&&<div className="source-note"><strong>{text('తేదీ ఆధారం','Date basis')}</strong><p>{item.dateBasis}</p></div>}
      {type==='temple'&&<><h2>{text('స్థానం','Location')}</h2><p className="location"><MapPin/> {item.location}</p><a className="button secondary" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.location||title)}`} target="_blank" rel="noreferrer">{text('మ్యాప్స్‌లో దిశలు','Directions in Maps')} <ExternalLink/></a>{item.officialUrl?<a className="text-link" href={item.officialUrl} target="_blank" rel="noreferrer">{text('ధృవీకరించిన అధికారిక వెబ్‌సైట్','Verified official website')} <ExternalLink/></a>:<div className="notice small"><div><strong>{text('సమయాలు & టికెట్లు','Timings & tickets')}</strong><p>{text('ధృవీకరించిన అధికారిక మూలం ఇంకా జోడించలేదు. ఈ పేజీ సమయాలు లేదా ధరలను ఊహించదు.','A verified official source has not yet been added. This page does not guess timings or prices.')}</p></div></div>}</>}
      {(type==='stotram'||type==='mantra')&&<div className="notice"><span className="notice-icon">ॐ</span><div><strong>{text('పవిత్ర పాఠ్య విధానం','Sacred text policy')}</strong><p>{text('పూర్తి పాఠ్యం, లిప్యంతరీకరణ, అనువాదం ప్రచురించే ముందు గుర్తింపు పొందిన మూలంతో పాదాలవారీగా నిర్ధారించాలి.','Full text, transliteration and translation must be checked line-by-line against a recognised, credited source before publication.')}</p></div></div>}
    </div><aside className="reading-aside"><div className="ornament">ॐ</div><h3>{text('దైవనాదం సంపాదకీయ ప్రమాణం','Daiva Naadam editorial standard')}</h3><p>{text('సంప్రదాయ విశ్వాసాలు, చారిత్రక సమాచారం వేర్వేరుగా చూపిస్తాము. సందేహం ఉన్నప్పుడు స్పష్టంగా చెబుతాము.','Traditional beliefs and historically verifiable facts are presented separately. Uncertainty is stated plainly.')}</p></aside></article>
    <section className="page-width related"><div className="section-heading"><div><span className="eyebrow">{text('మరింత చదవండి','Continue exploring')}</span><h2>{text('సంబంధిత కంటెంట్','Related content')}</h2></div></div><div className="card-grid three">{related.map(entry=><ContentCard item={entry} key={entry.id}/>)}</div></section>
  </>;
}
