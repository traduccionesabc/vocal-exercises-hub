import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, SearchX, X } from 'lucide-react';
import { CATEGORY_MAP } from './data/categories';
import { BUILT_IN_CHANNEL_BUNDLES } from './data/channels';
import { ChannelOverview } from './components/ChannelOverview';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { ManageCatalogModal } from './components/ManageCatalogModal';
import { PlayerModal } from './components/PlayerModal';
import { PlaylistsView } from './components/PlaylistsView';
import { RoutineDrawer } from './components/RoutineDrawer';
import { Sidebar } from './components/Sidebar';
import { VideoCard } from './components/VideoCard';
import type {
  CategoryId,
  Channel,
  CuratedPlaylist,
  FilterState,
  PracticeLogEntry,
  RoutineDurationMinutes,
  RoutineFocusId,
  UserCatalogExport,
  ViewMode,
  VocalVideo,
  VoiceType,
} from './types/vocal';
import { generateTargetedRoutine, matchesDurationBucket } from './utils/formatters';
import { storage } from './utils/storage';

const INITIAL_FILTERS: FilterState = {
  search: '',
  channelId: 'all',
  categoryId: 'all',
  voiceType: 'any',
  format: 'all',
  level: 'any',
  durationBucket: 'all',
  tag: '',
  sort: 'pedagogical',
};

