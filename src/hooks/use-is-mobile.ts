import { useCallback, useEffect, useState } from 'react';

export const MOBILE_SCREEN_SIZE = 768;

export const useIsMobile = (mobileScreenSize = MOBILE_SCREEN_SIZE) => {
  const [isMobile, setIsMobile] = useState(false);

  const checkIsMobile = useCallback((event: MediaQueryListEvent) => {
    setIsMobile(event.matches);
  }, []);

  useEffect(() => {
    if (window && typeof window.matchMedia !== 'function') {
      throw Error('matchMedia not supported by browser!');
    }

    setIsMobile(window.matchMedia(`(max-width: ${mobileScreenSize}px)`).matches);

    const mediaListener = window.matchMedia(`(max-width: ${mobileScreenSize}px)`);
    // try catch used to fallback for browser compatibility
    try {
      mediaListener.addEventListener('change', checkIsMobile);
    } catch {
      mediaListener.addListener(checkIsMobile);
    }

    return () => {
      try {
        mediaListener.removeEventListener('change', checkIsMobile);
      } catch {
        mediaListener.removeListener(checkIsMobile);
      }
    };
  }, [checkIsMobile, mobileScreenSize]);

  return isMobile;
};
