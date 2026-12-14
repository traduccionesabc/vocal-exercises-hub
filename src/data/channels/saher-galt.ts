import catalogJson from './saher-galt-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const SAHER_GALT_BUNDLE: ChannelBundle = {
  channel: {
    id: 'saher-galt',
    name: 'Saher Galt',
    handle: '@SaherGalt',
    url: 'https://www.youtube.com/@SaherGalt/videos',
    description:
      'Prácticas vocales interactivas de riffs y vocal runs (pentatónicos, blues, pop, exóticos), afinación, lectura cantada (sight singing), intervalos, armonías y precisión rítmica.',
    language: 'EN',
    country: 'Estados Unidos',
    subscribers: '250 K',
    accentColor: '#4f46e5',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
