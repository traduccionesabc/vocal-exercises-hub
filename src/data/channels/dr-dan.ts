import catalogJson from './dr-dan-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const DR_DAN_BUNDLE: ChannelBundle = {
  channel: {
    id: 'dr-dan',
    name: "Dr Dan's Voice Essentials",
    handle: '@DrDanRobinson',
    url: 'https://www.youtube.com/@DrDanRobinson/videos',
    description:
      'Calentamientos y enfriamientos vocales de 5 y 10 minutos (voz masculina y femenina), lip bubbles, resonancia, voz mixta y control de registros por el especialista vocal Dr Dan.',
    language: 'EN',
    country: 'Australia',
    subscribers: '271 K',
    accentColor: '#7c3aed',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
