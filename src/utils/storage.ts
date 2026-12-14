import type { Channel, CuratedPlaylist, PracticeLogEntry, VocalVideo } from '../types/vocal';

const KEYS = {
  favorites: 'vocalhub_favorites_v1',
  routine: 'vocalhub_routine_v1',
  history: 'vocalhub_practice_log_v1',
  hiddenVideos: 'vocalhub_hidden_videos_v1',
  customChannels: 'vocalhub_custom_channels_v1',
  customVideos: 'vocalhub_custom_videos_v1',
  customPlaylists: 'vocalhub_custom_playlists_v1',
  theme: 'vocalhub_theme_v2',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export const storage = {
  getFavorites: () => readJson<string[]>(KEYS.favorites, []),
  setFavorites: (ids: string[]) => writeJson(KEYS.favorites, ids),

  getRoutine: () => readJson<string[]>(KEYS.routine, []),
  setRoutine: (ids: string[]) => writeJson(KEYS.routine, ids),

  getHistory: () => readJson<PracticeLogEntry[]>(KEYS.history, []),
  setHistory: (entries: PracticeLogEntry[]) => writeJson(KEYS.history, entries),

  getHiddenVideos: () => readJson<string[]>(KEYS.hiddenVideos, []),
  setHiddenVideos: (ids: string[]) => writeJson(KEYS.hiddenVideos, ids),

  getCustomChannels: () => readJson<Channel[]>(KEYS.customChannels, []),
  setCustomChannels: (channels: Channel[]) => writeJson(KEYS.customChannels, channels),

  getCustomVideos: () => readJson<VocalVideo[]>(KEYS.customVideos, []),
  setCustomVideos: (videos: VocalVideo[]) => writeJson(KEYS.customVideos, videos),

  getCustomPlaylists: () => readJson<CuratedPlaylist[]>(KEYS.customPlaylists, []),
  setCustomPlaylists: (playlists: CuratedPlaylist[]) => writeJson(KEYS.customPlaylists, playlists),

  getTheme: (): 'light' | 'dark' => {
    const saved = localStorage.getItem(KEYS.theme);
    if (saved === 'dark' || saved === 'light') return saved;
    return 'dark';
  },
  setTheme: (theme: 'light' | 'dark') => {
    try {
      localStorage.setItem(KEYS.theme, theme);
    } catch {
      // ignore
    }
  },
};
