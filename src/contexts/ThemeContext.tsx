import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
type Theme='light'|'dark';
const ThemeContext=createContext<{theme:Theme;toggleTheme:()=>void}|null>(null);
export function ThemeProvider({children}:{children:ReactNode}){
  const [theme,setTheme]=useState<Theme>(()=>readStorage('dn-theme','light'));
  useEffect(()=>{ document.documentElement.classList.toggle('dark',theme==='dark'); writeStorage('dn-theme',theme); },[theme]);
  return <ThemeContext.Provider value={{theme,toggleTheme:()=>setTheme(v=>v==='light'?'dark':'light')}}>{children}</ThemeContext.Provider>;
}
export function useTheme(){const value=useContext(ThemeContext);if(!value)throw new Error('ThemeProvider is missing');return value;}
