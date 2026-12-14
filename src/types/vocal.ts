export type CategoryId =
  | 'rutinas-calentamiento'
  | 'respiracion-apoyo'
  | 'resonancia-colocacion'
  | 'voz-de-pecho'
  | 'voz-de-cabeza'
  | 'voz-mixta-pasaje'
  | 'agilidad-rango'
  | 'riffs-improvisacion'
  | 'tecnica-diccion-expresion'
  | 'oido-solfeo'
  | 'consejos-recursos';

export type VoiceType = 'all' | 'female' | 'male' | 'kids';

export type SkillLevel = 'all' | 'beginner' | 'intermediate' | 'advanced';

export type ContentFormat =
  | 'exercise'
  | 'routine'
  | 'theory_ear'
  | 'tip_tool'
  | 'repertoire';

export type DurationBucket = 'all' | 'express' | 'short' | 'medium' | 'long';

export type SortOption =
  | 'pedagogical'
  | 'popular'
  | 'recent'
  | 'duration-asc'
  | 'duration-desc';

export type ViewMode = 'catalog' | 'favorites' | 'playlists' | 'history' | 'hidden';

export type RoutineDurationMinutes = 5 | 10 | 15 | 20 | 30 | 45 | 60 | 90 | 120;

export type RoutineFocusId =
  | 'equilibrada'
  | 'pre-actuacion'
  | 'voz-mixta'
  | 'agudos-cabeza'
  | 'graves-pecho'
  | 'agilidad-riffs'
  | 'respiracion-apoyo'
  | 'oido-afinacion'
  | 'diccion-vibrato'
  | 'enfriamiento';

export interface RoutinePreset {
  id: RoutineFocusId;
  name: string;
  shortName: string;
  description: string;
  flowLabel: string;
  stepsShort: CategoryId[];
  stepsMedium: CategoryId[];
  stepsLong: CategoryId[];
  allowTheoryEar?: boolean;
  allowCoolDownRoutines?: boolean;
  preferKeywords?: RegExp;
}

export interface CategoryDefinition {
  id: CategoryId;
  order: number;
  name: string;
  shortName: string;
  englishName: string;
  description: string;
  pedagogicalGoal: string;
  accent: string;
  badgeBg: string;
  iconName:
    | 'Flame'
    | 'Wind'
    | 'Waves'
    | 'Volume2'
    | 'Feather'
    | 'GitMerge'
    | 'TrendingUp'
    | 'Sparkles'
    | 'Mic2'
    | 'Ear'
    | 'BookOpen';
  group: 'core' | 'complementary';
  exampleTechniques: string[];
}

export interface Channel {
  id: string;
  name: string;
  handle: string;
  url: string;
  description: string;
  language: string;
  country?: string;
  subscribers?: string;
  accentColor: string;
  addedAt: string;
  isBuiltIn?: boolean;
}

export interface VocalVideo {
  id: string;
  videoId: string;
  channelId: string;
  orderIndex: number;
  title: string;
  originalTitle?: string;
  duration: string;
  durationSeconds: number;
  views: number;
  viewsLabel?: string;
  publishedTime?: string;
  categoryId: CategoryId;
  secondaryCategories: CategoryId[];
  format: ContentFormat;
  voiceType: VoiceType;
  level: SkillLevel;
  tags: string[];
  vocalRange?: string;
  notes?: string;
  isCustom?: boolean;
}

export interface CuratedPlaylist {
  id: string;
  channelId: string;
  title: string;
  url: string;
  videoCount: number;
  categoryId: CategoryId;
}

export interface ChannelBundle {
  channel: Channel;
  videos: VocalVideo[];
  playlists: CuratedPlaylist[];
}

export interface FilterState {
  search: string;
  channelId: string; // 'all' or channel.id
  categoryId: CategoryId | 'all';
  voiceType: VoiceType | 'any';
  format: ContentFormat | 'all';
  level: SkillLevel | 'any';
  durationBucket: DurationBucket;
  tag: string; // '' or tag label
  sort: SortOption;
}

export interface PracticeLogEntry {
  videoId: string;
  practicedAt: string; // ISO date
}

export interface UserCatalogExport {
  version: 1;
  exportedAt: string;
  customChannels: Channel[];
  customVideos: VocalVideo[];
  customPlaylists: CuratedPlaylist[];
  favorites: string[];
  routineIds: string[];
  hiddenVideoIds?: string[];
}
