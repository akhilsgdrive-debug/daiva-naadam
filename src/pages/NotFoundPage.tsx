import { Link } from 'react-router-dom';
import { Seo } from '../components/Seo';
import { useLanguage } from '../contexts/LanguageContext';
export function NotFoundPage(){const{text}=useLanguage();return <><Seo title="404" description="Page not found"/><section className="not-found"><span>404</span><h1>{text('ఈ పేజీ కనిపించలేదు','This page could not be found')}</h1><p>{text('మీరు వెతుకుతున్న కంటెంట్ తరలించబడి ఉండవచ్చు.','The content may have moved or the address may be incorrect.')}</p><Link className="button" to="/">{text('హోమ్‌కు వెళ్ళండి','Return home')}</Link></section></>}
