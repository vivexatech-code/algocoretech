import Image from "next/image";
import { getImageSrc, isCloudinaryConfigured } from "@/lib/cloudinary";
import { cn } from "@/lib/utils";

type Props = {
  publicId: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  sizes?: string;
  fill?: boolean;
};

function Placeholder({
  alt,
  className,
  fill,
  width,
  height,
}: {
  alt: string;
  className?: string;
  fill?: boolean;
  width: number;
  height: number;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={cn(
        "relative overflow-hidden bg-surface-muted",
        fill ? "h-full w-full" : "",
        className,
      )}
      style={fill ? undefined : { width, height }}
    >
      <div className="absolute inset-0 grid-fade opacity-70" />
      <div className="absolute inset-0 bg-gradient-to-br from-accent/20 via-transparent to-surface-dark/20" />
      <div className="absolute bottom-4 left-4 right-4">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-strong/80">
          Visual placeholder
        </p>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{alt}</p>
      </div>
    </div>
  );
}

export function CloudinaryImage({
  publicId,
  alt,
  width,
  height,
  className,
  priority = false,
  sizes,
  fill = false,
}: Props) {
  const src = getImageSrc(publicId, { width: fill ? 1600 : width, height: fill ? 1200 : height });

  if (!isCloudinaryConfigured() || !src) {
    return (
      <Placeholder
        alt={alt}
        className={className}
        fill={fill}
        width={width}
        height={height}
      />
    );
  }

  if (fill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        className={cn("object-cover", className)}
        sizes={sizes || "100vw"}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      sizes={sizes}
      priority={priority}
    />
  );
}