const PAGE_SIZE = 36;

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => storage.getTheme());
  const [activeView, setActiveView] = useState<ViewMode>('catalog');
  const [filters, setFilters] = useState<FilterState>(INITIAL_FILTERS);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  // User-persistent state
  const [customChannels, setCustomChannels] = useState<Channel[]>(() => storage.getCustomChannels());
  const [customVideos, setCustomVideos] = useState<VocalVideo[]>(() => storage.getCustomVideos());
  const [customPlaylists, setCustomPlaylists] = useState<CuratedPlaylist[]>(() =>
    storage.getCustomPlaylists()
  );
  const [favorites, setFavorites] = useState<string[]>(() => storage.getFavorites());
  const [routineIds, setRoutineIds] = useState<string[]>(() => storage.getRoutine());
  const [history, setHistory] = useState<PracticeLogEntry[]>(() => storage.getHistory());
  const [hiddenVideoIds, setHiddenVideoIds] = useState<string[]>(() => storage.getHiddenVideos());
  const [undoState, setUndoState] = useState<{ video: VocalVideo; wasCustom: boolean } | null>(null);
  const undoTimerRef = useRef<number | null>(null);

  // UI overlays
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [routineDrawerOpen, setRoutineDrawerOpen] = useState(false);
  const [manageModalOpen, setManageModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VocalVideo | null>(null);
  const [routinePlayIndex, setRoutinePlayIndex] = useState<number | null>(null);
  const [activeRoutineFocus, setActiveRoutineFocus] = useState<RoutineFocusId | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    storage.setTheme(theme);
  }, [theme]);

  useEffect(() => storage.setFavorites(favorites), [favorites]);
  useEffect(() => storage.setRoutine(routineIds), [routineIds]);
  useEffect(() => storage.setHistory(history), [history]);
  useEffect(() => storage.setHiddenVideos(hiddenVideoIds), [hiddenVideoIds]);
  useEffect(() => storage.setCustomChannels(customChannels), [customChannels]);
  useEffect(() => storage.setCustomVideos(customVideos), [customVideos]);
  useEffect(() => storage.setCustomPlaylists(customPlaylists), [customPlaylists]);

  // Combined multi-channel catalog
  const allChannels = useMemo<Channel[]>(() => {
    const builtIn = BUILT_IN_CHANNEL_BUNDLES.map((b) => b.channel);
    const map = new Map<string, Channel>();
    for (const ch of builtIn) map.set(ch.id, ch);
    for (const ch of customChannels) map.set(ch.id, ch);
    return [...map.values()];
  }, [customChannels]);

  const channelsById = useMemo(
    () => Object.fromEntries(allChannels.map((c) => [c.id, c])),
    [allChannels]
  );

  const hiddenSet = useMemo(() => new Set(hiddenVideoIds), [hiddenVideoIds]);

  const rawAllVideos = useMemo<VocalVideo[]>(() => {
    const builtIn = BUILT_IN_CHANNEL_BUNDLES.flatMap((b) => b.videos);
    return [...customVideos, ...builtIn];
  }, [customVideos]);

  const allVideos = useMemo<VocalVideo[]>(
    () => rawAllVideos.filter((v) => !hiddenSet.has(v.id)),
    [rawAllVideos, hiddenSet]
  );

  const hiddenVideos = useMemo<VocalVideo[]>(
    () => rawAllVideos.filter((v) => hiddenSet.has(v.id)),
    [rawAllVideos, hiddenSet]
  );

  const videosById = useMemo(
    () => Object.fromEntries(allVideos.map((v) => [v.id, v])),
    [allVideos]
  );

  const allPlaylists = useMemo<CuratedPlaylist[]>(() => {
    const builtIn = BUILT_IN_CHANNEL_BUNDLES.flatMap((b) => b.playlists);
    return [...customPlaylists, ...builtIn];
  }, [customPlaylists]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);
  const routineSet = useMemo(() => new Set(routineIds), [routineIds]);
  const practicedSet = useMemo(() => new Set(history.map((h) => h.videoId)), [history]);

  // Videos scoped to active channel
  const channelScopedVideos = useMemo(() => {
    if (filters.channelId === 'all') return allVideos;
    return allVideos.filter((v) => v.channelId === filters.channelId);
  }, [allVideos, filters.channelId]);

  const channelCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const v of allVideos) counts[v.channelId] = (counts[v.channelId] ?? 0) + 1;
    return counts;
  }, [allVideos]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const v of channelScopedVideos) {
      counts[v.categoryId] = (counts[v.categoryId] ?? 0) + 1;
    }
    return counts;
  }, [channelScopedVideos]);

  const scopedPlaylists = useMemo(() => {
    const q = filters.search.trim().toLowerCase();
    return allPlaylists.filter((pl) => {
      if (filters.channelId !== 'all' && pl.channelId !== filters.channelId) return false;
      if (q && !pl.title.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [allPlaylists, filters.channelId, filters.search]);

  // Main filtered video list
  const filteredVideos = useMemo(() => {
    let list =
      activeView === 'hidden'
        ? filters.channelId === 'all'
          ? hiddenVideos
          : hiddenVideos.filter((v) => v.channelId === filters.channelId)
        : channelScopedVideos;

    if (activeView === 'favorites') {
      list = list.filter((v) => favoriteSet.has(v.id));
    } else if (activeView === 'history') {
      const practicedOrder = new Map<string, number>();
      history.forEach((h, idx) => {
        if (!practicedOrder.has(h.videoId)) practicedOrder.set(h.videoId, idx);
      });
      list = list
        .filter((v) => practicedOrder.has(v.id))
        .slice()
        .sort((a, b) => (practicedOrder.get(a.id) ?? 0) - (practicedOrder.get(b.id) ?? 0));
    } else if (activeView === 'catalog' && filters.categoryId !== 'all') {
      list = list.filter(
        (v) =>
          v.categoryId === filters.categoryId ||
          v.secondaryCategories.includes(filters.categoryId as CategoryId)
      );
    }

    if (filters.voiceType !== 'any') {
      list = list.filter((v) => v.voiceType === filters.voiceType);
    }
    if (filters.format !== 'all') {
      list = list.filter((v) => v.format === filters.format);
    }
    if (filters.level !== 'any') {
      list = list.filter((v) => v.level === filters.level);
    }
    if (filters.durationBucket !== 'all') {
      list = list.filter((v) => matchesDurationBucket(v.durationSeconds, filters.durationBucket));
    }
    if (filters.tag) {
      list = list.filter((v) => v.tags.includes(filters.tag));
    }

    const q = filters.search.trim().toLowerCase();
    if (q) {
      list = list.filter((v) => {
        const hay = `${v.title} ${v.originalTitle ?? ''} ${v.tags.join(' ')} ${v.vocalRange ?? ''} ${CATEGORY_MAP[v.categoryId].name} ${channelsById[v.channelId]?.name ?? ''}`.toLowerCase();
        return q.split(/\s+/).every((term) => hay.includes(term));
      });
    }

    if (activeView === 'history') return list;

    const sorted = list.slice();
    sorted.sort((a, b) => {
      switch (filters.sort) {
        case 'pedagogical': {
          // Primary match before secondary match when inside a specific category
          if (filters.categoryId !== 'all') {
            const aPrim = a.categoryId === filters.categoryId ? 0 : 1;
            const bPrim = b.categoryId === filters.categoryId ? 0 : 1;
            if (aPrim !== bPrim) return aPrim - bPrim;
          }
          const catDiff = CATEGORY_MAP[a.categoryId].order - CATEGORY_MAP[b.categoryId].order;
          if (catDiff !== 0) return catDiff;
          return b.views - a.views;
        }
        case 'popular':
          return b.views - a.views;
        case 'recent':
          return a.orderIndex - b.orderIndex;
        case 'duration-asc':
          return a.durationSeconds - b.durationSeconds;
        case 'duration-desc':
          return b.durationSeconds - a.durationSeconds;
      }
    });
    return sorted;
  }, [
    channelScopedVideos,
    hiddenVideos,
    activeView,
    favoriteSet,
    history,
    filters,
    channelsById,
  ]);

  // Top technique tags in current view
  const availableTags = useMemo(() => {
    const map = new Map<string, number>();
    const source =
      filters.categoryId === 'all'
        ? channelScopedVideos
        : channelScopedVideos.filter((v) => v.categoryId === filters.categoryId);
    for (const v of source) {
      for (const tag of v.tags) {
        map.set(tag, (map.get(tag) ?? 0) + 1);
      }
    }
    return [...map.entries()]
      .map(([tag, count]) => ({ tag, count }))
      .sort((a, b) => b.count - a.count);
  }, [channelScopedVideos, filters.categoryId]);

  const routineVideos = useMemo(
    () => routineIds.map((id) => videosById[id]).filter((v): v is VocalVideo => Boolean(v)),
    [routineIds, videosById]
  );

  const patchFilters = (patch: Partial<FilterState>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setVisibleCount(PAGE_SIZE);
  };

  const resetFilters = () => {
    setFilters((prev) => ({
      ...INITIAL_FILTERS,
      channelId: prev.channelId,
      categoryId: prev.categoryId,
    }));
    setVisibleCount(PAGE_SIZE);
  };

  const hasActiveFilters =
    Boolean(filters.search) ||
    filters.voiceType !== 'any' ||
    filters.format !== 'all' ||
    filters.level !== 'any' ||
    filters.durationBucket !== 'all' ||
    Boolean(filters.tag);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev]));
  };

  const toggleRoutine = (id: string) => {
    setRoutineIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const markPracticed = (id: string) => {
    setHistory((prev) => [{ videoId: id, practicedAt: new Date().toISOString() }, ...prev.slice(0, 199)]);
  };

  const handleDeleteVideo = (video: VocalVideo) => {
    if (video.isCustom) {
      setCustomVideos((prev) => prev.filter((x) => x.id !== video.id));
    } else {
      setHiddenVideoIds((prev) => (prev.includes(video.id) ? prev : [video.id, ...prev]));
    }
    setFavorites((prev) => prev.filter((x) => x !== video.id));
    setRoutineIds((prev) => prev.filter((x) => x !== video.id));

    if (undoTimerRef.current) window.clearTimeout(undoTimerRef.current);
    setUndoState({ video, wasCustom: Boolean(video.isCustom) });
    undoTimerRef.current = window.setTimeout(() => {
      setUndoState(null);
      undoTimerRef.current = null;
    }, 6500);
  };

  const handleUndoDelete = () => {
    if (!undoState) return;
    if (undoTimerRef.current) {
      window.clearTimeout(undoTimerRef.current);
      undoTimerRef.current = null;
    }
    if (undoState.wasCustom) {
      setCustomVideos((prev) => [undoState.video, ...prev]);
    } else {
      setHiddenVideoIds((prev) => prev.filter((id) => id !== undoState.video.id));
    }
    setUndoState(null);
  };

  const handleRestoreVideo = (id: string) => {
    setHiddenVideoIds((prev) => {
      const next = prev.filter((x) => x !== id);
      if (next.length === 0 && activeView === 'hidden') setActiveView('catalog');
      return next;
    });
  };

  const handleRestoreAllHidden = () => {
    setHiddenVideoIds([]);
    if (activeView === 'hidden') setActiveView('catalog');
  };

  const moveRoutineItem = (idx: number, dir: -1 | 1) => {
    setRoutineIds((prev) => {
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = prev.slice();
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  const handleGenerateRoutine = (
    focus: RoutineFocusId,
    voice: VoiceType | 'any',
    minutes: RoutineDurationMinutes,
    useAllChannels: boolean
  ) => {
    const pool = useAllChannels ? allVideos : channelScopedVideos;
    const generated = generateTargetedRoutine(pool, focus, voice, minutes);
    setRoutineIds(generated.map((v) => v.id));
    setActiveRoutineFocus(focus);
  };

  const startRoutineAt = (idx: number) => {
    if (!routineVideos[idx]) return;
    setRoutinePlayIndex(idx);
    setActiveVideo(routineVideos[idx]);
    setRoutineDrawerOpen(false);
  };

  const relatedVideos = useMemo(() => {
    if (!activeVideo) return [];
    return allVideos
      .filter(
        (v) =>
          v.id !== activeVideo.id &&
          v.categoryId === activeVideo.categoryId &&
          (v.voiceType === activeVideo.voiceType || v.voiceType === 'all')
      )
      .slice(0, 6);
  }, [activeVideo, allVideos]);

  const selectedChannelObj = filters.channelId === 'all' ? null : channelsById[filters.channelId] ?? null;

  const uniquePracticedCount = practicedSet.size;
  const displayedVideos = filteredVideos.slice(0, visibleCount);

  return (
    <div className="app-shell">
      <Sidebar
        activeView={activeView}
        selectedCategory={filters.categoryId}
        categoryCounts={categoryCounts}
        totalVideos={channelScopedVideos.length}
        favoritesCount={favorites.filter((id) => !hiddenSet.has(id)).length}
        playlistsCount={scopedPlaylists.length}
        historyCount={uniquePracticedCount}
        hiddenCount={hiddenVideos.length}
        channelsCount={allChannels.length}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onSelectView={(view) => {
          setActiveView(view);
          setVisibleCount(PAGE_SIZE);
        }}
        onSelectCategory={(catId) => patchFilters({ categoryId: catId, tag: '' })}
      />

      <div className="main-area">
        <Header
          search={filters.search}
          onSearchChange={(search) => patchFilters({ search })}
          channels={allChannels}
          selectedChannelId={filters.channelId}
          onSelectChannel={(channelId) => patchFilters({ channelId })}
          channelCounts={channelCounts}
          totalVideos={allVideos.length}
          routineCount={routineVideos.length}
          theme={theme}
          onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
          onOpenRoutine={() => setRoutineDrawerOpen(true)}
          onOpenManage={() => setManageModalOpen(true)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="content-body">
          <ChannelOverview
            activeView={activeView}
            selectedCategory={filters.categoryId}
            selectedChannel={selectedChannelObj}
            videosInScope={activeView === 'catalog' && filters.categoryId === 'all' ? channelScopedVideos : filteredVideos}
            categoryCounts={categoryCounts}
            channelsCount={allChannels.length}
            onSelectCategory={(catId) => {
              setActiveView('catalog');
              patchFilters({ categoryId: catId, tag: '' });
            }}
            onOpenRoutineGenerator={() => setRoutineDrawerOpen(true)}
            onRestoreAllHidden={handleRestoreAllHidden}
          />

          {activeView === 'playlists' ? (
            <PlaylistsView playlists={scopedPlaylists} channelsById={channelsById} />
          ) : (
            <>
              <FilterBar
                filters={filters}
                availableTags={availableTags}
                onChange={patchFilters}
                onReset={resetFilters}
                hasActiveFilters={hasActiveFilters}
              />

              <div className="results-meta">
                <span>
                  Mostrando <strong>{displayedVideos.length}</strong> de{' '}
                  <strong>{filteredVideos.length}</strong> resultados
                </span>
                {filters.tag && (
                  <span>
                    Etiqueta activa: <strong>#{filters.tag}</strong>
                  </span>
                )}
              </div>

              {displayedVideos.length === 0 ? (
                <div className="empty-state">
                  <SearchX size={30} />
                  <div style={{ fontWeight: 700, color: 'var(--text)' }}>
                    No encontramos ejercicios con estos filtros
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem' }}>
                    Prueba a limpiar algún filtro o cambia el término de búsqueda.
                  </p>
                  {hasActiveFilters && (
                    <button className="btn btn-soft" onClick={resetFilters}>
                      Limpiar filtros
                    </button>
                  )}
                </div>
              ) : (
                <>
                  <div className="video-grid">
                    {displayedVideos.map((video) => (
                      <VideoCard
                        key={video.id}
                        video={video}
                        channel={channelsById[video.channelId]}
                        isFavorite={favoriteSet.has(video.id)}
                        isInRoutine={routineSet.has(video.id)}
                        isPracticed={practicedSet.has(video.id)}
                        isHiddenView={activeView === 'hidden'}
                        onPlay={(v) => {
                          setRoutinePlayIndex(null);
                          setActiveVideo(v);
                        }}
                        onToggleFavorite={toggleFavorite}
                        onToggleRoutine={toggleRoutine}
                        onSelectCategory={(catId) => {
                          setActiveView('catalog');
                          patchFilters({ categoryId: catId, tag: '' });
                        }}
                        onSelectTag={(tag) => patchFilters({ tag })}
                        onDelete={handleDeleteVideo}
                        onRestore={handleRestoreVideo}
                      />
                    ))}
                  </div>

                  {visibleCount < filteredVideos.length && (
                    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 8 }}>
                      <button
                        className="btn"
                        onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      >
                        <ChevronDown size={16} />
                        <span>
                          Cargar más ejercicios ({filteredVideos.length - visibleCount} restantes)
                        </span>
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </main>
      </div>

      {activeVideo && (
        <PlayerModal
          video={activeVideo}
          channel={channelsById[activeVideo.channelId]}
          isFavorite={favoriteSet.has(activeVideo.id)}
          isInRoutine={routineSet.has(activeVideo.id)}
          isPracticed={practicedSet.has(activeVideo.id)}
          relatedVideos={relatedVideos}
          routineContext={
            routinePlayIndex !== null
              ? {
                  index: routinePlayIndex,
                  total: routineVideos.length,
                  onPrev: () => {
                    const prevIdx = Math.max(0, routinePlayIndex - 1);
                    setRoutinePlayIndex(prevIdx);
                    setActiveVideo(routineVideos[prevIdx]);
                  },
                  onNext: () => {
                    const nextIdx = Math.min(routineVideos.length - 1, routinePlayIndex + 1);
                    setRoutinePlayIndex(nextIdx);
                    setActiveVideo(routineVideos[nextIdx]);
                  },
                }
              : null
          }
          onClose={() => {
            setActiveVideo(null);
            setRoutinePlayIndex(null);
          }}
          onSelectVideo={(v) => {
            setRoutinePlayIndex(null);
            setActiveVideo(v);
          }}
          onToggleFavorite={toggleFavorite}
          onToggleRoutine={toggleRoutine}
          onMarkPracticed={markPracticed}
          onDelete={handleDeleteVideo}
        />
      )}

      <RoutineDrawer
        open={routineDrawerOpen}
        routineVideos={routineVideos}
        activeRoutineFocus={activeRoutineFocus}
        selectedChannelName={selectedChannelObj?.name ?? null}
        onClose={() => setRoutineDrawerOpen(false)}
        onStartRoutine={() => startRoutineAt(0)}
        onPlayItem={startRoutineAt}
        onMoveItem={moveRoutineItem}
        onRemoveItem={(id) => setRoutineIds((prev) => prev.filter((x) => x !== id))}
        onClearRoutine={() => {
          setRoutineIds([]);
          setActiveRoutineFocus(null);
        }}
        onGenerateRoutine={handleGenerateRoutine}
      />

      <ManageCatalogModal
        open={manageModalOpen}
        channels={allChannels}
        onClose={() => setManageModalOpen(false)}
        onAddChannel={(ch) => setCustomChannels((prev) => [...prev, ch])}
        onDeleteCustomChannel={(chId) => {
          setCustomChannels((prev) => prev.filter((c) => c.id !== chId));
          setCustomVideos((prev) => prev.filter((v) => v.channelId !== chId));
          if (filters.channelId === chId) patchFilters({ channelId: 'all' });
        }}
        onAddVideo={(v) => setCustomVideos((prev) => [v, ...prev])}
        onBulkAddVideos={(vs) => setCustomVideos((prev) => [...vs, ...prev])}
        onExportBackup={() => ({
          version: 1,
          exportedAt: new Date().toISOString(),
          customChannels,
          customVideos,
          customPlaylists,
          favorites,
          routineIds,
          hiddenVideoIds,
        })}
        onImportBackup={(data: UserCatalogExport) => {
          setCustomChannels(data.customChannels ?? []);
          setCustomVideos(data.customVideos ?? []);
          setCustomPlaylists(data.customPlaylists ?? []);
          if (Array.isArray(data.favorites)) setFavorites(data.favorites);
          if (Array.isArray(data.routineIds)) setRoutineIds(data.routineIds);
          if (Array.isArray(data.hiddenVideoIds)) setHiddenVideoIds(data.hiddenVideoIds);
        }}
      />

      {undoState && (
        <div className="undo-toast" role="status" aria-live="polite">
          <span
            style={{
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            Eliminado: <strong>{undoState.video.title}</strong>
          </span>
          <button type="button" className="undo-toast-btn" onClick={handleUndoDelete}>
            Deshacer
          </button>
          <button
            type="button"
            onClick={() => setUndoState(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              opacity: 0.7,
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
              padding: 2,
            }}
            aria-label="Cerrar aviso"
          >
            <X size={14} />
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
