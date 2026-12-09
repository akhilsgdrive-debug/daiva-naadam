import { useEffect, useState } from 'react';
import { BookHeart, Clock3, LogOut, MailCheck, Shield } from 'lucide-react';
import { Link, Navigate } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { listFavorites } from '../services/userData';

interface SavedItem { id:string; slug?:string; type?:string; titleTe?:string; titleEn?:string; }
export function ProfilePage(){
  const {user,loading,logout,isAdmin}=useAuth(); const {language,text}=useLanguage(); const [favorites,setFavorites]=useState<SavedItem[]>([]); const [busy,setBusy]=useState(true);
  useEffect(()=>{if(user)listFavorites(user.uid).then(values=>setFavorites(values as SavedItem[])).finally(()=>setBusy(false));},[user]);
  if(loading)return <div className="loading-page">{text('లోడ్ అవుతోంది…','Loading…')}</div>; if(!user)return <Navigate to="/auth" replace/>;
  const pathFor=(entry:SavedItem)=>`/${entry.type==='article'?'spiritual':entry.type==='deity'?'deities':`${entry.type}s`}/${entry.slug}`;
  return <><Seo title={text('నా భక్తి గ్రంథాలయం','My devotional library')} description={text('మీ దైవనాదం ప్రొఫైల్, ఇష్టమైన కంటెంట్.','Your Daiva Naadam profile and saved content.')} path="/profile"/><section className="profile-hero"><div className="avatar">{(user.displayName||user.email||'D').charAt(0).toUpperCase()}</div><div><span className="eyebrow">{text('వ్యక్తిగత గ్రంథాలయం','Personal library')}</span><h1>{user.displayName||text('భక్తుడు','Devotee')}</h1><p>{user.email}</p><div className="verification"><MailCheck/>{user.emailVerified?text('ఇమెయిల్ ధృవీకరించబడింది','Email verified'):text('దయచేసి మీ ఇమెయిల్ ధృవీకరించండి','Please verify your email')}</div></div><div className="profile-actions">{isAdmin&&<Link className="button secondary" to="/admin"><Shield/> {text('అడ్మిన్ డాష్‌బోర్డ్','Admin dashboard')}</Link>}<button className="button secondary" onClick={()=>void logout()}><LogOut/> {text('లాగౌట్','Log out')}</button></div></section><section className="page-width profile-content"><div className="profile-tabs"><span className="active"><BookHeart/> {text('ఇష్టమైనవి','Favourites')}</span><span><Clock3/> {text('ఇటీవల చూసినవి','Recently viewed')}</span></div>{busy?<p>{text('మీ గ్రంథాలయం లోడ్ అవుతోంది…','Loading your library…')}</p>:favorites.length?<div className="saved-grid">{favorites.map(entry=><Link key={entry.id} to={pathFor(entry)}><span>{entry.type}</span><strong>{language==='te'?entry.titleTe:entry.titleEn}</strong><small>{text('తెరవండి →','Open →')}</small></Link>)}</div>:<div className="empty-state"><BookHeart/><h2>{text('మీ గ్రంథాలయం ఖాళీగా ఉంది','Your library is empty')}</h2><p>{text('స్తోత్రాలు, దేవాలయాలు, వ్యాసాలపై హృదయం గుర్తును ఎంచుకోండి.','Choose the heart icon on stotrams, temples or articles to save them here.')}</p><Link className="button" to="/stotrams">{text('స్తోత్రాలు చూడండి','Browse stotrams')}</Link></div>}</section></>;
}
