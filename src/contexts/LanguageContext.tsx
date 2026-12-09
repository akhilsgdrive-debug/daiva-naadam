import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Language } from '../types';
import { readStorage, writeStorage } from '../utils/storage';

const dictionary: Record<string, Record<Language, string>> = {
  home:{te:'హోమ్',en:'Home'}, deities:{te:'దేవతలు',en:'Gods & Goddesses'}, stotrams:{te:'స్తోత్రాలు',en:'Stotrams'},
  mantras:{te:'మంత్రాలు',en:'Mantras'}, songs:{te:'భక్తి గీతాలు',en:'Devotional Songs'}, temples:{te:'దేవాలయాలు',en:'Temples'},
  festivals:{te:'పండుగలు',en:'Festivals'}, spiritual:{te:'ఆధ్యాత్మికం',en:'Spiritual Knowledge'}, about:{te:'మా గురించి',en:'About Us'},
  contact:{te:'సంప్రదించండి',en:'Contact Us'}, read:{te:'చదవండి',en:'Read'}, explore:{te:'అన్వేషించండి',en:'Explore'},
  listen:{te:'వినండి',en:'Listen'}, search:{te:'వెతకండి…',en:'Search…'}, viewAll:{te:'అన్నీ చూడండి',en:'View all'},
  share:{te:'పంచుకోండి',en:'Share'}, copy:{te:'కాపీ',en:'Copy'}, favourite:{te:'ఇష్టమైనవి',en:'Favourite'}, back:{te:'వెనుకకు',en:'Back'},
};

type Value = { language: Language; setLanguage:(v:Language)=>void; t:(key:string)=>string; text:(te:string,en:string)=>string };
const LanguageContext = createContext<Value | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => readStorage('dn-language', 'te'));
  useEffect(() => { document.documentElement.lang = language; writeStorage('dn-language', language); }, [language]);
  const value = useMemo<Value>(() => ({ language, setLanguage:setLanguageState, t:key=>dictionary[key]?.[language] ?? key, text:(te,en)=>language==='te'?te:en }), [language]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useLanguage(){ const value=useContext(LanguageContext); if(!value) throw new Error('LanguageProvider is missing'); return value; }
