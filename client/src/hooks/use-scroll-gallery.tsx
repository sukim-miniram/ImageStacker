import { useState, useEffect, useCallback, RefObject } from "react";

interface UseScrollGalleryProps {
  totalImages: number;
  containerRef: RefObject<HTMLDivElement>;
}

interface UseScrollGalleryReturn {
  currentIndex: number;
  scrollProgress: number;
  incomingTransform: string;
}

export function useScrollGallery({ 
  totalImages, 
  containerRef 
}: UseScrollGalleryProps): UseScrollGalleryReturn {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;

    const scrollTop = window.pageYOffset;
    const windowHeight = window.innerHeight;
    
    // Calculate which image section we're in
    const rawIndex = scrollTop / windowHeight;
    const newCurrentIndex = Math.floor(rawIndex);
    const progress = rawIndex - newCurrentIndex;

    // Clamp the current index to valid range
    const clampedIndex = Math.max(0, Math.min(newCurrentIndex, totalImages - 1));
    
    setCurrentIndex(clampedIndex);
    setScrollProgress(progress);
  }, [totalImages, containerRef]);

  useEffect(() => {
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, [handleScroll]);

  // Calculate incoming image transform
  const incomingTransform = `translateY(${(1 - scrollProgress) * 100}vh)`;

  return {
    currentIndex,
    scrollProgress,
    incomingTransform,
  };
}
