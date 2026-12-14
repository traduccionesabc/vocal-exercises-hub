import { Check, ExternalLink, Heart, ListPlus, Play, RotateCcw, Trash2 } from 'lucide-react';
import { CATEGORY_MAP, FORMAT_LABELS, LEVEL_LABELS, VOICE_TYPE_LABELS } from '../data/categories';
import type { Channel, VocalVideo } from '../types/vocal';
import { formatViewsCompact, getThumbnailUrl, getWatchUrl } from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';

interface VideoCardProps {
  video: VocalVideo;
  channel?: Channel;
  isFavorite: boolean;
  isInRoutine: boolean;
  isPracticed: boolean;
  isHiddenView?: boolean;
  onPlay: (video: VocalVideo) => void;
  onToggleFavorite: (id: string) => void;
  onToggleRoutine: (id: string) => void;
  onSelectCategory: (catId: VocalVideo['categoryId']) => void;
  onSelectTag: (tag: string) => void;
  onDelete: (video: VocalVideo) => void;
  onRestore?: (id: string) => void;
}

export function VideoCard({
  video,
  channel,
  isFavorite,
  isInRoutine,
  isPracticed,
  isHiddenView = false,
  onPlay,
  onToggleFavorite,
  onToggleRoutine,
  onSelectCategory,
  onSelectTag,
  onDelete,
  onRestore,
}: VideoCardProps) {
  const cat = CATEGORY_MAP[video.categoryId];

  return (
    <article className="video-card">
      <button
        type="button"
        className="card-thumb-wrap"
        onClick={() => onPlay(video)}
        aria-label={`Reproducir ${video.title}`}
      >
        <img
          src={getThumbnailUrl(video.videoId)}
          alt={video.title}
          className="card-thumb"
          loading="lazy"
        />
        <div className="card-play-overlay">
          <span className="play-circle">
            <Play size={20} fill="currentColor" style={{ marginLeft: 2 }} />
          </span>
        </div>
        {video.format !== 'exercise' && (
          <span className="format-pill-thumb">{FORMAT_LABELS[video.format]}</span>
        )}
        {isPracticed && (
          <span className="practiced-badge" title="Practicado">
            <Check size={11} /> Practicado
          </span>
        )}
        {video.duration && <span className="duration-badge">{video.duration}</span>}
      </button>

      <div className="card-body">
        <div className="card-top-badges">
          <button
            type="button"
            className="cat-badge"
            style={{ background: cat.badgeBg, color: cat.accent, border: 'none', cursor: 'pointer' }}
            onClick={() => onSelectCategory(video.categoryId)}
            title={`Filtrar por ${cat.name}`}
          >
            <CategoryIcon name={cat.iconName} size={12} color={cat.accent} />
            <span>{cat.shortName}</span>
          </button>

          {video.voiceType !== 'all' && (
            <span className="meta-pill">{VOICE_TYPE_LABELS[video.voiceType]}</span>
          )}

          {video.level !== 'all' && (
            <span className="meta-pill">{LEVEL_LABELS[video.level]}</span>
          )}

          {video.vocalRange && (
            <span className="meta-pill" style={{ fontFamily: 'var(--font-mono)' }}>
              {video.vocalRange}
            </span>
          )}
        </div>

        <h3 className="card-title" onClick={() => onPlay(video)} title={video.title}>
          {video.title}
        </h3>

        {video.tags.length > 0 && (
          <div className="card-tags">
            {video.tags.slice(0, 3).map((tag) => (
              <button
                key={tag}
                type="button"
                className="tag-pill"
                onClick={() => onSelectTag(tag)}
              >
                #{tag}
              </button>
            ))}
          </div>
        )}

        <div className="card-footer">
          <div className="card-channel-meta">
            {channel && (
              <>
                <span className="channel-dot" style={{ background: channel.accentColor }} />
                <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>
                  {channel.name}
                </span>
              </>
            )}
            {video.views > 0 && <span>· {formatViewsCompact(video.views, video.viewsLabel)} vistas</span>}
          </div>

          <div className="card-actions">
            {isHiddenView && onRestore ? (
              <button
                type="button"
                className="btn btn-soft btn-sm"
                onClick={() => onRestore(video.id)}
                title="Restaurar este vídeo al catálogo"
              >
                <RotateCcw size={13} />
                <span>Restaurar</span>
              </button>
            ) : (
              <>
                <button
                  type="button"
                  className={`icon-action ${isFavorite ? 'active-fav' : ''}`}
                  onClick={() => onToggleFavorite(video.id)}
                  title={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                  aria-label="Favorito"
                >
                  <Heart size={15} fill={isFavorite ? 'currentColor' : 'none'} />
                </button>

                <button
                  type="button"
                  className={`icon-action ${isInRoutine ? 'active-routine' : ''}`}
                  onClick={() => onToggleRoutine(video.id)}
                  title={isInRoutine ? 'Quitar de Mi Rutina' : 'Añadir a Mi Rutina'}
                  aria-label="Añadir a rutina"
                >
                  {isInRoutine ? <Check size={15} /> : <ListPlus size={15} />}
                </button>

                <a
                  href={getWatchUrl(video.videoId)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="icon-action"
                  title="Abrir en YouTube"
                  aria-label="Abrir en YouTube"
                >
                  <ExternalLink size={14} />
                </a>

                <button
                  type="button"
                  className="icon-action danger"
                  onClick={() => onDelete(video)}
                  title="Eliminar vídeo de mi biblioteca"
                  aria-label="Eliminar vídeo"
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
