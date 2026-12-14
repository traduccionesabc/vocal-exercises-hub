import {
  Clock,
  Heart,
  Layers,
  ListMusic,
  Music2,
  Trash2,
  X,
} from 'lucide-react';
import { UNIVERSAL_CATEGORIES } from '../data/categories';
import type { CategoryId, ViewMode } from '../types/vocal';
import { CategoryIcon } from './CategoryIcon';

interface SidebarProps {
  activeView: ViewMode;
  selectedCategory: CategoryId | 'all';
  categoryCounts: Record<string, number>;
  totalVideos: number;
  favoritesCount: number;
  playlistsCount: number;
  historyCount: number;
  hiddenCount: number;
  channelsCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectView: (view: ViewMode) => void;
  onSelectCategory: (catId: CategoryId | 'all') => void;
}

export function Sidebar({
  activeView,
  selectedCategory,
  categoryCounts,
  totalVideos,
  favoritesCount,
  playlistsCount,
  historyCount,
  hiddenCount,
  channelsCount,
  mobileOpen,
  onCloseMobile,
  onSelectView,
  onSelectCategory,
}: SidebarProps) {
  const coreCategories = UNIVERSAL_CATEGORIES.filter((c) => c.group === 'core');
  const complementaryCategories = UNIVERSAL_CATEGORIES.filter((c) => c.group === 'complementary');

  const handleCat = (catId: CategoryId | 'all') => {
    onSelectView('catalog');
    onSelectCategory(catId);
    onCloseMobile();
  };

  const handleView = (view: ViewMode) => {
    onSelectView(view);
    onCloseMobile();
  };

  return (
    <>
      {mobileOpen && (
        <div
          className="overlay"
          style={{ zIndex: 45, background: 'rgba(0,0,0,0.4)' }}
          onClick={onCloseMobile}
        />
      )}
      <aside className={`sidebar ${mobileOpen ? 'open' : ''}`} aria-label="Navegación de categorías">
        <div className="brand">
          <div className="brand-mark">
            <Music2 size={20} />
          </div>
          <div style={{ flex: 1 }}>
            <div className="brand-title">VocalHub</div>
            <div className="brand-subtitle">Biblioteca Vocal Multi-Canal</div>
          </div>
          {mobileOpen && (
            <button className="btn btn-icon" onClick={onCloseMobile} aria-label="Cerrar menú">
              <X size={16} />
            </button>
          )}
        </div>

        <div>
          <div className="sidebar-section-label">Vistas</div>
          <div className="nav-list">
            <button
              className={`nav-item ${activeView === 'catalog' && selectedCategory === 'all' ? 'active' : ''}`}
              onClick={() => handleCat('all')}
            >
              <span className="nav-item-icon" style={{ background: 'var(--accent-soft)', color: 'var(--accent)' }}>
                <Layers size={15} />
              </span>
              <span className="nav-item-text">Todos los ejercicios</span>
              <span className="nav-count">{totalVideos}</span>
            </button>

            <button
              className={`nav-item ${activeView === 'playlists' ? 'active' : ''}`}
              onClick={() => handleView('playlists')}
            >
              <span className="nav-item-icon" style={{ background: 'var(--bg-subtle)' }}>
                <ListMusic size={15} />
              </span>
              <span className="nav-item-text">Listas de los canales</span>
              <span className="nav-count">{playlistsCount}</span>
            </button>

            <button
              className={`nav-item ${activeView === 'favorites' ? 'active' : ''}`}
              onClick={() => handleView('favorites')}
            >
              <span className="nav-item-icon" style={{ background: 'rgba(220,38,38,0.1)', color: '#dc2626' }}>
                <Heart size={15} />
              </span>
              <span className="nav-item-text">Mis favoritos</span>
              <span className="nav-count">{favoritesCount}</span>
            </button>

            <button
              className={`nav-item ${activeView === 'history' ? 'active' : ''}`}
              onClick={() => handleView('history')}
            >
              <span className="nav-item-icon" style={{ background: 'var(--success-soft)', color: 'var(--success)' }}>
                <Clock size={15} />
              </span>
              <span className="nav-item-text">Practicados</span>
              <span className="nav-count">{historyCount}</span>
            </button>

            {hiddenCount > 0 && (
              <button
                className={`nav-item ${activeView === 'hidden' ? 'active' : ''}`}
                onClick={() => handleView('hidden')}
              >
                <span className="nav-item-icon" style={{ background: 'var(--danger-soft)', color: 'var(--danger)' }}>
                  <Trash2 size={15} />
                </span>
                <span className="nav-item-text">Eliminados</span>
                <span className="nav-count">{hiddenCount}</span>
              </button>
            )}
          </div>
        </div>

        <div>
          <div className="sidebar-section-label">Categorías Universales</div>
          <div className="nav-list">
            {coreCategories.map((cat) => {
              const active = activeView === 'catalog' && selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => handleCat(cat.id)}
                  title={`${cat.name} (${cat.englishName}) — ${cat.description}`}
                >
                  <span
                    className="nav-item-icon"
                    style={{ background: cat.badgeBg, color: cat.accent }}
                  >
                    <CategoryIcon name={cat.iconName} size={15} />
                  </span>
                  <span className="nav-item-text">{cat.shortName}</span>
                  <span className="nav-count">{categoryCounts[cat.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div>
          <div className="sidebar-section-label">Complementario</div>
          <div className="nav-list">
            {complementaryCategories.map((cat) => {
              const active = activeView === 'catalog' && selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  className={`nav-item ${active ? 'active' : ''}`}
                  onClick={() => handleCat(cat.id)}
                  title={cat.description}
                >
                  <span
                    className="nav-item-icon"
                    style={{ background: cat.badgeBg, color: cat.accent }}
                  >
                    <CategoryIcon name={cat.iconName} size={15} />
                  </span>
                  <span className="nav-item-text">{cat.shortName}</span>
                  <span className="nav-count">{categoryCounts[cat.id] ?? 0}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="sidebar-footer">
          <strong>Taxonomía escalable:</strong> {UNIVERSAL_CATEGORIES.length} categorías comunes listas
          para combinar <strong>{channelsCount}</strong> {channelsCount === 1 ? 'canal' : 'canales'} de canto
          bajo una misma estructura.
        </div>
      </aside>
    </>
  );
}
