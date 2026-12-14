import { ListChecks, Menu, Moon, Plus, Search, Sun, X } from 'lucide-react';
import type { Channel } from '../types/vocal';

interface HeaderProps {
  search: string;
  onSearchChange: (value: string) => void;
  channels: Channel[];
  selectedChannelId: string;
  onSelectChannel: (channelId: string) => void;
  channelCounts: Record<string, number>;
  totalVideos: number;
  routineCount: number;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenRoutine: () => void;
  onOpenManage: () => void;
  onOpenMobileMenu: () => void;
}

export function Header({
  search,
  onSearchChange,
  channels,
  selectedChannelId,
  onSelectChannel,
  channelCounts,
  totalVideos,
  routineCount,
  theme,
  onToggleTheme,
  onOpenRoutine,
  onOpenManage,
  onOpenMobileMenu,
}: HeaderProps) {
  return (
    <header className="top-header">
      <div className="header-row">
        <button
          className="btn btn-icon mobile-menu-btn"
          onClick={onOpenMobileMenu}
          aria-label="Abrir categorías"
        >
          <Menu size={18} />
        </button>

        <div className="search-box">
          <Search size={16} />
          <input
            type="text"
            className="search-input"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar ejercicio, sílaba (Ng Ah, Lip Trill, Farinelli, Pentatónica, D3-C5)..."
            aria-label="Buscar ejercicios vocales"
          />
          {search && (
            <button
              className="search-clear"
              onClick={() => onSearchChange('')}
              aria-label="Limpiar búsqueda"
            >
              <X size={13} />
            </button>
          )}
        </div>

        <div className="header-actions">
          <button className="btn btn-soft" onClick={onOpenRoutine}>
            <ListChecks size={16} />
            <span>Mi Rutina</span>
            {routineCount > 0 && (
              <span
                style={{
                  background: 'var(--accent)',
                  color: '#fff',
                  borderRadius: 999,
                  padding: '1px 7px',
                  fontSize: '0.73rem',
                  fontFamily: 'var(--font-mono)',
                }}
              >
                {routineCount}
              </span>
            )}
          </button>

          <button className="btn btn-primary" onClick={onOpenManage}>
            <Plus size={16} />
            <span>Añadir canal / vídeo</span>
          </button>

          <button
            className="btn btn-icon"
            onClick={onToggleTheme}
            title={theme === 'light' ? 'Cambiar a modo oscuro' : 'Cambiar a modo claro'}
            aria-label="Cambiar tema"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </button>
        </div>
      </div>

      <div className="channel-strip" role="tablist" aria-label="Canales de canto">
        <button
          className={`channel-pill ${selectedChannelId === 'all' ? 'active' : ''}`}
          onClick={() => onSelectChannel('all')}
        >
          <span>Todos los canales</span>
          <span style={{ opacity: 0.75, fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
            {totalVideos}
          </span>
        </button>

        {channels.map((ch) => (
          <button
            key={ch.id}
            className={`channel-pill ${selectedChannelId === ch.id ? 'active' : ''}`}
            onClick={() => onSelectChannel(ch.id)}
            title={`${ch.name} (${ch.handle})`}
          >
            <span className="channel-dot" style={{ background: ch.accentColor }} />
            <span>{ch.name}</span>
            <span style={{ opacity: 0.75, fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
              {channelCounts[ch.id] ?? 0}
            </span>
          </button>
        ))}

        <button
          className="channel-pill"
          style={{ borderStyle: 'dashed', color: 'var(--accent)' }}
          onClick={onOpenManage}
        >
          <Plus size={13} />
          <span>Nuevo canal</span>
        </button>
      </div>
    </header>
  );
}
