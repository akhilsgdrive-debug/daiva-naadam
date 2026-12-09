import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { collectionByType, sampleContent } from '../data/content';
import { db } from '../services/firebase';
import type { ContentItem, ContentType } from '../types';

interface CatalogValue { items: ContentItem[]; loading: boolean; refresh: () => Promise<void>; }
const CatalogContext = createContext<CatalogValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [remote, setRemote] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(Boolean(db));

  const refresh = useCallback(async () => {
    if (!db) { setLoading(false); return; }
    setLoading(true);
    try {
      const types = Object.keys(collectionByType) as ContentType[];
      const groups = await Promise.all(types.map(async type => {
        const snapshot = await getDocs(query(collection(db!, collectionByType[type]), where('publicationStatus', '==', 'published')));
        return snapshot.docs.map(entry => ({ ...entry.data(), id: entry.id, type } as ContentItem));
      }));
      setRemote(groups.flat());
    } catch (error) {
      console.warn('Published Firestore content could not be loaded.', error);
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { void refresh(); }, [refresh]);

  const items = useMemo(() => {
    const merged = new Map(sampleContent.map(item => [`${item.type}:${item.slug}`, item]));
    remote.forEach(item => merged.set(`${item.type}:${item.slug}`, item));
    return [...merged.values()];
  }, [remote]);

  return <CatalogContext.Provider value={{ items, loading, refresh }}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error('useCatalog must be used within CatalogProvider');
  return value;
}
