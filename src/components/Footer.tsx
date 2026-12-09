import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export function Footer() {
  const { text } = useLanguage();
  return <footer className="site-footer">
    <div className="footer-grid">
      <div><Link className="brand footer-brand" to="/"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" /><span><strong>దైవనాదం</strong><small>DAIVA NAADAM</small></span></Link><p>{text('తెలుగు భక్తి, సంప్రదాయం, ఆధ్యాత్మిక జ్ఞానానికి గౌరవప్రదమైన డిజిటల్ వేదిక.', 'A respectful digital home for Telugu devotion, tradition and spiritual learning.')}</p></div>
      <div><h3>{text('అన్వేషించండి', 'Explore')}</h3><Link to="/deities">{text('దేవతలు', 'Deities')}</Link><Link to="/stotrams">{text('స్తోత్రాలు', 'Stotrams')}</Link><Link to="/temples">{text('దేవాలయాలు', 'Temples')}</Link><Link to="/festivals">{text('పండుగలు', 'Festivals')}</Link></div>
      <div><h3>{text('సమాచారం', 'Information')}</h3><Link to="/about">{text('మా గురించి', 'About')}</Link><Link to="/contact">{text('సంప్రదించండి', 'Contact')}</Link><Link to="/privacy">{text('గోప్యత', 'Privacy')}</Link><Link to="/terms">{text('నిబంధనలు', 'Terms')}</Link></div>
      <div><h3>{text('గమనిక', 'Editorial note')}</h3><p>{text('పవిత్ర పాఠ్యాలు, అనువాదాలు ప్రచురించే ముందు మూల నిర్ధారణ జరుగుతుంది. ఆలయ సమయాలు అధికారిక మూలంతో తనిఖీ చేయండి.', 'Sacred texts and translations require source review before publication. Check temple timings with official sources.')}</p></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} DAIVA NAADAM</span><span>{text('భక్తికి స్వరం... ఆధ్యాత్మికతకు చిరునామా', 'Where Devotion Finds Its Voice.')}</span></div>
  </footer>;
}
