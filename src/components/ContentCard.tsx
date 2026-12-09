import { useState } from 'react';
import { BookOpen, Heart, Landmark, Music2, Sparkles, Volume2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { setFavorite } from '../services/userData';
import type { ContentItem, ContentType } from '../types';

const icons = { deity: Sparkles, stotram: BookOpen, mantra: Volume2, song: Music2, temple: Landmark, festival: Sparkles, article: BookOpen };
const paths: Record<ContentType,string>={deity:'deities',stotram:'stotrams',mantra:'mantras',song:'songs',temple:'temples',festival:'festivals',article:'spiritual'};
export function ContentCard({ item, compact = false }: { item: ContentItem; compact?: boolean }) {
  const { language, text } = useLanguage(); const { user, configured } = useAuth(); const navigate = useNavigate(); const [saved, setSaved] = useState(false); const [busy, setBusy] = useState(false); const Icon = icons[item.type]; const detailPath = `/${paths[item.type]}/${item.slug}`;
  const toggle = async () => { if (!user) { navigate('/auth'); return; } if (!configured) return; setBusy(true); try { await setFavorite(user.uid, item, !saved); setSaved(!saved); } finally { setBusy(false); } };
  return <article className={`content-card ${compact ? 'compact' : ''}`}><div className={`card-art art-${item.type}`} aria-hidden="true">{item.image?<img src={item.image} alt="" loading="lazy"/>:<Icon size={compact ? 25 : 36} />}</div><div className="card-body"><div className="eyebrow">{item.category}</div><h3><Link to={detailPath}>{language === 'te' ? item.titleTe : item.titleEn}</Link></h3>{!compact && <p>{language === 'te' ? item.descriptionTe : item.descriptionEn}</p>}<div className="card-actions"><Link className="text-link" to={detailPath}>{text('వివరాలు చూడండి', 'View details')} <span aria-hidden="true">→</span></Link><button className={`icon-button ${saved ? 'active' : ''}`} onClick={toggle} disabled={busy} aria-label={text('ఇష్టమైన వాటిలో చేర్చండి', 'Save to favourites')} title={configured ? text('ఇష్టమైనవి', 'Favourite') : text('Firebase సెటప్ అవసరం', 'Firebase setup required')}><Heart size={18} fill={saved ? 'currentColor' : 'none'} /></button></div></div></article>;
}
