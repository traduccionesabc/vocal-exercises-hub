import catalogJson from './drekxel-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const DREKXEL_BUNDLE: ChannelBundle = {
  channel: {
    id: 'drekxel',
    name: 'Clases de canto DREKXEL',
    handle: '@clasesdecantoDREKXEL',
    url: 'https://www.youtube.com/@clasesdecantoDREKXEL/videos',
    description:
      'Calentamientos vocales en español (5, 10 y 15 min) y rutinas de vocalización por nivel (20, 40 y 60 min) separadas para hombre y mujer, voz de pecho, cabeza, mezcla, afinación y SOVT.',
    language: 'ES',
    country: 'México',
    subscribers: '325 K',
    accentColor: '#b45309',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
