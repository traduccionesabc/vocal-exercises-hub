import type { CategoryDefinition, CategoryId, ContentFormat, SkillLevel, VoiceType } from '../types/vocal';

/**
 * Categorías universales diseñadas para organizar ejercicios de CUALQUIER canal de canto
 * (Dots Singing, Jacobs Vocal Academy, Jeff Rolka, New York Vocal Coaching, canales en español, etc.)
 * siguiendo una progresión pedagógica natural de entrenamiento vocal.
 */
export const UNIVERSAL_CATEGORIES: CategoryDefinition[] = [
  {
    id: 'rutinas-calentamiento',
    order: 1,
    name: 'Rutinas y Calentamientos',
    shortName: 'Rutinas',
    englishName: 'Full Warm-Ups & Routines',
    description:
      'Sesiones guiadas completas (3 a 20 min) listas para calentar antes de ensayar, grabar o cantar en directo.',
    pedagogicalGoal: 'Activar la voz de forma equilibrada y progresiva en una sola sesión.',
    accent: '#c25e2a',
    badgeBg: 'rgba(194, 94, 42, 0.13)',
    iconName: 'Flame',
    group: 'core',
    exampleTechniques: ['Calentamiento 5 min', 'Rutina diaria', 'Pre-actuación', 'Entrenamiento completo'],
  },
  {
    id: 'respiracion-apoyo',
    order: 2,
    name: 'Respiración y Apoyo',
    shortName: 'Respiración',
    englishName: 'Breathing & Breath Support',
    description:
      'Control del flujo de aire, activación diafragmática, dosificación (Farinelli, sibilantes) y notas sostenidas.',
    pedagogicalGoal: 'Estabilizar el soporte aéreo y eliminar tensión antes de fonar.',
    accent: '#0f766e',
    badgeBg: 'rgba(15, 118, 110, 0.13)',
    iconName: 'Wind',
    group: 'core',
    exampleTechniques: ['Farinelli', 'Hissing / Sibilante', 'Box Breathing', 'Notas largas'],
  },
  {
    id: 'resonancia-colocacion',
    order: 3,
    name: 'Resonancia y SOVT',
    shortName: 'Resonancia',
    englishName: 'Resonance, Placement & SOVT',
    description:
      'Trinos labiales, humming/tarareo, colocación frontal, elevación del paladar blando y posición de la lengua.',
    pedagogicalGoal: 'Conseguir un timbre resonante, libre y eficiente con mínima fatiga.',
    accent: '#2563eb',
    badgeBg: 'rgba(37, 99, 235, 0.13)',
    iconName: 'Waves',
    group: 'core',
    exampleTechniques: ['Lip Trills', 'Humming', 'Ng-Ah', 'Paladar blando', 'Resonancia nasal/frontal'],
  },
  {
    id: 'voz-de-pecho',
    order: 4,
    name: 'Voz de Pecho y Graves',
    shortName: 'Voz de Pecho',
    englishName: 'Chest Voice & Low Register',
    description:
      'Fortalecimiento del registro grave, cierre cordal firme y cuerpo sonoro sin empujar ni forzar la laringe.',
    pedagogicalGoal: 'Construir una base vocal sólida, cálida y con proyección en notas graves.',
    accent: '#9a3412',
    badgeBg: 'rgba(154, 52, 18, 0.13)',
    iconName: 'Volume2',
    group: 'core',
    exampleTechniques: ['Pecho puro', 'Notas graves', 'Yah-Yah', 'Dark Ah'],
  },
  {
    id: 'voz-de-cabeza',
    order: 5,
    name: 'Voz de Cabeza y Falsete',
    shortName: 'Voz de Cabeza',
    englishName: 'Head Voice, Falsetto & Whistle',
    description:
      'Acceso ligero a notas agudas, sirenas en "Oo", calidad "cry/meow", falsete controlado y registro de silbato.',
    pedagogicalGoal: 'Desarrollar agudos libres, ligeros y afinados sin tensión.',
    accent: '#7c3aed',
    badgeBg: 'rgba(124, 58, 237, 0.13)',
    iconName: 'Feather',
    group: 'core',
    exampleTechniques: ['Sirenas Oo', 'Meow / Cry', 'Falsete', 'Descendentes agudas', 'Silbato'],
  },
  {
    id: 'voz-mixta-pasaje',
    order: 6,
    name: 'Voz Mixta y Pasaje',
    shortName: 'Voz Mixta',
    englishName: 'Mixed Voice, Passaggio & Bridging',
    description:
      'Fusión de registros pecho-cabeza, eliminación de quiebres (breaks), twang saludable y belting equilibrado.',
    pedagogicalGoal: 'Conectar todo el rango vocal con una transición fluida y potente.',
    accent: '#be185d',
    badgeBg: 'rgba(190, 24, 93, 0.13)',
    iconName: 'GitMerge',
    group: 'core',
    exampleTechniques: ['Voz mixta', 'Twang (Nya)', 'Deslizamientos de octava', 'Chesty Mix'],
  },
  {
    id: 'agilidad-rango',
    order: 7,
    name: 'Agilidad, Rango y Escalas',
    shortName: 'Agilidad y Rango',
    englishName: 'Agility, Range Extension & Scales',
    description:
      'Escalas rápidas, arpegios de 1.5 octavas, patrones melódicos, flexibilidad vocal y ejercicios de grado técnico.',
    pedagogicalGoal: 'Aumentar la velocidad de articulación melódica y expandir la tesitura.',
    accent: '#b45309',
    badgeBg: 'rgba(180, 83, 9, 0.13)',
    iconName: 'TrendingUp',
    group: 'core',
    exampleTechniques: ['Arpegios 1.5 octavas', 'Escalas 5/8/9 notas', 'AMEB', 'Flexibilidad'],
  },
  {
    id: 'riffs-improvisacion',
    order: 8,
    name: 'Riffs, Runs e Improvisación',
    shortName: 'Riffs y Runs',
    englishName: 'Riffs, Runs, Melisma & Jazz/Blues',
    description:
      'Escalas pentatónicas mayores y menores, blues, cromáticas, jazz scat y frases estilísticas de pop/R&B.',
    pedagogicalGoal: 'Dominar adornos vocales precisos, groove y fraseo contemporáneo.',
    accent: '#4f46e5',
    badgeBg: 'rgba(79, 70, 229, 0.13)',
    iconName: 'Sparkles',
    group: 'core',
    exampleTechniques: ['Pentatónica', 'Blues / Scat', 'Cromática', 'Melismas pop'],
  },
  {
    id: 'tecnica-diccion-expresion',
    order: 9,
    name: 'Vocales, Dicción y Expresión',
    shortName: 'Vocales y Dicción',
    englishName: 'Vowels, Onset, Diction & Vibrato',
    description:
      'Unificación de vocales, inicio vocal (onset), staccato/legato, vibrato, dinámicas (messa di voce), trabalenguas y vocalises.',
    pedagogicalGoal: 'Pulir el color vocal, la claridad del texto y la musicalidad expresiva.',
    accent: '#0369a1',
    badgeBg: 'rgba(3, 105, 161, 0.13)',
    iconName: 'Mic2',
    group: 'core',
    exampleTechniques: ['Alineación vocales', 'Balanced Onset', 'Vibrato', 'Trabalenguas', 'Vocalises'],
  },
  {
    id: 'oido-solfeo',
    order: 10,
    name: 'Oído Musical y Solfeo',
    shortName: 'Oído y Solfeo',
    englishName: 'Ear Training, Solfege & Theory',
    description:
      'Intervalos, tríadas, solfeo con signos Curwen, afinación (pitch accuracy), pruebas auditivas y teoría básica.',
    pedagogicalGoal: 'Mejorar la afinación interna, la lectura y el reconocimiento armónico.',
    accent: '#15803d',
    badgeBg: 'rgba(21, 128, 61, 0.13)',
    iconName: 'Ear',
    group: 'core',
    exampleTechniques: ['Intervalos', 'Solfeo / Curwen', 'Pruebas auditivas', 'Tríadas'],
  },
  {
    id: 'consejos-recursos',
    order: 11,
    name: 'Consejos, Herramientas y Repertorio',
    shortName: 'Consejos y Más',
    englishName: 'Tips, Tools & Repertoire',
    description:
      'Guías prácticas, salud vocal, técnica de micrófono, quizzes, herramientas de práctica y canciones/letras.',
    pedagogicalGoal: 'Complementar la práctica con buenos hábitos, teoría aplicada y repertorio.',
    accent: '#57534e',
    badgeBg: 'rgba(87, 83, 78, 0.13)',
    iconName: 'BookOpen',
    group: 'complementary',
    exampleTechniques: ['Salud vocal', 'Micrófono', 'Quizzes', 'Herramientas', 'Repertorio'],
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryDefinition> = Object.fromEntries(
  UNIVERSAL_CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryDefinition>;

export const VOICE_TYPE_LABELS: Record<VoiceType, string> = {
  all: 'Todas las voces',
  female: 'Voz femenina',
  male: 'Voz masculina',
  kids: 'Niños / Principiantes',
};

export const LEVEL_LABELS: Record<SkillLevel, string> = {
  all: 'Todos los niveles',
  beginner: 'Principiante',
  intermediate: 'Intermedio',
  advanced: 'Avanzado',
};

export const FORMAT_LABELS: Record<ContentFormat, string> = {
  exercise: 'Ejercicio individual',
  routine: 'Rutina completa',
  theory_ear: 'Oído y Teoría',
  tip_tool: 'Consejo / Recurso',
  repertoire: 'Repertorio / Demo',
};
