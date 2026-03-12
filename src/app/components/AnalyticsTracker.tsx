import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageview, trackEvent } from '../analytics';

export default function AnalyticsTracker() {
  const location = useLocation();
  const trackedDepths = useRef(new Set<number>());
  const isFirstRender = useRef(true);

  // Track Page Views
  useEffect(() => {
    if (isFirstRender.current) {
      // Prevent duplicate page view on initial load since index.html gtag handles it.
      isFirstRender.current = false;
      return;
    }

    // Reset scroll tracking on new page loads
    trackedDepths.current.clear();
    
    // Log the page view on route change
    trackPageview(location.pathname + location.search);
  }, [location.pathname, location.search]);

  // Track Scroll Depth (25%, 50%, 75%, 90%)
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      const scrollPercentage = ((scrollPosition + windowHeight) / documentHeight) * 100;
      
      const depthsToTrack = [25, 50, 75, 90];
      
      depthsToTrack.forEach(depth => {
        if (scrollPercentage >= depth && !trackedDepths.current.has(depth)) {
          trackedDepths.current.add(depth);
          trackEvent('scroll_depth', {
            depth_threshold: depth,
            page_path: location.pathname
          });
        }
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  return null;
}
