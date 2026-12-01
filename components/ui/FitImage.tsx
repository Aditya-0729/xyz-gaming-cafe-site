import Image from "next/image";

import { cn } from "@/lib/utils";

type FitImageProps = {
  src: string;
  alt: string;
  /** Same as next/image sizes, e.g. "(min-width: 768px) 33vw, 50vw" */
  sizes: string;
  priority?: boolean;
  /** Extra classes for the main (sharp) image — e.g. hover zoom */
  imageClassName?: string;
  className?: string;
};

/**
 * Shows the FULL image without cropping (object-contain),
 * and fills leftover space with a blurred copy of the same image.
 * Place inside a positioned box (relative + size/aspect ratio).
 */
export function FitImage({ src, alt, sizes, priority, imageClassName, className }: FitImageProps) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Blurred backdrop fills the empty space */}
      <Image
        src={src}
        alt=""
        aria-hidden="true"
        fill
        sizes={sizes}
        className="scale-110 object-cover opacity-50 blur-2xl"
      />
      {/* Full, uncropped image */}
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-contain", imageClassName)}
      />
    </div>
  );
}