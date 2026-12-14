import type {
  CategoryId,
  DurationBucket,
  RoutineFocusId,
  RoutinePreset,
  VocalVideo,
  VoiceType,
} from '../types/vocal';

export function getThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/mqdefault.jpg`;
}

export function getHighResThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
}

export function isLocalFileProtocol(): boolean {
  return typeof window !== 'undefined' && window.location.protocol === 'file:';
}

export function getEmbedUrl(videoId: string, autoplay = true): string {
  const params = new URLSearchParams({
    rel: '0',
    modestbranding: '1',
    autoplay: autoplay ? '1' : '0',
  });
  if (
    typeof window !== 'undefined' &&
    (window.location.protocol === 'https:' || window.location.protocol === 'http:')
  ) {
    params.set('origin', window.location.origin);
  }
  return `https://www.youtube-nocookie.com/embed/${videoId}?${params.toString()}`;
}

export function getWatchUrl(videoId: string): string {
  return `https://www.youtube.com/watch?v=${videoId}`;
}

export function formatDurationTotal(totalSeconds: number): string {
  if (totalSeconds <= 0) return '0 min';
  const hours = Math.floor(totalSeconds / 3600);
  const mins = Math.floor((totalSeconds % 3600) / 60);
  const secs = totalSeconds % 60;
  if (hours > 0) return `${hours} h ${mins} min`;
  if (mins > 0) return secs > 0 ? `${mins} min ${secs} s` : `${mins} min`;
  return `${secs} s`;
}

