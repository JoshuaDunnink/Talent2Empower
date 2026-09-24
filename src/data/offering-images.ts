// The representative photo per offering (home hub, cards). Imported images are optimised at
// build time; photography comes from the photo pipeline (src/data/fotografie-manifest.json).
import type { ImageMetadata } from 'astro';
import homeGesprek from '../assets/photos/home-gesprek.jpg';
import watersportHero from '../assets/images/proto-b2c3935b.jpg';
import watersportSection from '../assets/images/proto-4eb7ef35.jpg';
import fotografie from './fotografie-manifest.json';
import type { ThemeId } from './offerings';

export interface OfferingImage {
  src: ImageMetadata | string;
  alt: string;
  width?: number;
  height?: number;
}

const portfolioCover = fotografie[0];

// Interim: low-resolution images from the live site; replace with real lesson photos.
export const watersportImages = {
  hero: { src: watersportHero, alt: 'Wingfoiler op zee bij zonsondergang' },
  section: { src: watersportSection, alt: 'Windsurfer op het water' },
} satisfies Record<string, OfferingImage & { src: ImageMetadata }>;

export const offeringImages: Record<ThemeId, OfferingImage> = {
  begeleiding: {
    src: homeGesprek,
    alt: 'Twee volwassenen in gesprek aan een tafel',
  },
  watersport: watersportImages.hero,
  fotografie: {
    src: portfolioCover.src,
    width: portfolioCover.width,
    height: portfolioCover.height,
    alt: 'Turnsters en hun trainster in de sporthal, van achteren gezien',
  },
};
