import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useScrollReset = () => {
  const location = useLocation();

  useEffect(() => {
    // Force scroll to top on any route change
    const resetScroll = () => {
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo(0, 0);
    };

    // Reset immediately
    resetScroll();

    // Also reset after a short delay to ensure it works with any async operations
    const timeoutId = setTimeout(resetScroll, 100);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);
};

export default useScrollReset;