export function formatViewsCompact(views: number, fallback?: string): string {
  if (fallback && fallback.trim()) return fallback;
  if (!views) return '—';
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1).replace('.', ',')} M`;
  if (views >= 1_000) return `${Math.round(views / 1_000)} K`;
  return String(views);
}

export function matchesDurationBucket(seconds: number, bucket: DurationBucket): boolean {
  switch (bucket) {
    case 'all':
      return true;
    case 'express':
      return seconds > 0 && seconds < 120;
    case 'short':
      return seconds >= 120 && seconds < 300;
    case 'medium':
      return seconds >= 300 && seconds < 720;
    case 'long':
      return seconds >= 720;
  }
}

export const ROUTINE_PRESETS: RoutinePreset[] = [
  {
    id: 'equilibrada',
    name: 'Equilibrada (Completa)',
    shortName: 'Equilibrada',
    description: 'Sesión integral progresiva para activar toda la voz de forma saludable.',
    flowLabel: 'Respiración → Resonancia → Registros → Voz Mixta → Agilidad',
    stepsShort: ['respiracion-apoyo', 'resonancia-colocacion', 'voz-mixta-pasaje'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-cabeza',
      'voz-mixta-pasaje',
      'agilidad-rango',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-pecho',
      'voz-de-cabeza',
      'voz-mixta-pasaje',
      'agilidad-rango',
      'riffs-improvisacion',
      'tecnica-diccion-expresion',
    ],
  },
  {
    id: 'pre-actuacion',
    name: 'Pre-actuación / Calentamiento suave',
    shortName: 'Pre-actuación',
    description: 'Activa la voz sin fatiga antes de cantar en directo, ensayar o grabar.',
    flowLabel: 'Respiración → Lip Trills / SOVT → Humming → Fusión ligera',
    stepsShort: ['respiracion-apoyo', 'resonancia-colocacion', 'resonancia-colocacion'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'resonancia-colocacion',
      'voz-mixta-pasaje',
      'tecnica-diccion-expresion',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'resonancia-colocacion',
      'voz-de-cabeza',
      'voz-mixta-pasaje',
      'tecnica-diccion-expresion',
    ],
    preferKeywords: /(lip trill|lip bubble|lip roll|humming|tarareo|sovt|gentle|suave|siren|sirena|burbujas|straw|pajita)/i,
  },
  {
    id: 'voz-mixta',
    name: 'Voz Mixta, Pasaje y Potencia',
    shortName: 'Voz Mixta',
    description: 'Conecta pecho y cabeza, elimina quiebres (gallos) y desarrolla potencia sin forzar.',
    flowLabel: 'Respiración → Resonancia / Twang → Voz Mixta (x3) → Rango',
    stepsShort: ['resonancia-colocacion', 'voz-mixta-pasaje', 'voz-mixta-pasaje'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-mixta-pasaje',
      'voz-mixta-pasaje',
      'voz-mixta-pasaje',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-pecho',
      'voz-mixta-pasaje',
      'voz-mixta-pasaje',
      'voz-mixta-pasaje',
      'agilidad-rango',
    ],
  },
  {
    id: 'agudos-cabeza',
    name: 'Notas Agudas y Voz de Cabeza',
    shortName: 'Agudos y Cabeza',
    description: 'Libera el registro agudo, mejora el falsete y amplía tu extensión superior.',
    flowLabel: 'Respiración → SOVT → Voz de Cabeza (x3) → Voz Mixta → Extensión',
    stepsShort: ['resonancia-colocacion', 'voz-de-cabeza', 'voz-de-cabeza'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-cabeza',
      'voz-de-cabeza',
      'voz-mixta-pasaje',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-cabeza',
      'voz-de-cabeza',
      'voz-de-cabeza',
      'voz-mixta-pasaje',
      'agilidad-rango',
    ],
  },
  {
    id: 'graves-pecho',
    name: 'Notas Graves y Voz de Pecho',
    shortName: 'Graves y Pecho',
    description: 'Fortalece el cierre cordal, el cuerpo sonoro y la proyección en notas graves.',
    flowLabel: 'Respiración → Resonancia cálida → Voz de Pecho (x3) → Vocales',
    stepsShort: ['respiracion-apoyo', 'voz-de-pecho', 'voz-de-pecho'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-pecho',
      'voz-de-pecho',
      'tecnica-diccion-expresion',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'voz-de-pecho',
      'voz-de-pecho',
      'voz-de-pecho',
      'voz-mixta-pasaje',
      'tecnica-diccion-expresion',
    ],
  },
  {
    id: 'agilidad-riffs',
    name: 'Agilidad, Riffs y Runs',
    shortName: 'Agilidad y Riffs',
    description: 'Gana velocidad, precisión en escalas rápidas, melismas, pentatónicas y runs.',
    flowLabel: 'Resonancia ligera → Agilidad y Escalas → Riffs y Runs (x3)',
    stepsShort: ['agilidad-rango', 'riffs-improvisacion', 'riffs-improvisacion'],
    stepsMedium: [
      'resonancia-colocacion',
      'agilidad-rango',
      'agilidad-rango',
      'riffs-improvisacion',
      'riffs-improvisacion',
    ],
    stepsLong: [
      'resonancia-colocacion',
      'agilidad-rango',
      'agilidad-rango',
      'riffs-improvisacion',
      'riffs-improvisacion',
      'riffs-improvisacion',
      'agilidad-rango',
    ],
  },
  {
    id: 'respiracion-apoyo',
    name: 'Respiración, Apoyo y Resistencia',
    shortName: 'Respiración',
    description: 'Entrena control del aire (Farinelli, sibilantes), apoyo diafragmático y frases largas.',
    flowLabel: 'Respiración y Apoyo (x3–4) → Notas largas → Resonancia',
    stepsShort: ['respiracion-apoyo', 'respiracion-apoyo', 'resonancia-colocacion'],
    stepsMedium: [
      'respiracion-apoyo',
      'respiracion-apoyo',
      'respiracion-apoyo',
      'resonancia-colocacion',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'respiracion-apoyo',
      'respiracion-apoyo',
      'respiracion-apoyo',
      'resonancia-colocacion',
      'tecnica-diccion-expresion',
    ],
  },
  {
    id: 'oido-afinacion',
    name: 'Afinación, Oído Musical y Ritmo',
    shortName: 'Oído y Afinación',
    description: 'Mejora la precisión de afinación, intervalos, acordes, armonías y lectura cantada.',
    flowLabel: 'Resonancia → Oído, Afinación y Solfeo (x3–4) → Vocales',
    stepsShort: ['oido-solfeo', 'oido-solfeo', 'oido-solfeo'],
    stepsMedium: [
      'resonancia-colocacion',
      'oido-solfeo',
      'oido-solfeo',
      'oido-solfeo',
      'tecnica-diccion-expresion',
    ],
    stepsLong: [
      'resonancia-colocacion',
      'oido-solfeo',
      'oido-solfeo',
      'oido-solfeo',
      'oido-solfeo',
      'tecnica-diccion-expresion',
    ],
    allowTheoryEar: true,
  },
  {
    id: 'diccion-vibrato',
    name: 'Vocales, Dicción y Vibrato',
    shortName: 'Vocales y Vibrato',
    description: 'Unifica vocales, trabaja ataques equilibrados (onset), trabalenguas y vibrato.',
    flowLabel: 'Respiración → Resonancia → Vocales, Dicción y Vibrato (x3–4)',
    stepsShort: ['resonancia-colocacion', 'tecnica-diccion-expresion', 'tecnica-diccion-expresion'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'tecnica-diccion-expresion',
      'tecnica-diccion-expresion',
      'tecnica-diccion-expresion',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'tecnica-diccion-expresion',
      'tecnica-diccion-expresion',
      'tecnica-diccion-expresion',
      'tecnica-diccion-expresion',
      'agilidad-rango',
    ],
  },
  {
    id: 'enfriamiento',
    name: 'Enfriamiento y Recuperación Vocal',
    shortName: 'Enfriamiento',
    description: 'Relaja la musculatura laríngea tras cantar mucho: cool downs, SOVT y recuperación.',
    flowLabel: 'Respiración calmante → Enfriamiento / SOVT / Relajación',
    stepsShort: ['respiracion-apoyo', 'resonancia-colocacion', 'rutinas-calentamiento'],
    stepsMedium: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'resonancia-colocacion',
      'rutinas-calentamiento',
    ],
    stepsLong: [
      'respiracion-apoyo',
      'resonancia-colocacion',
      'resonancia-colocacion',
      'resonancia-colocacion',
      'rutinas-calentamiento',
    ],
    allowCoolDownRoutines: true,
    preferKeywords: /(cool ?down|enfriamiento|recovery|recuperaci[oó]n|gentle|suave|tension|tensi[oó]n|lip trill|lip bubble|lip roll|humming|tarareo|straw|voice reset|calma|4-2-6|box breathing)/i,
  },
];

export const ROUTINE_PRESET_MAP: Record<RoutineFocusId, RoutinePreset> = Object.fromEntries(
  ROUTINE_PRESETS.map((p) => [p.id, p])
) as Record<RoutineFocusId, RoutinePreset>;

/**
 * Genera una rutina vocal personalizada según objetivo de entrenamiento, tipo de voz y duración.
 */
export function generateTargetedRoutine(
  videos: VocalVideo[],
  focus: RoutineFocusId,
  voicePreference: VoiceType | 'any',
  targetMinutes: 5 | 10 | 15 | 20
): VocalVideo[] {
  const preset = ROUTINE_PRESET_MAP[focus] ?? ROUTINE_PRESETS[0];

  const eligible = videos.filter((v) => {
    const formatOk =
      v.format === 'exercise' ||
      (preset.allowTheoryEar && v.format === 'theory_ear') ||
      (preset.allowCoolDownRoutines &&
        v.format === 'routine' &&
        /(cool ?down|enfriamiento|recovery|gentle)/i.test(v.title));
    if (!formatOk) return false;
    if (voicePreference === 'any' || voicePreference === 'all') return true;
    return v.voiceType === voicePreference || v.voiceType === 'all';
  });

  const progression =
    targetMinutes === 5
      ? preset.stepsShort
      : targetMinutes === 10
        ? preset.stepsMedium
        : preset.stepsLong;

  const targetSec = targetMinutes * 60;
  // Allow longer individual drills when targeting 15-20 min or theory/cooldown
  const maxItemSec = targetMinutes <= 5 ? 240 : targetMinutes === 10 ? 390 : 720;

  const chosen: VocalVideo[] = [];
  const usedIds = new Set<string>();
  let accSec = 0;

  const pickForCategory = (catId: CategoryId): VocalVideo | null => {
    let candidates = eligible.filter(
      (v) =>
        (v.categoryId === catId || v.secondaryCategories.includes(catId)) &&
        !usedIds.has(v.id) &&
        v.durationSeconds >= 35 &&
        v.durationSeconds <= maxItemSec
    );

    // Fallback: relax duration ceiling if few items match
    if (candidates.length === 0) {
      candidates = eligible.filter(
        (v) =>
          (v.categoryId === catId || v.secondaryCategories.includes(catId)) &&
          !usedIds.has(v.id) &&
          v.durationSeconds > 0
      );
    }
    if (candidates.length === 0) return null;

    // Prioritize primary category match
    const primaryMatches = candidates.filter((c) => c.categoryId === catId);
    let pool = primaryMatches.length > 0 ? primaryMatches : candidates;

    // Prioritize focus keywords when defined (e.g., SOVT / cool-down / recovery)
    if (preset.preferKeywords) {
      const kwMatches = pool.filter((c) =>
        preset.preferKeywords!.test(`${c.title} ${c.tags.join(' ')}`)
      );
      if (kwMatches.length > 0) pool = kwMatches;
    }

    // Prioritize exact voice match over general 'all'
    if (voicePreference !== 'any' && voicePreference !== 'all') {
      const voiceMatched = pool.filter((c) => c.voiceType === voicePreference);
      if (voiceMatched.length > 0) pool = voiceMatched;
    }

    // Pick with slight randomization among top candidates so regenerating gives fresh combos
    const top = pool
      .slice()
      .sort((a, b) => b.views - a.views)
      .slice(0, Math.min(10, pool.length));
    return top[Math.floor(Math.random() * top.length)];
  };

  for (const catId of progression) {
    if (accSec >= targetSec * 0.95 && chosen.length >= 3) break;
    const picked = pickForCategory(catId);
    if (picked) {
      chosen.push(picked);
      usedIds.add(picked.id);
      accSec += picked.durationSeconds;
    }
  }

  // If still noticeably shorter than target, top up with extra drills from the focus steps
  let safety = 0;
  while (accSec < targetSec * 0.8 && safety < 4) {
    const catId = progression[Math.min(progression.length - 1, chosen.length % progression.length)];
    const picked = pickForCategory(catId);
    if (!picked) break;
    chosen.push(picked);
    usedIds.add(picked.id);
    accSec += picked.durationSeconds;
    safety++;
  }

  return chosen;
}
