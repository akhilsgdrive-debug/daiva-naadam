import { useEffect } from 'react';

const SITE_URL = 'https://akhilsgdrive-debug.github.io/daiva-naadam';

function upsertMeta(selector: string, attribute: string, value: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    const [, key, name] = selector.match(/meta\[(name|property)="([^"]+)"\]/) || [];
    if (key && name) element.setAttribute(key, name);
    document.head.appendChild(element);
  }
  element.setAttribute(attribute, value);
}

function upsertCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

export function Seo({ title, description, path = '' }: { title: string; description: string; path?: string }) {
  useEffect(() => {
    document.title = `${title} | దైవనాదం`;
    upsertMeta('meta[name="description"]', 'content', description);
    upsertMeta('meta[property="og:title"]', 'content', title);
    upsertMeta('meta[property="og:description"]', 'content', description);
    upsertMeta('meta[property="og:url"]', 'content', `${SITE_URL}${path}`);
    upsertCanonical(`${SITE_URL}${path}`);
  }, [title, description, path]);
  return null;
}

export default Seo;
