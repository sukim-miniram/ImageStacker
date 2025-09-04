import { useState, useRef, useEffect } from "react";
import { type Photo } from "@shared/schema";
import { useScrollGallery } from "@/hooks/use-scroll-gallery";
import { AlertCircle } from "lucide-react";

interface PhotoGalleryProps {
  photos: Photo[];
}

interface ImageState {
  loaded: boolean;
  error: boolean;
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageStates, setImageStates] = useState<Record<string, ImageState>>({});
  const [preloadedImages, setPreloadedImages] = useState<Set<string>>(new Set());

  const {
    currentIndex,
    scrollProgress,
    incomingTransform,
  } = useScrollGallery({
    totalImages: photos.length,
    containerRef,
  });

  // Preload images
  useEffect(() => {
    const preloadImage = (url: string) => {
      if (preloadedImages.has(url)) return Promise.resolve();
      
      return new Promise<void>((resolve, reject) => {
        const img = new Image();
        img.onload = () => {
          setPreloadedImages(prev => new Set(prev).add(url));
          resolve();
        };
        img.onerror = reject;
        img.src = url;
      });
    };

    // Preload current and next few images
    const imagesToPreload = photos.slice(currentIndex, currentIndex + 5);
    imagesToPreload.forEach(photo => {
      preloadImage(photo.url).catch(() => {
        // Handle preload errors silently
      });
    });
  }, [currentIndex, photos, preloadedImages]);

  const handleImageLoad = (photoId: string) => {
    setImageStates(prev => ({
      ...prev,
      [photoId]: { loaded: true, error: false }
    }));
  };

  const handleImageError = (photoId: string) => {
    setImageStates(prev => ({
      ...prev,
      [photoId]: { loaded: false, error: true }
    }));
  };

  const currentPhoto = photos[currentIndex];
  const nextPhoto = photos[currentIndex + 1];

  return (
    <div ref={containerRef} className="relative">
      {/* Current Image Container */}
      <div className="fixed top-0 left-0 w-screen h-screen z-[2]">
        <ImageContainer
          photo={currentPhoto}
          imageState={imageStates[currentPhoto?.id]}
          onLoad={() => handleImageLoad(currentPhoto?.id)}
          onError={() => handleImageError(currentPhoto?.id)}
          isPreloaded={preloadedImages.has(currentPhoto?.url)}
        />
      </div>

      {/* Incoming Image Container */}
      {nextPhoto && (
        <div 
          className="fixed top-0 left-0 w-screen h-screen z-[3]"
          style={{
            transform: incomingTransform,
          }}
        >
          <ImageContainer
            photo={nextPhoto}
            imageState={imageStates[nextPhoto.id]}
            onLoad={() => handleImageLoad(nextPhoto.id)}
            onError={() => handleImageError(nextPhoto.id)}
            isPreloaded={preloadedImages.has(nextPhoto.url)}
          />
        </div>
      )}

      {/* UI Elements */}
      <div className="fixed top-5 right-5 bg-black/50 text-[hsl(0,0%,95%)] px-4 py-2 rounded-full text-sm font-medium z-10">
        <span data-testid="current-count">{currentIndex + 1}</span> / <span data-testid="total-count">{photos.length}</span>
      </div>

      <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 w-48 h-0.5 bg-[hsl(0,0%,12%)] rounded-full z-10">
        <div 
          className="h-full bg-[hsl(0,0%,95%)] rounded-full transition-all duration-300 ease-out"
          style={{ width: `${((currentIndex + scrollProgress) / photos.length) * 100}%` }}
          data-testid="progress-bar"
        />
      </div>

      {/* Scroll Spacer */}
      <div 
        className="relative z-0"
        style={{ height: `${photos.length * 100}vh` }}
      />
    </div>
  );
}

interface ImageContainerProps {
  photo: Photo;
  imageState?: ImageState;
  onLoad: () => void;
  onError: () => void;
  isPreloaded: boolean;
}

function ImageContainer({ photo, imageState, onLoad, onError, isPreloaded }: ImageContainerProps) {
  if (!photo) return null;

  const isLoading = !imageState?.loaded && !imageState?.error;
  const hasError = imageState?.error;

  return (
    <div className="relative w-full h-full">
      {/* Loading State */}
      {isLoading && (
        <div className="absolute inset-0 bg-[hsl(0,0%,5%)] flex items-center justify-center z-[4]">
          <div className="flex flex-col items-center gap-3">
            <div className="w-10 h-10 border-2 border-[hsl(0,0%,15%)] border-t-[hsl(0,0%,95%)] rounded-full animate-spin" />
            <p className="text-[hsl(0,0%,60%)] text-sm">Loading image...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {hasError && (
        <div className="absolute inset-0 bg-[hsl(0,0%,12%)] flex items-center justify-center z-[4]">
          <div className="flex flex-col items-center gap-3 text-[hsl(0,0%,60%)]">
            <AlertCircle className="w-12 h-12 opacity-60" />
            <p className="text-sm">Failed to load image</p>
          </div>
        </div>
      )}

      {/* Main Image */}
      <img
        src={photo.url}
        alt={photo.alt}
        className="w-full h-full object-cover object-center"
        onLoad={onLoad}
        onError={onError}
        style={{
          opacity: imageState?.loaded ? 1 : 0,
          transition: 'opacity 0.3s ease-out'
        }}
        data-testid={`photo-${photo.id}`}
      />
    </div>
  );
}
