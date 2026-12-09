import { useState, type FormEvent } from 'react';
import { ArrowRight, BookOpen, CalendarDays, Check, Copy, Landmark, Music2, Share2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { ContentCard } from '../components/ContentCard';
import { Seo } from '../components/Seo';
import { useCatalog } from '../contexts/CatalogContext';
import { useLanguage } from '../contexts/LanguageContext';
import { db } from '../services/firebase';

export function HomePage() {
  const { items } = useCatalog();
  const { language, text } = useLanguage();
  const [copied, setCopied] = useState(false);
  const [newsletter, setNewsletter] = useState<'idle'|'busy'|'success'|'error'|'unconfigured'>('idle');
  const quoteTe = 'శ్రద్ధతో చేసిన ప్రతి మంచి పని మనసుకు ప్రశాంతతను అందిస్తుంది.';
  const quoteEn = 'Every good act performed with sincerity brings peace to the mind.';
  const share = async () => { const payload = { title: 'దైవనాదం', text: language === 'te' ? quoteTe : quoteEn, url: location.href }; if (navigator.share) await navigator.share(payload); else await navigator.clipboard.writeText(`${payload.text} ${payload.url}`); };
  const copy = async () => { await navigator.clipboard.writeText(language === 'te' ? quoteTe : quoteEn); setCopied(true); setTimeout(() => setCopied(false), 1600); };
  const subscribe = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); if (!db) { setNewsletter('unconfigured'); return; }
    setNewsletter('busy'); const form = event.currentTarget; const data = new FormData(form);
    try { await addDoc(collection(db, 'newsletterSubscribers'), { email: String(data.get('email')).trim().toLowerCase(), consent: true, status: 'active', createdAt: serverTimestamp() }); setNewsletter('success'); form.reset(); }
    catch { setNewsletter('error'); }
  };
  const deities = items.filter(item => item.type === 'deity').slice(0, 6);
  const stotrams = items.filter(item => item.type === 'stotram').slice(0, 4);
  const temples = items.filter(item => item.type === 'temple').slice(0, 3);
  const festivals = items.filter(item => item.type === 'festival').slice(0, 4);
  const articles = items.filter(item => item.type === 'article').slice(0, 4);

  return <>
    <Seo title={text('దైవనాదం — భక్తికి స్వరం', 'Daiva Naadam — Where Devotion Finds Its Voice')} description={text('తెలుగు భక్తి, స్తోత్రాలు, మంత్రాలు, దేవాలయాలు, పండుగలు, ఆధ్యాత్మిక జ్ఞానం.', 'Telugu devotion, stotrams, mantras, temples, festivals and spiritual learning.')} path="/" />
    <section className="hero">
      <div className="hero-pattern" aria-hidden="true" />
      <div className="hero-content">
        <span className="hero-kicker"><Sparkles /> {text('ప్రతి ఉదయం ఒక పవిత్ర ఆరంభం', 'A sacred beginning, every day')}</span>
        <h1>ఓం నమో నారాయణాయ</h1>
        <p className="telugu-lead">{text('దైవ స్మరణతో ప్రతి రోజు పవిత్రం చేసుకోండి.', 'Make every day sacred through divine remembrance.')}</p>
        <p>{text('భక్తి, సంప్రదాయం, ఆధ్యాత్మికత యొక్క అందాన్ని తెలుసుకోండి.', 'Discover the beauty of devotion, tradition and spirituality.')}</p>
        <div className="hero-actions"><Link className="button" to="/stotrams">{text('భక్తి సాహిత్యాన్ని చూడండి', 'Explore devotional content')} <ArrowRight /></Link><Link className="button secondary" to="/songs"><Music2 /> {text('భక్తి సంగీతం', 'Devotional music')}</Link></div>
        <small>{text('తెలుగు ప్రథమం • ఆంగ్ల వివరణలు • మూలాలపై శ్రద్ధ', 'Telugu-first • English explanations • Source-conscious')}</small>
      </div>
      <div className="temple-visual" aria-label={text('సూర్యోదయ వేళ దక్షిణ భారత ఆలయ రూపకల్పన', 'Illustrated South Indian temple at sunrise')}>
        <div className="sun-disc"/><div className="gopuram"><i/><i/><i/><i/><i/><span>ॐ</span></div><div className="temple-base"/><div className="lamp-row">{Array.from({length: 9}).map((_,i)=><b key={i}/>)}</div>
      </div>
    </section>

    <section className="blessing-section page-width">
      <div className="blessing-card"><div className="blessing-icon">ॐ</div><div><span className="eyebrow"><CalendarDays /> {new Intl.DateTimeFormat(language === 'te' ? 'te-IN' : 'en-IN', { dateStyle: 'full' }).format(new Date())}</span><h2>{text('నేటి దైవ ఆశీర్వాదం', "Today's Divine Blessing")}</h2><blockquote>“{language === 'te' ? quoteTe : quoteEn}”</blockquote><p>{text('ఇది దైవనాదం సంపాదకీయ ప్రేరణ. ప్రాచీన గ్రంథ ఉల్లేఖనం కాదు.', 'Daiva Naadam editorial inspiration. This is not an ancient scripture quotation.')}</p></div><div className="blessing-actions"><button className="icon-button labeled" onClick={share}><Share2 /> {text('పంచుకోండి', 'Share')}</button><button className="icon-button labeled" onClick={copy}>{copied ? <Check /> : <Copy />} {copied ? text('కాపీ అయింది', 'Copied') : text('కాపీ', 'Copy')}</button></div></div>
    </section>

    <HomeSection eyebrow={text('దివ్య దర్శనం', 'Explore the Divine')} title={text('దేవతల గురించి తెలుసుకోండి', 'Meet the divine')} icon={<Sparkles />} link="/deities" text={text('అన్ని దేవతలు', 'All deities')}><div className="card-grid three">{deities.map(item => <ContentCard key={item.id} item={item} />)}</div></HomeSection>
    <HomeSection eyebrow={text('నిత్య పారాయణం', 'Daily recitation')} title={text('ప్రసిద్ధ స్తోత్రాలు', 'Popular stotrams')} icon={<BookOpen />} link="/stotrams" text={text('అన్ని స్తోత్రాలు', 'All stotrams')}><div className="card-grid four">{stotrams.map(item => <ContentCard key={item.id} item={item} compact />)}</div></HomeSection>

    <section className="music-band"><div className="page-width music-inner"><div><span className="eyebrow"><Music2 /> {text('దైవ స్వరాలు', 'Sacred sounds')}</span><h2>{text('భక్తి సంగీతానికి ఒక ప్రశాంతమైన స్థలం', 'A peaceful home for devotional music')}</h2><p>{text('ఉదయం నుంచి సాయంత్రం వరకు, స్వంత లేదా అనుమతి పొందిన ఆడియోతో నిర్మించబడే ప్లేలిస్టులు.', 'Playlists for morning to evening, built only with owned or authorised audio.')}</p><Link className="button light" to="/songs">{text('సంగీత విభాగం', 'Open music')} <ArrowRight /></Link></div><div className="record" aria-hidden="true"><span>దైవ<br/>నాదం</span></div></div></section>

    <HomeSection eyebrow={text('పుణ్య క్షేత్రాలు', 'Sacred places')} title={text('ప్రముఖ దేవాలయాలు', 'Famous temples')} icon={<Landmark />} link="/temples" text={text('అన్ని దేవాలయాలు', 'All temples')}><div className="card-grid three">{temples.map(item => <ContentCard key={item.id} item={item} />)}</div></HomeSection>
    <HomeSection eyebrow={text('పంచాంగ మార్గదర్శి', 'Calendar guide')} title={text('పండుగలు & విశేష దినాలు', 'Festivals & special occasions')} icon={<CalendarDays />} link="/festivals" text={text('పూర్తి క్యాలెండర్', 'Full calendar')}><div className="card-grid four">{festivals.map(item => <ContentCard key={item.id} item={item} compact />)}</div></HomeSection>
    <HomeSection eyebrow={text('చదవండి • ఆలోచించండి', 'Read • Reflect')} title={text('ఆధ్యాత్మిక జ్ఞానం', 'Spiritual knowledge')} icon={<BookOpen />} link="/spiritual" text={text('అన్ని వ్యాసాలు', 'All articles')}><div className="card-grid four">{articles.map(item => <ContentCard key={item.id} item={item} compact />)}</div></HomeSection>

    <section className="newsletter"><div><span className="eyebrow">{text('వారపు భక్తి పత్రిక', 'Weekly devotional letter')}</span><h2>{text('ఆధ్యాత్మికతతో అనుసంధానం అవ్వండి', 'Stay connected with spirituality')}</h2><p>{text('కొత్త వ్యాసాలు, పండుగ మార్గదర్శకాలు, ఎంపిక చేసిన భక్తి పాఠాలు. మీ సమ్మతితో మాత్రమే.', 'New articles, festival guides and selected devotional reading. Sent only with your consent.')}</p></div><form onSubmit={subscribe}><label className="sr-only" htmlFor="newsletter-email">Email</label><input id="newsletter-email" type="email" name="email" required placeholder="you@example.com" /><label className="consent"><input type="checkbox" required /> <span>{text('గోప్యతా విధానాన్ని అంగీకరిస్తున్నాను.', 'I agree to the privacy notice.')}</span></label><button className="button" disabled={newsletter === 'busy'}>{newsletter === 'busy' ? text('పంపుతోంది…', 'Subscribing…') : text('చందా తీసుకోండి', 'Subscribe')}</button>{newsletter === 'success' && <p className="form-success">{text('మీ చందా సేవ్ అయింది.', 'Your subscription was saved.')}</p>}{newsletter === 'error' && <p className="form-error">{text('చందా సేవ్ కాలేదు. మళ్లీ ప్రయత్నించండి.', 'Subscription could not be saved. Try again.')}</p>}{newsletter === 'unconfigured' && <p className="form-error">{text('Firebase సెటప్ తర్వాత చందా అందుబాటులో ఉంటుంది.', 'Subscriptions become available after Firebase setup.')}</p>}</form></section>
  </>;
}

function HomeSection({ eyebrow,title,icon,link,text,children }: { eyebrow:string; title:string; icon:React.ReactNode; link:string; text:string; children:React.ReactNode }) { return <section className="home-section page-width"><div className="section-heading"><div><span className="eyebrow">{icon} {eyebrow}</span><h2>{title}</h2></div><Link className="text-link" to={link}>{text} <ArrowRight /></Link></div>{children}</section>; }
