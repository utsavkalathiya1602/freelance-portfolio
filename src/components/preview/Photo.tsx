import type { CSSProperties } from "react";
import { previewPhotos, type PhotoName } from "@/data/preview-photos";

/**
 * A photo inside a website preview. Files come in two widths (640 and up to 1280), and the browser
 * picks one from the size the picture is drawn at, so small frames stay light. The widths given to
 * the browser are lower than the real ones: cropping a wide photo into a tall box enlarges it.
 */
export function Photo({ name, style, className = "" }: { name: PhotoName; style?: CSSProperties; className?: string }) {
  const { width, focus } = previewPhotos[name];
  const path = `/images/preview/${name}`;
  return (
    // The files are already resized, so next/image would add nothing here.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${path}-640.webp`}
      srcSet={`${path}-640.webp 400w, ${path}-1280.webp ${Math.round(width * 0.625)}w`}
      sizes="auto, (min-width: 1024px) 50vw, 100vw"
      alt=""
      loading="lazy"
      decoding="async"
      draggable={false}
      className={`block h-full w-full object-cover ${className}`}
      style={{ objectPosition: focus, ...style }}
    />
  );
}
