import { ExternalLink, RotateCcw, Sparkles } from 'lucide-react';
import { CATEGORY_MAP, UNIVERSAL_CATEGORIES } from '../data/categories';
import type { CategoryId, Channel, ViewMode, VocalVideo } from '../types/vocal';
import { formatDurationTotal } from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';

interface ChannelOverviewProps {
  activeView: ViewMode;
  selectedCategory: CategoryId | 'all';
  selectedChannel: Channel | null;
  videosInScope: VocalVideo[];
  categoryCounts: Record<string, number>;
  channelsCount: number;
  onSelectCategory: (catId: CategoryId) => void;
  onOpenRoutineGenerator: () => void;
  onRestoreAllHidden?: () => void;
}

export function ChannelOverview({
  activeView,
  selectedCategory,
  selectedChannel,
  videosInScope,
  categoryCounts,
  channelsCount,
  onSelectCategory,
  onOpenRoutineGenerator,
  onRestoreAllHidden,
}: ChannelOverviewProps) {
  const totalSeconds = videosInScope.reduce((sum, v) => sum + v.durationSeconds, 0);
  const exerciseCount = videosInScope.filter((v) => v.format === 'exercise').length;
  const routineCount = videosInScope.filter((v) => v.format === 'routine').length;

  if (activeView === 'favorites') {
    return (
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">Colección personal</div>
          <h1 className="hero-title">Mis ejercicios favoritos</h1>
          <p className="hero-desc">
            Guarda aquí los ejercicios que mejor funcionan para tu voz para acceder a ellos al instante
            antes de cada práctica.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-value">{videosInScope.length}</div>
            <div className="stat-label">Guardados</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatDurationTotal(totalSeconds)}</div>
            <div className="stat-label">Duración total</div>
          </div>
        </div>
      </section>
    );
  }

  if (activeView === 'history') {
    return (
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">Registro de práctica</div>
          <h1 className="hero-title">Ejercicios practicados</h1>
          <p className="hero-desc">
            Historial local de los ejercicios que has marcado como completados para mantener tu constancia
            vocal.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-value">{videosInScope.length}</div>
            <div className="stat-label">Únicos practicados</div>
          </div>
        </div>
      </section>
    );
  }

  if (activeView === 'hidden') {
    return (
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow" style={{ color: 'var(--danger)' }}>
            Papelera local
          </div>
          <h1 className="hero-title">Vídeos eliminados</h1>
          <p className="hero-desc">
            Estos vídeos están ocultos de tu catálogo y del generador de rutinas. Puedes restaurar
            cualquiera individualmente o devolverlos todos al catálogo.
          </p>
        </div>
        <div className="hero-stats" style={{ alignItems: 'center' }}>
          <div className="stat-card">
            <div className="stat-value">{videosInScope.length}</div>
            <div className="stat-label">Eliminados</div>
          </div>
          {onRestoreAllHidden && videosInScope.length > 0 && (
            <button className="btn btn-soft" onClick={onRestoreAllHidden}>
              <RotateCcw size={15} />
              <span>Restaurar todos</span>
            </button>
          )}
        </div>
      </section>
    );
  }

  if (activeView === 'playlists') {
    return (
      <section className="hero-banner">
        <div>
          <div className="hero-eyebrow">Colecciones oficiales de YouTube</div>
          <h1 className="hero-title">Listas temáticas de los canales</h1>
          <p className="hero-desc">
            Listas pedagógicas filtradas (sin listas privadas de alumnos) y agrupadas bajo nuestras
            categorías universales de canto.
          </p>
        </div>
        {selectedChannel && (
          <a
            href={selectedChannel.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn"
          >
            <span>Abrir {selectedChannel.handle}</span>
            <ExternalLink size={14} />
          </a>
        )}
      </section>
    );
  }

  if (selectedCategory !== 'all') {
    const cat = CATEGORY_MAP[selectedCategory];
    return (
      <section className="hero-banner" style={{ borderLeft: `4px solid ${cat.accent}` }}>
        <div>
          <div className="hero-eyebrow" style={{ color: cat.accent }}>
            <CategoryIcon name={cat.iconName} size={14} color={cat.accent} />
            <span>
              Categoría universal #{cat.order} · {cat.englishName}
            </span>
          </div>
          <h1 className="hero-title">{cat.name}</h1>
          <p className="hero-desc">
            {cat.description} <strong>Objetivo:</strong> {cat.pedagogicalGoal}
          </p>
        </div>

        <div className="hero-stats">
          <div className="stat-card">
            <div className="stat-value">{videosInScope.length}</div>
            <div className="stat-label">Vídeos aquí</div>
          </div>
          <div className="stat-card">
            <div className="stat-value">{formatDurationTotal(totalSeconds)}</div>
            <div className="stat-label">Contenido</div>
          </div>
        </div>
      </section>
    );
  }

  const totalForBar = Math.max(
    1,
    UNIVERSAL_CATEGORIES.reduce((acc, c) => acc + (categoryCounts[c.id] ?? 0), 0)
  );

  return (
    <section className="hero-banner">
      <div style={{ flex: '1 1 420px' }}>
        <div className="hero-eyebrow">
          {selectedChannel
            ? `Análisis de canal · ${selectedChannel.handle}${selectedChannel.country ? ` · ${selectedChannel.country}` : ''}`
            : `Biblioteca vocal unificada · ${channelsCount} ${channelsCount === 1 ? 'canal' : 'canales'}`}
        </div>
        <h1 className="hero-title">
          {selectedChannel ? selectedChannel.name : 'Todos los ejercicios de canto'}
        </h1>
        <p className="hero-desc">
          {selectedChannel
            ? selectedChannel.description
            : 'Explora, filtra y combina ejercicios de distintos profesores de canto bajo una misma estructura pedagógica universal.'}
        </p>

        <div style={{ display: 'flex', gap: 8, marginTop: 12, flexWrap: 'wrap' }}>
          <button className="btn btn-soft btn-sm" onClick={onOpenRoutineGenerator}>
            <Sparkles size={14} />
            <span>Generar rutina personalizada</span>
          </button>
          {selectedChannel && (
            <a
              href={selectedChannel.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
            >
              <span>Ver canal en YouTube</span>
              <ExternalLink size={13} />
            </a>
          )}
        </div>
      </div>

      <div className="hero-stats">
        <div className="stat-card">
          <div className="stat-value">{videosInScope.length}</div>
          <div className="stat-label">Vídeos totales</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{exerciseCount}</div>
          <div className="stat-label">Ejercicios</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{routineCount}</div>
          <div className="stat-label">Rutinas</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{formatDurationTotal(totalSeconds)}</div>
          <div className="stat-label">Horas de práctica</div>
        </div>
      </div>

      <div className="dist-bar-wrap">
        <div className="dist-bar" role="img" aria-label="Distribución de vídeos por categoría universal">
          {UNIVERSAL_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.id] ?? 0;
            if (!count) return null;
            const pct = (count / totalForBar) * 100;
            return (
              <div
                key={cat.id}
                className="dist-segment"
                style={{ width: `${pct}%`, background: cat.accent }}
                title={`${cat.name}: ${count} vídeos (${Math.round(pct)}%)`}
                onClick={() => onSelectCategory(cat.id)}
              />
            );
          })}
        </div>
        <div className="dist-legend">
          {UNIVERSAL_CATEGORIES.map((cat) => {
            const count = categoryCounts[cat.id] ?? 0;
            if (!count) return null;
            return (
              <button
                key={cat.id}
                className="dist-legend-item"
                onClick={() => onSelectCategory(cat.id)}
              >
                <span className="channel-dot" style={{ background: cat.accent }} />
                <span>{cat.shortName}</span>
                <strong style={{ fontFamily: 'var(--font-mono)', fontSize: '0.72rem' }}>
                  {count}
                </strong>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
