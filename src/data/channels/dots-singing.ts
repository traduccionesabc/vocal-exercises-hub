import catalogJson from './dots-singing-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const DOTS_SINGING_BUNDLE: ChannelBundle = {
  channel: {
    id: 'dots-singing',
    name: 'Dots Singing',
    handle: '@DotsSinging',
    url: 'https://www.youtube.com/@DotsSinging/videos',
    description:
      'Ejercicios vocales directos al grano, prácticas de respiración, resonancia, registros y rutinas con acompañamiento de piano para cantantes de todos los niveles.',
    language: 'EN (títulos catalogados ES/EN)',
    country: 'Australia',
    subscribers: '74,1 K',
    accentColor: '#c25e2a',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
