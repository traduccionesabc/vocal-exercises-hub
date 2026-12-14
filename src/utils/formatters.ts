import type {
  CategoryId,
  DurationBucket,
  RoutineDurationMinutes,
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

export const ROUTINE_DURATION_OPTIONS: { value: RoutineDurationMinutes; label: string }[] = [
  { value: 5, label: '~5 min' },
  { value: 10, label: '~10 min' },
  { value: 15, label: '~15 min' },
  { value: 20, label: '~20 min' },
  { value: 30, label: '~30 min' },
  { value: 45, label: '~45 min' },
  { value: 60, label: '~1 hora (60 min)' },
  { value: 90, label: '~1 h 30 min (90 min)' },
  { value: 120, label: '~2 horas (120 min)' },
];

/**
 * Genera una rutina vocal personalizada según objetivo de entrenamiento, tipo de voz y duración (5 min a 2 h).
 * En sesiones largas (>= 30 min) incluye también vídeos extensos y rutinas guiadas largas.
 */
export function generateTargetedRoutine(
  videos: VocalVideo[],
  focus: RoutineFocusId,
  voicePreference: VoiceType | 'any',
  targetMinutes: RoutineDurationMinutes
): VocalVideo[] {
  const preset = ROUTINE_PRESET_MAP[focus] ?? ROUTINE_PRESETS[0];
  const isExtendedSession = targetMinutes >= 30;

  const eligible = videos.filter((v) => {
    const formatOk =
      v.format === 'exercise' ||
      (preset.allowTheoryEar && v.format === 'theory_ear') ||
      (isExtendedSession && v.format === 'routine') ||
      (isExtendedSession && focus === 'equilibrada' && v.format === 'theory_ear') ||
      (preset.allowCoolDownRoutines &&
        v.format === 'routine' &&
        /(cool ?down|enfriamiento|recovery|gentle)/i.test(v.title));
    if (!formatOk) return false;
    if (voicePreference === 'any' || voicePreference === 'all') return true;
    return v.voiceType === voicePreference || v.voiceType === 'all';
  });

  const baseProgression =
    targetMinutes <= 5
      ? preset.stepsShort
      : targetMinutes <= 10
        ? preset.stepsMedium
        : preset.stepsLong;

  // For long sessions (30–120 min), prepend/interleave full warmups where appropriate
  const progression: CategoryId[] =
    isExtendedSession && (focus === 'equilibrada' || focus === 'pre-actuacion')
      ? ['rutinas-calentamiento', ...baseProgression, 'rutinas-calentamiento']
      : baseProgression;

  const targetSec = targetMinutes * 60;
  const maxItemSec =
    targetMinutes <= 5
      ? 240
      : targetMinutes <= 10
        ? 420
        : targetMinutes <= 15
          ? 720
          : targetMinutes <= 20
            ? 960
            : targetMinutes <= 30
              ? 1320
              : targetMinutes <= 45
                ? 1800
                : targetMinutes <= 60
                  ? 2700
                  : 4200; // 90-120 min: allows up to 60+ min full vocalization routines

  const chosen: VocalVideo[] = [];
  const usedIds = new Set<string>();
  let accSec = 0;

  const pickForCategory = (catId: CategoryId, preferLong = false): VocalVideo | null => {
    const remainingSec = Math.max(180, targetSec * 1.12 - accSec);
    const effectiveMaxSec = Math.min(maxItemSec, remainingSec);

    let candidates = eligible.filter(
      (v) =>
        (v.categoryId === catId || v.secondaryCategories.includes(catId)) &&
        !usedIds.has(v.id) &&
        v.durationSeconds >= 35 &&
        v.durationSeconds <= effectiveMaxSec
    );

    if (candidates.length === 0) {
      candidates = eligible.filter(
        (v) =>
          (v.categoryId === catId || v.secondaryCategories.includes(catId)) &&
          !usedIds.has(v.id) &&
          v.durationSeconds >= 35 &&
          v.durationSeconds <= maxItemSec
      );
    }
    if (candidates.length === 0) {
      candidates = eligible.filter(
        (v) =>
          (v.categoryId === catId || v.secondaryCategories.includes(catId)) &&
          !usedIds.has(v.id) &&
          v.durationSeconds > 0
      );
    }
    if (candidates.length === 0) return null;

    const primaryMatches = candidates.filter((c) => c.categoryId === catId);
    let pool = primaryMatches.length > 0 ? primaryMatches : candidates;

    if (preset.preferKeywords) {
      const kwMatches = pool.filter((c) =>
        preset.preferKeywords!.test(`${c.title} ${c.tags.join(' ')}`)
      );
      if (kwMatches.length > 0) pool = kwMatches;
    }

    if (voicePreference !== 'any' && voicePreference !== 'all') {
      const voiceMatched = pool.filter((c) => c.voiceType === voicePreference);
      if (voiceMatched.length > 0) pool = voiceMatched;
    }

    // In extended sessions, prefer longer videos (>= 6 min) when requested so sessions include long-form practice
    if (preferLong) {
      const longPool = pool.filter((c) => c.durationSeconds >= 360);
      if (longPool.length > 0) pool = longPool;
    }

    const sorted = pool.slice().sort((a, b) => {
      if (preferLong) return b.durationSeconds - a.durationSeconds || b.views - a.views;
      return b.views - a.views;
    });
    const top = sorted.slice(0, Math.min(10, sorted.length));
    return top[Math.floor(Math.random() * top.length)];
  };

  // Pass 1: follow the pedagogical progression
  for (let i = 0; i < progression.length; i++) {
    if (accSec >= targetSec * 0.95 && chosen.length >= 3) break;
    const catId = progression[i];
    const preferLong = isExtendedSession && (i === 0 || i % 2 === 1);
    const picked = pickForCategory(catId, preferLong);
    if (picked) {
      chosen.push(picked);
      usedIds.add(picked.id);
      accSec += picked.durationSeconds;
    }
  }

  // Pass 2: fill remaining duration cleanly for long sessions (up to 2 hours)
  let safety = 0;
  const maxExtraSteps = isExtendedSession ? 20 : 5;
  while (accSec < targetSec * 0.88 && safety < maxExtraSteps) {
    const catId = progression[safety % progression.length];
    const preferLong = isExtendedSession && targetSec - accSec >= 600;
    let picked = pickForCategory(catId, preferLong);

    // If focus categories are exhausted in a very long 90–120m session, complement with full warmups/agility
    if (!picked && isExtendedSession) {
      const fallbackCats: CategoryId[] = [
        'rutinas-calentamiento',
        'voz-mixta-pasaje',
        'agilidad-rango',
        'resonancia-colocacion',
        'tecnica-diccion-expresion',
      ];
      for (const fc of fallbackCats) {
        picked = pickForCategory(fc, preferLong);
        if (picked) break;
      }
    }
    if (!picked) break;
    chosen.push(picked);
    usedIds.add(picked.id);
    accSec += picked.durationSeconds;
    safety++;
  }

  return chosen;
}
