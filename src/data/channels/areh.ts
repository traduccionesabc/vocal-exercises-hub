import catalogJson from './areh-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const AREH_BUNDLE: ChannelBundle = {
  channel: {
    id: 'areh',
    name: 'Areh',
    handle: '@Areh',
    url: 'https://www.youtube.com/@Areh/videos',
    description:
      'Escalas guiadas para entrenar (hombre y mujer), calentamientos, ejercicios de passaggio, voz mixta, belting sin esfuerzo y regulación de presión subglótica en español.',
    language: 'ES',
    country: 'España',
    subscribers: '822 K',
    accentColor: '#0f766e',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
