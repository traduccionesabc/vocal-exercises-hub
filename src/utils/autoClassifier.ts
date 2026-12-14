import type { CategoryId, ContentFormat, SkillLevel, VoiceType } from '../types/vocal';

export interface AutoClassificationResult {
  categoryId: CategoryId;
  secondaryCategories: CategoryId[];
  format: ContentFormat;
  voiceType: VoiceType;
  level: SkillLevel;
  tags: string[];
  vocalRange?: string;
}

/**
 * Extrae el ID de 11 caracteres de cualquier URL de YouTube (watch, youtu.be, shorts, embed) o un ID directo.
 */
export function extractYouTubeVideoId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) return trimmed;

  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/shorts\/([a-zA-Z0-9_-]{11})/,
    /youtube\.com\/embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const rx of patterns) {
    const m = trimmed.match(rx);
    if (m) return m[1];
  }
  return null;
}

export function parseDurationToSeconds(duration: string): number {
  const parts = duration.trim().split(':').map(Number);
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return 0;
}

/**
 * Clasificador pedagógico bilingüe (ES/EN) reutilizable para cualquier canal de canto.
 * Detecta categoría universal, categorías secundarias, tipo de voz, nivel, formato y etiquetas técnicas.
 */
export function autoClassifyVocalVideo(
  title: string,
  durationSeconds = 0
): AutoClassificationResult {
  const raw = title.trim();
  const t = raw.toLowerCase();

  const isMale = /(^|[^a-záéíóúñ])(male|masculin[oa]s?|hombres?|men|tenor|bar[ií]tono|baritone|bajo|bass)([^a-záéíóúñ]|$)/i.test(t);
  const isFemale = /(^|[^a-záéíóúñ])(female|femenin[oa]s?|mujeres?|mezzo|mezzosoprano|soprano|contralto|alto)([^a-záéíóúñ]|$)/i.test(t);
  const isKids = /(^|[^a-záéíóúñ])(niñ[oa]s?|kids|children|infantil)([^a-záéíóúñ]|$)/i.test(t);

  let voiceType: VoiceType = 'all';
  if (isKids && !isMale && !isFemale) voiceType = 'kids';
  else if (isMale && !isFemale) voiceType = 'male';
  else if (isFemale && !isMale) voiceType = 'female';

  let level: SkillLevel = 'all';
  if (/(avanzad[oa]s?|advanced|grade 8|grado 8|whistle|silbato|pro\b)/i.test(t)) level = 'advanced';
  else if (/(intermedi[oa]s?|intermediate)/i.test(t)) level = 'intermediate';
  else if (/(principiantes?|beginners?|niñ[oa]s?|kids|preliminar|grade 1|primer grado|b[aá]sic[oa]|f[aá]cil|easy)/i.test(t)) level = 'beginner';

  const isRepertoire = /(lyrics|letra|karaoke|cover\)|covered by|open mic|sing along|backing track)/i.test(t);
  const isTip = /(tips?|consejos?|errores?|mistakes?|micr[oó]fono|microphone|salud vocal|vocal health|quiz|por qu[eé]|why\b|how to choose|gu[ií]a|herramienta|tool)/i.test(t);
  const isFarinelli = /farinelli/i.test(t);
  const isRoutine =
    !isRepertoire &&
    !isTip &&
    !isFarinelli &&
    (/(\d+\s*min|\d+\s*minut|rutina|routine|workout|calentamiento completo|full warm ?up|daily warm ?up|calentamiento diario|compilation)/i.test(t) ||
      durationSeconds >= 300);

  const mBreathing = /(breath|respiraci[oó]n|farinelli|hiss|silbido|sibilante|diaphragm|diafragma|apoyo|support|inhala|box breathing|notas largas|sustained)/i.test(t);
  const mResonance = /(resonan|humming|tarareo|sovt|pajita|straw|forward placement|colocaci[oó]n|m[aá]scara|mask|paladar blando|soft palate|lengua|tongue|lip trill|lip bubble|trinos? labiales?|trinos? de labios|vibraci[oó]n labial|ng ah|ng to ah)/i.test(t);
  const mChest = /(chest voice|voz de pecho|pecho puro|pure chest|notas bajas|notas graves|low notes)/i.test(t) && !/(head to chest|chest to head|cabeza a pecho|pecho a cabeza|chesty mix)/i.test(t);
  const mHead = /(head voice|voz de cabeza|falsetto|falsete|whistle|silbato|meow|cry quality|notas agudas|high notes)/i.test(t) && !/(head to chest|chest to head|cabeza a pecho|pecho a cabeza|mix)/i.test(t);
  const mMix = /(mixed voice|voz mixta|mix\b|belting|belt\b|twang|pasaje|passaggio|fusi[oó]n de registros|mezcla de registros|bridging|head to chest|chest to head|quiebres|voice cracks|gallo)/i.test(t);
  const mRiffs = /(riffs?|runs\b|melisma|pentat[oó]nic|blues|chromatic|crom[aá]tic|scat|jazz|improvisaci[oó]n|adornos)/i.test(t);
  const mAgility = /(agility|agilidad|rango|range|extensi[oó]n|octave|octava|arpegg|arpegio|scale|escala|flexibilidad|flexibility|ameb|sirena|siren|slide|deslizamiento)/i.test(t);
  const mTechnique = /(vowel|vocales|tongue twister|trabalenguas|diction|dicci[oó]n|articula|consonant|onset|inicio vocal|vibrato|messa di voce|din[aá]mica|legato|staccato|vocalise|vocaliza)/i.test(t);
  const mEar = /(ear training|entrenamiento auditivo|entrenar el o[ií]do|aural|solfege|solfeo|interval|intervalo|afinaci[oó]n|pitch|triad|tr[ií]ada|teor[ií]a|theory|acordes)/i.test(t);

  const cats = new Set<CategoryId>();
  if (mBreathing) cats.add('respiracion-apoyo');
  if (mResonance) cats.add('resonancia-colocacion');
  if (mChest) cats.add('voz-de-pecho');
  if (mHead) cats.add('voz-de-cabeza');
  if (mMix) cats.add('voz-mixta-pasaje');
  if (mRiffs) cats.add('riffs-improvisacion');
  if (mAgility) cats.add('agilidad-rango');
  if (mTechnique) cats.add('tecnica-diccion-expresion');
  if (mEar) cats.add('oido-solfeo');

  let categoryId: CategoryId = 'tecnica-diccion-expresion';
  let format: ContentFormat = 'exercise';

  if (isRepertoire) {
    categoryId = 'consejos-recursos';
    format = 'repertoire';
  } else if (isTip) {
    categoryId = 'consejos-recursos';
    format = 'tip_tool';
  } else if (isRoutine) {
    categoryId = 'rutinas-calentamiento';
    format = 'routine';
  } else if (mEar && !mRiffs && !mMix && !mResonance) {
    categoryId = 'oido-solfeo';
    format = 'theory_ear';
  } else if (mBreathing && !mAgility && !mMix) {
    categoryId = 'respiracion-apoyo';
  } else if (mRiffs) {
    categoryId = 'riffs-improvisacion';
  } else if (mMix) {
    categoryId = 'voz-mixta-pasaje';
  } else if (mChest) {
    categoryId = 'voz-de-pecho';
  } else if (mHead) {
    categoryId = 'voz-de-cabeza';
  } else if (mResonance) {
    categoryId = 'resonancia-colocacion';
  } else if (mAgility) {
    categoryId = 'agilidad-rango';
  } else if (mTechnique) {
    categoryId = 'tecnica-diccion-expresion';
  } else if (mEar) {
    categoryId = 'oido-solfeo';
    format = 'theory_ear';
  }

  cats.delete(categoryId);

  const tags: string[] = [];
  const tagMatchers: [string, RegExp][] = [
    ['Lip Trills / SOVT', /(lip trill|lip bubble|trinos? labiales?|trinos? de labios|vibraci[oó]n labial|sovt|pajita|straw)/i],
    ['Farinelli', /farinelli/i],
    ['Hissing / Sibilante', /(hiss|silbido|sibilante)/i],
    ['Humming / Tarareo', /(humming|tarareo)/i],
    ['Arpegio', /(arpegg|arpegio)/i],
    ['Escala', /(scale|escala)/i],
    ['Sirenas / Deslizamientos', /(slide|deslizamiento|glide|siren|sirena)/i],
    ['Pentatónica', /pentat[oó]nic/i],
    ['Blues / Jazz', /(blues|jazz|scat)/i],
    ['Twang / Belt', /(twang|belt|nya)/i],
    ['Fusión de registros', /(fusi[oó]n|pasaje|passaggio|bridging|quiebre|cracks|head to chest|chest to head)/i],
    ['Vibrato', /vibrato/i],
    ['Staccato', /staccato/i],
    ['Legato', /legato/i],
    ['Vocales', /(vowel|vocales)/i],
    ['Dicción', /(tongue twister|trabalenguas|dicci[oó]n|diction|articula)/i],
    ['Solfeo / Intervalos', /(solfege|solfeo|interval|aural)/i],
  ];
  for (const [label, rx] of tagMatchers) {
    if (rx.test(t)) tags.push(label);
  }

  const rangeMatch = raw.match(/\b([A-G][#b]?\d)\s*(?:-|–|to|a)\s*([A-G][#b]?\d)\b/i);
  const vocalRange = rangeMatch
    ? `${rangeMatch[1].toUpperCase()}–${rangeMatch[2].toUpperCase()}`
    : undefined;

  return {
    categoryId,
    secondaryCategories: [...cats].slice(0, 2),
    format,
    voiceType,
    level,
    tags: tags.slice(0, 5),
    vocalRange,
  };
}
