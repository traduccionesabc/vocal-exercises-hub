import { ExternalLink, ListMusic } from 'lucide-react';
import { CATEGORY_MAP, UNIVERSAL_CATEGORIES } from '../data/categories';
import type { Channel, CuratedPlaylist } from '../types/vocal';
import { CategoryIcon } from './CategoryIcon';

interface PlaylistsViewProps {
  playlists: CuratedPlaylist[];
  channelsById: Record<string, Channel>;
}

export function PlaylistsView({ playlists, channelsById }: PlaylistsViewProps) {
  if (playlists.length === 0) {
    return (
      <div className="empty-state">
        <ListMusic size={28} />
        <p style={{ margin: 0 }}>No hay listas temáticas registradas para el canal seleccionado.</p>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
      {UNIVERSAL_CATEGORIES.map((cat) => {
        const items = playlists.filter((p) => p.categoryId === cat.id);
        if (items.length === 0) return null;
        return (
          <section key={cat.id}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span className="cat-badge" style={{ background: cat.badgeBg, color: cat.accent }}>
                <CategoryIcon name={cat.iconName} size={13} color={cat.accent} />
                <span>{cat.name}</span>
              </span>
              <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                {items.length} {items.length === 1 ? 'lista' : 'listas'}
              </span>
            </div>

            <div className="playlist-grid">
              {items.map((pl) => {
                const ch = channelsById[pl.channelId];
                const c = CATEGORY_MAP[pl.categoryId];
                return (
                  <a
                    key={pl.id}
                    href={pl.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="playlist-card"
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          fontWeight: 600,
                          color: c.accent,
                        }}
                      >
                        {pl.videoCount} vídeos
                      </span>
                      <ExternalLink size={14} color="var(--text-muted)" />
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.94rem', lineHeight: 1.35 }}>
                      {pl.title}
                    </div>
                    {ch && (
                      <div
                        style={{
                          marginTop: 'auto',
                          fontSize: '0.76rem',
                          color: 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <span className="channel-dot" style={{ background: ch.accentColor }} />
                        <span>{ch.name}</span>
                      </div>
                    )}
                  </a>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
