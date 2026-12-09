import { useEffect } from 'react';

export function Seo({ title, description, path = '' }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    document.title = `${title} | దైవనాదం`;
    const setMeta = (selector: string, attribute: string, value: string) => {
      let element = document.querySelector<HTMLMetaElement>(selector);
      if (!element) { element = document.createElement('meta'); document.head.appendChild(element); }
      element.setAttribute(attribute, value);
    };
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
    canonical.href = `https://akhilsgdrive-debug.github.io/daiva-naadam${path}`;
  }, [title, description, path]);
  return null;
}
