import catalogJson from './jeff-rolka-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const JEFF_ROLKA_BUNDLE: ChannelBundle = {
  channel: {
    id: 'jeff-rolka',
    name: 'Jeff Rolka',
    handle: '@JeffRolka',
    url: 'https://www.youtube.com/@JeffRolka/videos',
    description:
      'Calentamientos diarios y ejercicios guiados al piano y guitarra organizados por tesitura (soprano, mezzo, alto, tenor, baritenor y barítono), recuperación vocal, agilidad y pasaje.',
    language: 'EN',
    country: 'Reino Unido',
    subscribers: '172 K',
    accentColor: '#2563eb',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
