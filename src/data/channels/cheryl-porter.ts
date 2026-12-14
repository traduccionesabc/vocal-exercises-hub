import catalogJson from './cheryl-porter-catalog.json';
import type { ChannelBundle, CuratedPlaylist, VocalVideo } from '../../types/vocal';

export const CHERYL_PORTER_BUNDLE: ChannelBundle = {
  channel: {
    id: 'cheryl-porter',
    name: 'Cheryl Porter Vocal Coach',
    handle: '@CherylPorterVocalCoach',
    url: 'https://www.youtube.com/@CherylPorterVocalCoach/videos',
    description:
      'Entrenamientos vocales dinámicos de 10 minutos, ejercicios de agilidad, riffs, respiración, articulación y dúos interactivos (solo ejercicios prácticos seleccionados).',
    language: 'EN / ES / IT',
    country: 'Estados Unidos',
    subscribers: '13,3 M',
    accentColor: '#be185d',
    addedAt: '2026-12-14',
    isBuiltIn: true,
  },
  videos: catalogJson.videos as VocalVideo[],
  playlists: catalogJson.playlists as CuratedPlaylist[],
};
