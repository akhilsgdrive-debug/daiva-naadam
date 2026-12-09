import { Heart, Menu, Moon, Search, Sun, UserCircle, X } from 'lucide-react';
import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import Logo from './Logo';

const navItems = [
  ['deities','deities'],['stotrams','stotrams'],['mantras','mantras'],['songs','songs'],
  ['temples','temples'],['festivals','festivals'],['spiritual','spiritual'],['about','about'],
] as const;

export default function Header() {
  const [open,setOpen] = useState(false);
  const [query,setQuery] = useState('');
  const { language,setLanguage,t } = useLanguage();
  const { theme,toggleTheme } = useTheme();
  const { user } = useAuth();
  const navigate = useNavigate();
  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if(query.trim()) { navigate(`/search?q=${encodeURIComponent(query.trim())}`); setOpen(false); }
  };
  return (
    <header className="sticky top-0 z-50 border-b border-gold/25 bg-ivory/95 backdrop-blur-xl dark:bg-[#17100e]/95">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Logo />
        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          {navItems.map(([path,key]) => <NavLink key={path} to={`/${path}`} className={({isActive})=>`rounded-full px-3 py-2 text-[13px] font-semibold transition ${isActive?'bg-gold/20 text-maroon dark:text-gold':'text-brown/75 hover:bg-gold/10 dark:text-ivory/75'}`}>{t(key)}</NavLink>)}
        </nav>
        <div className="flex items-center gap-1.5">
          <button className="hidden min-h-10 rounded-full border border-gold/30 px-3 text-xs font-semibold sm:inline-flex sm:items-center" onClick={()=>setLanguage(language==='te'?'en':'te')} aria-label="Switch language">{language==='te'?'EN':'తె'}</button>
          <button className="icon-button hidden sm:inline-flex" onClick={toggleTheme} aria-label={`Use ${theme==='light'?'dark':'light'} theme`}>{theme==='light'?<Moon size={18}/>:<Sun size={18}/>}</button>
          <button className="icon-button hidden sm:inline-flex" onClick={()=>navigate('/profile')} aria-label="Favourites"><Heart size={18}/></button>
          <button className="icon-button" onClick={()=>navigate(user?'/profile':'/auth')} aria-label={user?'Profile':'Sign in'}><UserCircle size={20}/></button>
          <button className="icon-button xl:hidden" onClick={()=>setOpen(v=>!v)} aria-expanded={open} aria-controls="mobile-navigation" aria-label="Menu">{open?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
      </div>
      {open && <div id="mobile-navigation" className="border-t border-gold/20 bg-ivory px-4 py-5 shadow-xl dark:bg-[#17100e] xl:hidden">
        <form onSubmit={submit} className="mb-4 flex gap-2"><label className="sr-only" htmlFor="mobile-search">{t('search')}</label><input id="mobile-search" className="field" value={query} onChange={e=>setQuery(e.target.value)} placeholder={t('search')}/><button className="icon-button" aria-label="Search"><Search size={18}/></button></form>
        <nav className="grid grid-cols-2 gap-2" aria-label="Mobile navigation">{navItems.map(([path,key])=><NavLink key={path} to={`/${path}`} onClick={()=>setOpen(false)} className="rounded-xl border border-gold/20 p-3 text-sm font-semibold hover:bg-gold/10">{t(key)}</NavLink>)}</nav>
        <div className="mt-4 flex gap-2"><button className="btn-secondary flex-1" onClick={()=>setLanguage(language==='te'?'en':'te')}>{language==='te'?'English':'తెలుగు'}</button><button className="btn-secondary flex-1" onClick={toggleTheme}>{theme==='light'?<Moon size={17}/>:<Sun size={17}/>} {theme==='light'?'Dark':'Light'}</button></div>
      </div>}
    </header>
  );
}
