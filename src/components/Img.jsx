import { getPhoto, photoPosition, photoSet, photoUrl } from '../lib/image.js';

/** Responsive photo that fills its container. `photo` is a key from the photos list in site.config.js. */
export default function Img({ photo, sizes = '100vw', className = '', alt }) {
  const p = getPhoto(photo);
  return (
    <img
      src={photoUrl(p)}
      srcSet={photoSet(p)}
      sizes={sizes}
      width={p.width}
      height={p.height}
      alt={alt ?? p.alt}
      loading="lazy"
      decoding="async"
      style={{ objectPosition: photoPosition(p) }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
