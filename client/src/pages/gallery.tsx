import { useQuery } from "@tanstack/react-query";
import { type Photo } from "@shared/schema";
import PhotoGallery from "@/components/photo-gallery";
import { AlertCircle, Loader2 } from "lucide-react";

export default function Gallery() {
  const { data: photos, isLoading, error } = useQuery<Photo[]>({
    queryKey: ["/api/photos"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[hsl(0,0%,5%)]">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="h-8 w-8 text-[hsl(0,0%,95%)] animate-spin" />
          <p className="text-[hsl(0,0%,95%)] text-sm">Loading gallery...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[hsl(0,0%,5%)]">
        <div className="flex flex-col items-center gap-4 p-8 text-center">
          <AlertCircle className="h-12 w-12 text-[hsl(0,84%,60%)]" />
          <h1 className="text-2xl font-semibold text-[hsl(0,0%,95%)]">Failed to Load Gallery</h1>
          <p className="text-[hsl(0,0%,60%)] max-w-md">
            Unable to load the photo gallery. Please check your connection and try again.
          </p>
        </div>
      </div>
    );
  }

  if (!photos || photos.length === 0) {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[hsl(0,0%,5%)]">
        <div className="flex flex-col items-center gap-4 p-8 text-center">
          <div className="text-4xl opacity-60">📷</div>
          <h1 className="text-2xl font-semibold text-[hsl(0,0%,95%)]">No Photos Found</h1>
          <p className="text-[hsl(0,0%,60%)] max-w-md">
            The gallery is empty. Please add some photos to get started.
          </p>
        </div>
      </div>
    );
  }

  return <PhotoGallery photos={photos} />;
}
