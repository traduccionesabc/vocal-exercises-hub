import type { ChannelBundle } from '../../types/vocal';
import { AREH_BUNDLE } from './areh';
import { CHERYL_PORTER_BUNDLE } from './cheryl-porter';
import { DOTS_SINGING_BUNDLE } from './dots-singing';
import { DR_DAN_BUNDLE } from './dr-dan';
import { DREKXEL_BUNDLE } from './drekxel';
import { JEFF_ROLKA_BUNDLE } from './jeff-rolka';
import { SAHER_GALT_BUNDLE } from './saher-galt';

/**
 * Registro central de canales integrados en el repositorio.
 *
 * Para añadir un nuevo canal de forma permanente en el código:
 * 1. Crea `src/data/channels/<slug>.ts` exportando un `ChannelBundle`.
 * 2. Impórtalo y añádelo al array `BUILT_IN_CHANNEL_BUNDLES`.
 *
 * También puedes añadir canales y ejercicios directamente desde la interfaz web
 * ("+ Añadir canal / vídeo") y exportar el JSON resultante.
 */
export const BUILT_IN_CHANNEL_BUNDLES: ChannelBundle[] = [
  DOTS_SINGING_BUNDLE,
  JEFF_ROLKA_BUNDLE,
  DREKXEL_BUNDLE,
  SAHER_GALT_BUNDLE,
  CHERYL_PORTER_BUNDLE,
  AREH_BUNDLE,
  DR_DAN_BUNDLE,
];
