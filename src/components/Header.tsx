import { useState, type FormEvent } from 'react';
import { Heart, Menu, Moon, Search, Sun, UserRound, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';

const nav = [
  ['deities','deities'], ['stotrams','stotrams'], ['mantras','mantras'], ['songs','songs'],
  ['temples','temples'], ['festivals','festivals'], ['spiritual','spiritual'], ['about','about'],
] as const;

export function Header() {
  const { t, language, setLanguage, text } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const navigate = useNavigate();
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); const form = new FormData(event.currentTarget); const q = String(form.get('q') || '').trim(); if (q) { navigate(`/search?q=${encodeURIComponent(q)}`); setSearchOpen(false); setOpen(false); } };

  return <>
    <a className="skip-link" href="#main-content">{text('ప్రధాన విషయానికి వెళ్ళండి', 'Skip to main content')}</a>
    <header className="site-header">
      <div className="announcement">{text('భక్తికి స్వరం... ఆధ్యాత్మికతకు చిరునామా', 'Where Devotion Finds Its Voice.')}</div>
      <div className="nav-shell">
        <Link className="brand" to="/" aria-label="Daiva Naadam home"><img src={`${import.meta.env.BASE_URL}logo.svg`} alt="" /><span><strong>దైవనాదం</strong><small>DAIVA NAADAM</small></span></Link>
        <nav className={`primary-nav ${open ? 'open' : ''}`} aria-label={text('ప్రధాన నావిగేషన్', 'Primary navigation')}>
          <NavLink to="/" end onClick={() => setOpen(false)}>{t('home')}</NavLink>
          {nav.map(([key,path]) => <NavLink key={path} to={`/${path}`} onClick={() => setOpen(false)}>{t(key)}</NavLink>)}
        </nav>
        <div className="nav-tools">
          <button className="icon-button" onClick={() => setSearchOpen(!searchOpen)} aria-label={t('search')}><Search /></button>
          <button className="language-button" onClick={() => setLanguage(language === 'te' ? 'en' : 'te')} aria-label={text('భాష మార్చండి', 'Change language')}>{language === 'te' ? 'EN' : 'తె'}</button>
          <button className="icon-button" onClick={toggleTheme} aria-label={text('థీమ్ మార్చండి', 'Toggle theme')}>{theme === 'dark' ? <Sun /> : <Moon />}</button>
          <Link className="icon-button" to="/profile" aria-label={text('ఇష్టమైనవి', 'Favourites')}><Heart /></Link>
          <Link className="icon-button account" to={user ? '/profile' : '/auth'} aria-label={t('signIn')}><UserRound /><span>{user?.displayName?.split(' ')[0] || t('signIn')}</span></Link>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-label={text('మెను', 'Menu')}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {searchOpen && <form className="header-search" onSubmit={submit}><Search /><input autoFocus name="q" placeholder={t('search')} aria-label={t('search')} /><button className="button small" type="submit">{t('search')}</button></form>}
    </header>
  </>;
}
