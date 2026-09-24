// The representative photo per offering (home hub, cards). Imported images are optimised at
// build time; photography comes from the photo pipeline (src/data/fotografie-manifest.json).
import type { ImageMetadata } from 'astro';
import homeGesprek from '../assets/photos/home-gesprek.jpg';
import wingfoilGrijzeZee from '../assets/photos/watersport-wingfoil-grijze-zee.jpg';
import wingfoilMeer from '../assets/photos/watersport-wingfoil-meer.jpg';
import windsurfMakkum from '../assets/photos/watersport-windsurf-ijsselmeer-makkum.jpg';
import windsurfZonsondergang from '../assets/photos/watersport-windsurf-meer-zonsondergang.jpg';
import fotografie from './fotografie-manifest.json';
import type { ThemeId } from './offerings';

export interface OfferingImage {
  src: ImageMetadata | string;
  alt: string;
  width?: number;
  height?: number;
  srcset?: string;
  avifSrcset?: string;
}

const portfolioCover: OfferingImage = fotografie[0];

// Licensed stock photos of adults (src/assets/LICENSES.md) until real lesson photos exist.
// They show no Talent2Empower lessons, so alt texts describe only what is in the picture.
export const watersportImages = {
  hero: { src: wingfoilGrijzeZee, alt: 'Wingfoiler op een grijze, onstuimige zee' },
  section: {
    src: windsurfMakkum,
    alt: 'Windsurfer aan de horizon van het IJsselmeer bij zonsondergang, met rotsen op de voorgrond',
  },
  windsurfen: {
    src: windsurfZonsondergang,
    alt: 'Windsurfer met zeil op een kalm meer bij zonsondergang',
  },
  wingfoilen: { src: wingfoilMeer, alt: 'Twee wingfoilers op een meer voor een beboste heuvel' },
} satisfies Record<string, OfferingImage & { src: ImageMetadata }>;

export const offeringImages: Record<ThemeId, OfferingImage> = {
  begeleiding: {
    src: homeGesprek,
    alt: 'Twee volwassenen in gesprek aan een tafel',
  },
  // Readable at card size; the watersport hero is a wide shot with a small rider.
  watersport: watersportImages.windsurfen,
  // The first portfolio photo (alt text from src/data/fotografie-alt.json). Keep a photo
  // without recognisable children first: it also appears on the home page.
  fotografie: portfolioCover,
};
