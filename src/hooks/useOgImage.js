import { useState, useEffect } from 'react';
import { lookupOgImage } from '../api/rssApi';

export default function useOgImage(article) {
  const url = article?.url || null;
  const feedImage = article?.image || null;
  const [resolved, setResolved] = useState(null);

  useEffect(() => {
    let dead = false;
    if (!url || feedImage) return undefined;
    lookupOgImage(url)
      .then((img) => { if (!dead) setResolved({ url, img }); })
      .catch(() => { /* the monogram holds the card */ });
    return () => { dead = true; };
    
  }, [url, feedImage]);
  
  const ogImage = resolved && resolved.url === url ? resolved.img : null;
  return feedImage || ogImage;
}
