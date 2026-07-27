import { MetadataRoute } from 'next';
import { personalData } from '@/lib/data';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${personalData.fullName} | Portfolio`,
    short_name: personalData.fullName,
    description: personalData.summary,
    start_url: '/',
    display: 'standalone',
    background_color: '#090d16',
    theme_color: '#3b82f6',
    icons: [
      {
        src: personalData.avatarUrl,
        sizes: '192x192',
        type: 'image/jpeg',
      },
      {
        src: personalData.avatarUrl,
        sizes: '512x512',
        type: 'image/jpeg',
      },
    ],
  };
}
