import { useEffect,useMemo,useState } from 'react';
import { content as sampleContent } from '../data/content';
import { getPublishedContent } from '../services/contentRepository';
import type { ContentItem,ContentType } from '../types';

export function useContent(type?:ContentType){const [remote,setRemote]=useState<ContentItem[]>([]);const [loading,setLoading]=useState(Boolean(type));useEffect(()=>{let active=true;setLoading(true);getPublishedContent(type).then(items=>{if(active)setRemote(items)}).finally(()=>{if(active)setLoading(false)});return()=>{active=false};},[type]);const items=useMemo(()=>{const local=type?sampleContent.filter(i=>i.type===type):sampleContent;const ids=new Set(remote.map(i=>`${i.type}:${i.slug}`));return[...remote,...local.filter(i=>!ids.has(`${i.type}:${i.slug}`))];},[remote,type]);return{items,loading};}
