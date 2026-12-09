import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { content as sampleContent } from '../data/content';
import { getPublishedContent } from '../services/contentRepository';
import type { ContentItem } from '../types';

interface CatalogValue { items: ContentItem[]; loading: boolean; refresh: () => Promise<void>; }
const CatalogContext = createContext<CatalogValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [remote, setRemote] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(false);
  const refresh = useCallback(async () => {
    setLoading(true);
    try { setRemote(await getPublishedContent()); }
    catch (error) { console.warn('Published Firestore content could not be loaded.', error); }
    finally { setLoading(false); }
  }, []);
  useEffect(() => { void refresh(); }, [refresh]);
  const items = useMemo(() => {
    const remoteKeys = new Set(remote.map((item: ContentItem) => `${item.type}:${item.slug}`));
    return [...remote, ...sampleContent.filter((item: ContentItem) => !remoteKeys.has(`${item.type}:${item.slug}`))];
  }, [remote]);
  return <CatalogContext.Provider value={{ items, loading, refresh }}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error('useCatalog must be used within CatalogProvider');
  return value;
}
