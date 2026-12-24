import { photos } from '../config/site.config.js';

const path = (file, width) => `/photos/${file}-${width}.webp`;

export const getPhoto = (key) => photos[key];

export const photoUrl = (photo) => photo.src ?? path(photo.file, photo.widths.at(-1));

export const photoSet = (photo) =>
  photo.src ? undefined : photo.widths.map((w) => `${path(photo.file, w)} ${w}w`).join(', ');

/** Upright version of the hero photos, used on phones. */
export const tallPhotoUrl = (photo) => (photo.tall ? path(`${photo.file}-tall`, 760) : undefined);

export const photoPosition = (photo) =>
  photo.focus ? `${photo.focus[0] * 100}% ${photo.focus[1] * 100}%` : undefined;
