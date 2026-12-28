import { ogCard, OG_SIZE } from '@/lib/ogCard';

export const alt = 'Rotabee: the week\'s rota, done in ten minutes';
export const size = OG_SIZE;
export const contentType = 'image/png';

export default function Image() {
  return ogCard('Staff rotas for cafés and shops', 'The week\'s rota, done in ten minutes.');
}
