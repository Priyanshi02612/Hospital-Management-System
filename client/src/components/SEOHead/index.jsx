import { useEffect } from 'react';

const setMetaTag = (attrName, attrValue, content) => {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

const SEOHead = ({
  title,
  description,
  noindex = false,
  structuredData = null,
}) => {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ZeeCare Medical Center`
      : 'ZeeCare Medical Center | Trusted Healthcare for Your Family';
    document.title = fullTitle;

    if (description) {
      setMetaTag('name', 'description', description);
      setMetaTag('property', 'og:description', description);
    }
    setMetaTag('property', 'og:title', fullTitle);
    setMetaTag('name', 'robots', noindex ? 'noindex, nofollow' : 'index, follow');

    const scriptId = 'zeecare-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [title, description, noindex, structuredData]);

  return null;
};

export default SEOHead;
