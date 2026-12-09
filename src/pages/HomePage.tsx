import { ArrowRight, BellRing, BookOpen, CalendarDays, Copy, Headphones, Search, Share2, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { byType } from '../data/content';
import { useLanguage } from '../contexts/LanguageContext';
import ContentCard from '../components/ContentCard';
import Newsletter from '../components/Newsletter';

export default function HomePage() {
  const { language,text }=useLanguage();
  const navigate=useNavigate(); const [query,setQuery]=useState(''); const [copied,setCopied]=useState(false);
  const blessing=text('దైవ స్మరణ మనసుకు నిలకడను, ప్రతి కార్యానికి పవిత్రమైన ఉద్దేశాన్ని అందిస్తుంది.','Divine remembrance brings steadiness to the mind and a sacred intention to each action.');
  const date=useMemo(()=>new Intl.DateTimeFormat(language==='te'?'te-IN':'en-IN',{weekday:'long',year:'numeric',month:'long',day:'numeric'}).format(new Date()),[language]);
  const submit=(e:React.FormEvent)=>{e.preventDefault();if(query.trim())navigate(`/search?q=${encodeURIComponent(query.trim())}`)};
  const share=async()=>{const data={title:'దైవనాదం',text:blessing,url:window.location.href};if(navigator.share)await navigator.share(data);else await navigator.clipboard.writeText(`${blessing} ${window.location.href}`)};
  return <>
    <section className="hero-glow relative isolate min-h-[680px] overflow-hidden text-ivory sm:min-h-[620px]">
      <div className="temple-pattern absolute inset-0 opacity-20"/><div className="absolute -right-28 bottom-[-24rem] h-[46rem] w-[46rem] rounded-full border border-gold/20 sacred-disc opacity-75"/>
      <div className="relative mx-auto grid min-h-[680px] max-w-7xl items-center gap-10 px-4 py-16 sm:min-h-[620px] sm:px-6 lg:grid-cols-[1.08fr_.92fr] lg:px-8">
        <div className="max-w-3xl animate-fadeUp"><p className="ornament mb-6 text-xs font-semibold uppercase tracking-[.25em]">DAIVA NAADAM · THE DIVINE SOUND</p><h1 className="telugu text-5xl font-bold leading-[1.32] text-ivory sm:text-6xl lg:text-7xl">ఓం నమో నారాయణాయ</h1><p className="telugu mt-5 text-xl text-gold sm:text-2xl">దైవ స్మరణతో ప్రతి రోజు పవిత్రం చేసుకోండి.</p><p className="mt-4 max-w-xl font-serif text-xl text-ivory/75 sm:text-2xl">Discover the beauty of devotion, tradition, and spirituality.</p><div className="mt-8 flex flex-wrap gap-3"><Link className="btn-primary !bg-gold !text-brown" to="/stotrams"><BookOpen size={18}/>{text('భక్తి సాహిత్యం చూడండి','Explore devotional content')}</Link><Link className="btn-secondary !border-ivory/30 !bg-white/10 !text-ivory" to="/songs"><Headphones size={18}/>{text('భక్తి సంగీతం','Listen to devotional music')}</Link></div><form onSubmit={submit} className="mt-8 flex max-w-xl rounded-full border border-gold/30 bg-white/10 p-2 backdrop-blur"><label className="sr-only" htmlFor="hero-search">Search</label><input id="hero-search" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-white/50" placeholder={text('స్తోత్రాలు, దేవాలయాలు, పండుగలు వెతకండి…','Search stotrams, temples, festivals…')} value={query} onChange={e=>setQuery(e.target.value)}/><button className="grid h-11 w-11 place-items-center rounded-full bg-gold text-brown" aria-label="Search"><Search size={18}/></button></form>
        </div>
        <div className="relative mx-auto hidden h-[430px] w-full max-w-md lg:block" aria-hidden="true"><div className="sacred-disc absolute inset-0 rounded-full opacity-90"/><div className="absolute inset-[18%] grid place-items-center rounded-full border border-gold/60 bg-maroon/80 shadow-2xl"><BellRing className="text-gold" size={84} strokeWidth={1}/><span className="absolute bottom-16 font-serif text-sm tracking-[.3em] text-gold">ॐ · శాంతి · ॐ</span></div></div>
      </div>
    </section>

    <section className="page-shell -mt-10 relative z-10"><div className="card grid overflow-hidden lg:grid-cols-[.7fr_1.3fr]"><div className="bg-maroon p-7 text-ivory sm:p-9"><p className="text-xs font-semibold uppercase tracking-[.2em] text-gold">{text('నేటి దైవ ఆశీర్వచనం','Today’s Divine Blessing')}</p><p className="mt-4 text-sm text-ivory/65">{date}</p><Sparkles className="mt-8 text-gold" size={34}/><p className="mt-3 text-xs text-ivory/55">{text('దైవం','Associated deity')}: {text('శ్రీ నారాయణుడు','Sri Narayana')}</p></div><div className="p-7 sm:p-9"><blockquote className="telugu text-2xl font-medium leading-[1.8] text-maroon dark:text-ivory">“{blessing}”</blockquote><p className="muted mt-3 text-xs">{text('సంపాదకీయ దినచర్య సందేశం. పురాతన శాస్త్ర వాక్యంగా పేర్కొనబడలేదు.','Editorial daily reflection. It is not presented as an ancient scripture quotation.')}</p><div className="mt-6 flex gap-3"><button className="btn-secondary" onClick={async()=>{await navigator.clipboard.writeText(blessing);setCopied(true);setTimeout(()=>setCopied(false),1800)}}><Copy size={16}/>{copied?text('కాపీ అయింది','Copied'):text('కాపీ','Copy')}</button><button className="btn-secondary" onClick={share}><Share2 size={16}/>{text('పంచుకోండి','Share')}</button></div></div></div></section>

    <HomeCollection type="deity" titleTe="దైవ స్వరూపాలను అన్వేషించండి" titleEn="Explore the Divine" limit={9}/>
    <HomeCollection type="stotram" titleTe="ప్రసిద్ధ స్తోత్రాలు" titleEn="Popular Stotrams" limit={8} shaded/>
    <section className="page-shell"><div className="mb-8 flex items-end justify-between"><div><p className="eyebrow">AUDIO LIBRARY</p><h2 className="section-title">{text('భక్తి సంగీతం','Devotional Music')}</h2><p className="muted mt-3 max-w-2xl">{text('అధీకృత ఆడియో ఫైళ్లు జోడించిన తర్వాత పూర్తి ప్లేయర్‌తో వినండి.','Listen with the full player when authorised audio files are uploaded.')}</p></div><Link className="hidden items-center gap-2 text-sm font-semibold text-saffron sm:flex" to="/songs">{text('అన్నీ చూడండి','View all')}<ArrowRight size={16}/></Link></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{byType('song').map(item=><ContentCard key={item.id} item={item}/>)}</div></section>
    <HomeCollection type="temple" titleTe="ప్రముఖ దేవాలయాలు" titleEn="Famous Temples" limit={6} shaded/>
    <HomeCollection type="festival" titleTe="పండుగలు & విశేష దినాలు" titleEn="Festivals & Special Occasions" limit={6}/>
    <HomeCollection type="article" titleTe="ఆధ్యాత్మిక జ్ఞానం" titleEn="Spiritual Knowledge" limit={8} shaded/>
    <Newsletter/>
  </>;
}

function HomeCollection({type,titleTe,titleEn,limit,shaded=false}:{type:Parameters<typeof byType>[0];titleTe:string;titleEn:string;limit:number;shaded?:boolean}) {
  const {text}=useLanguage(); const items=byType(type).slice(0,limit); const routes={deity:'deities',stotram:'stotrams',mantra:'mantras',song:'songs',temple:'temples',festival:'festivals',article:'spiritual'};
  return <section className={shaded?'border-y border-gold/20 bg-gold/[.06]':''}><div className="page-shell"><div className="mb-8 flex items-end justify-between"><div><p className="eyebrow">{type.toUpperCase()}</p><h2 className="section-title">{text(titleTe,titleEn)}</h2></div><Link className="hidden items-center gap-2 text-sm font-semibold text-saffron sm:flex" to={`/${routes[type]}`}>{text('అన్నీ చూడండి','View all')}<ArrowRight size={16}/></Link></div><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{items.map(item=><ContentCard key={item.id} item={item}/>)}</div></div></section>;
}
