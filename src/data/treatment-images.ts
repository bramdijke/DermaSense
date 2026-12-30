import type { ImageMetadata } from 'astro';
// PLACEHOLDER: allemaal voorbeeldfoto's via Unsplash, vervangen door eigen foto's.
// gezicht  – Dominique Rivas   https://unsplash.com/photos/rWwuf8yKw4Y
// massage  – Rosalie Gdy       https://unsplash.com/photos/B4Y17X3uY7I
// sugaring – Diana Polekhina   https://unsplash.com/photos/Mc025PkuCRc
// pedicure – Kelsey Curtis     https://unsplash.com/photos/kD9qprR6HBI (liefst een foto van voeten)
import gezicht from '../assets/placeholder-aan-het-werk.jpg';
import massage from '../assets/baumann/handen.jpg';
import sugaring from '../assets/baumann/potje.jpg';
import pedicure from '../assets/baumann/creme.jpg';

export const treatmentImages: Record<string, { src: ImageMetadata; alt: string; focus: string }> = {
  gezichtsbehandeling: {
    src: gezicht,
    alt: 'Handen masseren zacht het gezicht van een klant tijdens een gezichtsbehandeling',
    focus: '55% 20%',
  },
  'anti-stress-massage': {
    src: massage,
    alt: 'Handen masseren het gezicht van een vrouw met gesloten ogen',
    focus: '50% 40%',
  },
  'body-sugaring': {
    src: sugaring,
    alt: 'Een open roze potje met pasta, van bovenaf',
    focus: '50% 50%',
  },
  pedicure: {
    src: pedicure,
    alt: 'Een veeg witte crème op een zachtbeige ondergrond',
    focus: '50% 50%',
  },
};
