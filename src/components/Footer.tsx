import { Github, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import Logo from './Logo';

export default function Footer() {
  const { text } = useLanguage();
  return <footer className="border-t border-gold/25 bg-[#2d1719] text-ivory">
    <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
      <div><Logo/><p className="mt-5 max-w-sm text-sm leading-7 text-ivory/70">{text('భక్తికి స్వరం... ఆధ్యాత్మికతకు చిరునామా. తెలుగు భక్తి, సంప్రదాయం, ఆధ్యాత్మిక అధ్యయనానికి గౌరవప్రద వేదిక.','Where devotion finds its voice. A respectful home for Telugu devotion, tradition and spiritual study.')}</p></div>
      <div><h2 className="font-serif text-lg font-semibold text-gold">{text('అన్వేషించండి','Explore')}</h2><div className="mt-4 grid gap-3 text-sm text-ivory/70"><Link to="/stotrams">{text('స్తోత్రాలు','Stotrams')}</Link><Link to="/mantras">{text('మంత్రాలు','Mantras')}</Link><Link to="/temples">{text('దేవాలయాలు','Temples')}</Link><Link to="/festivals">{text('పండుగలు','Festivals')}</Link></div></div>
      <div><h2 className="font-serif text-lg font-semibold text-gold">{text('సమాచారం','Information')}</h2><div className="mt-4 grid gap-3 text-sm text-ivory/70"><Link to="/about">{text('మా గురించి','About Us')}</Link><Link to="/contact">{text('సంప్రదించండి','Contact')}</Link><Link to="/privacy">{text('గోప్యతా విధానం','Privacy Policy')}</Link><Link to="/terms">{text('నిబంధనలు','Terms & Conditions')}</Link></div></div>
      <div><h2 className="font-serif text-lg font-semibold text-gold">{text('సంప్రదింపు','Contact')}</h2><div className="mt-4 grid gap-4 text-sm text-ivory/70"><span className="flex gap-2"><Mail size={17}/> Contact form</span><span className="flex gap-2"><MapPin size={17}/> India</span><a className="flex gap-2" href="https://github.com/akhilsgdrive-debug/daiva-naadam" target="_blank" rel="noreferrer"><Github size={17}/> Source repository</a></div></div>
    </div>
    <div className="border-t border-ivory/10 px-4 py-5 text-center text-xs text-ivory/50">© {new Date().getFullYear()} దైవనాదం · DAIVA NAADAM. {text('ఆధ్యాత్మిక విద్యా వేదిక.','A spiritual education platform.')}</div>
  </footer>;
}
