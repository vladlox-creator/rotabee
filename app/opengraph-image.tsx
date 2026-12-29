import { ogCard, OG_SIZE } from '@/lib/ogCard';

export const alt = 'Rotabee: a staff rota that tells you what\'s wrong with it';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard('For cafés and small shops', 'A staff rota that tells you what\'s wrong with it.');
}
