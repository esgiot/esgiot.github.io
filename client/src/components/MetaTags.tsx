/**
 * MetaTags Component — ESGIOT LIMITED
 * Provides dynamic meta tags for SEO optimization
 */
import { useEffect } from "react";

interface MetaTagsProps {
  title: string;
  description: string;
  keywords?: string;
  url?: string;
  image?: string;
}

export default function MetaTags({ title, description, keywords, url, image }: MetaTagsProps) {
  useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta description
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute('content', description);
    }
    
    // Update meta keywords
    if (keywords) {
      const keywordsMeta = document.querySelector('meta[name="keywords"]');
      if (keywordsMeta) {
        keywordsMeta.setAttribute('content', keywords);
      }
    }
    
    // Update Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const ogImage = document.querySelector('meta[property="og:image"]');
    
    if (ogTitle) ogTitle.setAttribute('content', title);
    if (ogDesc) ogDesc.setAttribute('content', description);
    if (ogUrl && url) ogUrl.setAttribute('content', url);
    if (ogImage && image) ogImage.setAttribute('content', image);
    
    // Update Twitter tags
    const twitterTitle = document.querySelector('meta[name="twitter:title"]');
    const twitterDesc = document.querySelector('meta[name="twitter:description"]');
    
    if (twitterTitle) twitterTitle.setAttribute('content', title);
    if (twitterDesc) twitterDesc.setAttribute('content', description);
    
  }, [title, description, keywords, url, image]);

  return null;
}
