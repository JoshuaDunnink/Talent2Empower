// The representative photo per offering (home hub, cards). Imported images are optimised at
// build time; photography comes from the photo pipeline (src/data/fotografie-manifest.json).
import type { ImageMetadata } from 'astro';
import homeGesprek from '../assets/photos/home-gesprek.jpg';
import watersportHero from '../assets/images/proto-b2c3935b.jpg';
import fotografie from './fotografie-manifest.json';
import type { ThemeId } from './offerings';

export interface OfferingImage {
  src: ImageMetadata | string;
  alt: string;
  width?: number;
  height?: number;
}

const portfolioCover = fotografie[0];

export const offeringImages: Record<ThemeId, OfferingImage> = {
  begeleiding: {
    src: homeGesprek,
    alt: 'Twee volwassenen in gesprek aan een tafel',
  },
  watersport: {
    // Interim: low-resolution image from the live site; replace with a real lesson photo.
    src: watersportHero,
    alt: 'Wingfoiler op zee bij zonsondergang',
  },
  fotografie: {
    src: portfolioCover.src,
    width: portfolioCover.width,
    height: portfolioCover.height,
    alt: 'Turnsters en hun trainster in de sporthal, van achteren gezien',
  },
};
