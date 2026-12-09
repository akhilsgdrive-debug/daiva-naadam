import { createContext, useContext, useState, type ReactNode } from 'react';
import { readStorage, writeStorage } from '../utils/storage';
type Value={ favourites:string[]; recentlyViewed:string[]; listeningHistory:string[]; toggleFavourite:(slug:string)=>void; addRecent:(slug:string)=>void; addListening:(slug:string)=>void };
const Context=createContext<Value|null>(null);
export function PreferenceProvider({children}:{children:ReactNode}){
  const [favourites,setFavourites]=useState<string[]>(()=>readStorage('dn-favourites',[]));
  const [recentlyViewed,setRecent]=useState<string[]>(()=>readStorage('dn-recent',[]));
  const [listeningHistory,setListening]=useState<string[]>(()=>readStorage('dn-listening',[]));
  const save=(setter:React.Dispatch<React.SetStateAction<string[]>>,key:string,updater:(v:string[])=>string[])=>setter(old=>{const next=updater(old);writeStorage(key,next);return next;});
  return <Context.Provider value={{favourites,recentlyViewed,listeningHistory,
    toggleFavourite:slug=>save(setFavourites,'dn-favourites',v=>v.includes(slug)?v.filter(x=>x!==slug):[...v,slug]),
    addRecent:slug=>save(setRecent,'dn-recent',v=>[slug,...v.filter(x=>x!==slug)].slice(0,12)),
    addListening:slug=>save(setListening,'dn-listening',v=>[slug,...v.filter(x=>x!==slug)].slice(0,20))
  }}>{children}</Context.Provider>;
}
export function usePreferences(){const value=useContext(Context);if(!value)throw new Error('PreferenceProvider is missing');return value;}
