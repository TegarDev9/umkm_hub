import { useState, useEffect } from 'react';

interface BreakpointConfig {
  mobile: number;
  tablet: number;
  desktop: number;
  wide: number;
}

interface ResponsiveState {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  isWide: boolean;
  screenWidth: number;
  orientation: 'portrait' | 'landscape';
}

const defaultBreakpoints: BreakpointConfig = {
  mobile: 640,
  tablet: 768,
  desktop: 1024,
  wide: 1280,
};

export const useResponsiveDesign = (breakpoints: BreakpointConfig = defaultBreakpoints) => {
  const [responsiveState, setResponsiveState] = useState<ResponsiveState>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isWide: false,
    screenWidth: 0,
    orientation: 'portrait',
  });

  useEffect(() => {
    const updateResponsiveState = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      setResponsiveState({
        screenWidth: width,
        isMobile: width < breakpoints.mobile,
        isTablet: width >= breakpoints.mobile && width < breakpoints.desktop,
        isDesktop: width >= breakpoints.desktop && width < breakpoints.wide,
        isWide: width >= breakpoints.wide,
        orientation: height > width ? 'portrait' : 'landscape',
      });
    };

    // Initial check
    updateResponsiveState();

    // Listen for window resize
    window.addEventListener('resize', updateResponsiveState);
    window.addEventListener('orientationchange', updateResponsiveState);

    // Cleanup
    return () => {
      window.removeEventListener('resize', updateResponsiveState);
      window.removeEventListener('orientationchange', updateResponsiveState);
    };
  }, [breakpoints]);

  // Helper functions
  const getGridCols = (mobile: number, tablet?: number, desktop?: number, wide?: number) => {
    if (responsiveState.isMobile) return mobile;
    if (responsiveState.isTablet && tablet) return tablet;
    if (responsiveState.isDesktop && desktop) return desktop;
    if (responsiveState.isWide && wide) return wide;
    return mobile;
  };

  const getContainerClass = () => {
    if (responsiveState.isMobile) return 'container-mobile';
    if (responsiveState.isTablet) return 'container-tablet';
    if (responsiveState.isDesktop) return 'container-desktop';
    return 'container-wide';
  };

  const getSafeAreaClass = () => {
    if (responsiveState.isMobile) {
      return responsiveState.orientation === 'portrait' 
        ? 'pb-safe-bottom' 
        : 'pl-safe-left pr-safe-right';
    }
    return '';
  };

  return {
    ...responsiveState,
    getGridCols,
    getContainerClass,
    getSafeAreaClass,
  };
};

// Hook untuk manage mobile gestures
export const useMobileGestures = () => {
  const [touchStart, setTouchStart] = useState<{ x: number; y: number } | null>(null);
  const [touchEnd, setTouchEnd] = useState<{ x: number; y: number } | null>(null);

  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd({
      x: e.targetTouches[0].clientX,
      y: e.targetTouches[0].clientY,
    });
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;

    const distanceX = touchStart.x - touchEnd.x;
    const distanceY = touchStart.y - touchEnd.y;
    const isLeftSwipe = distanceX > 50;
    const isRightSwipe = distanceX < -50;
    const isUpSwipe = distanceY > 50;
    const isDownSwipe = distanceY < -50;

    return {
      isLeftSwipe,
      isRightSwipe,
      isUpSwipe,
      isDownSwipe,
      distanceX,
      distanceY,
    };
  };

  return {
    onTouchStart,
    onTouchMove,
    onTouchEnd,
  };
};

// Hook untuk manage scroll behavior di mobile
export const useMobileScroll = () => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;
    let lastScrollY = window.scrollY;

    const updateScroll = () => {
      const currentScrollY = window.scrollY;
      
      setScrollY(currentScrollY);
      setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
      setIsScrolling(true);
      
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setIsScrolling(false);
        setScrollDirection(null);
      }, 150);
      
      lastScrollY = currentScrollY;
    };

    window.addEventListener('scroll', updateScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const scrollToElement = (elementId: string) => {
    const element = document.getElementById(elementId);
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return {
    isScrolling,
    scrollDirection,
    scrollY,
    scrollToTop,
    scrollToElement,
  };
};