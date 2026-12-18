import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageMeta } from '../seo';

function setMeta(attribute: 'name' | 'property', key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function usePageMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = getPageMeta(pathname);
    document.title = meta.title;
    setMeta('name', 'description', meta.description);
    setMeta('property', 'og:site_name', 'Banny Guruji');
    setMeta('property', 'og:type', meta.type || 'website');
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    if (meta.noindex) setMeta('name', 'robots', 'noindex,follow');
    else document.head.querySelector('meta[name="robots"]')?.remove();
    const origin = import.meta.env.VITE_SITE_URL;
    if (origin) {
      const canonicalUrl = new URL(pathname, origin).toString();
      let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) { canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical); }
      canonical.href = canonicalUrl;
      setMeta('property', 'og:url', canonicalUrl);
      setMeta('property', 'og:image', new URL(meta.image, origin).toString());
      setMeta('name', 'twitter:image', new URL(meta.image, origin).toString());
    }
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
  }, [pathname]);
}
