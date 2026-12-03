import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// Sync canonical & og:url dynamically to current host/path (per SPA SEO pattern)
if (typeof window !== 'undefined') {
  const currentUrl = window.location.origin + window.location.pathname;
  const canonicalLink = document.querySelector('link[rel="canonical"]');
  if (canonicalLink) {
    canonicalLink.setAttribute('href', currentUrl);
  }
  const ogUrlMeta = document.querySelector('meta[property="og:url"]');
  if (ogUrlMeta) {
    ogUrlMeta.setAttribute('content', currentUrl);
  }
}

// Register PWA Service Worker
if ('serviceWorker' in navigator && process.env.NODE_ENV !== 'test') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.log('SW registration error:', err);
    });
  });
}

createRoot(document.getElementById('root')!).render(<App />);
