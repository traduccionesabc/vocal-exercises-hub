import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Heart,
  ListPlus,
  PictureInPicture2,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import { CATEGORY_MAP, FORMAT_LABELS, LEVEL_LABELS, VOICE_TYPE_LABELS } from '../data/categories';
import type { Channel, VocalVideo } from '../types/vocal';
import {
  formatViewsCompact,
  getEmbedUrl,
  getHighResThumbnailUrl,
  getThumbnailUrl,
  getWatchUrl,
  isLocalFileProtocol,
} from '../utils/formatters';
import { CategoryIcon } from './CategoryIcon';

interface PlayerModalProps {
  video: VocalVideo;
  channel?: Channel;
  isFavorite: boolean;
  isInRoutine: boolean;
  isPracticed: boolean;
  relatedVideos: VocalVideo[];
  routineContext?: {
    index: number;
    total: number;
    onPrev: () => void;
    onNext: () => void;
  } | null;
  onClose: () => void;
  onSelectVideo: (video: VocalVideo) => void;
  onToggleFavorite: (id: string) => void;
  onToggleRoutine: (id: string) => void;
  onMarkPracticed: (id: string) => void;
  onDelete: (video: VocalVideo) => void;
}

export function PlayerModal({
  video,
  channel,
  isFavorite,
  isInRoutine,
  isPracticed,
  relatedVideos,
  routineContext,
  onClose,
  onSelectVideo,
  onToggleFavorite,
  onToggleRoutine,
  onMarkPracticed,
  onDelete,
}: PlayerModalProps) {
  const cat = CATEGORY_MAP[video.categoryId];
  const isFileMode = isLocalFileProtocol();
  const [forceEmbed, setForceEmbed] = useState(false);

  const openFloatingPopup = () => {
    window.open(
      getWatchUrl(video.videoId),
      'vocalhub_youtube_player',
      'width=960,height=600,noopener,noreferrer'
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label={video.title}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
            <span className="cat-badge" style={{ background: cat.badgeBg, color: cat.accent }}>
              <CategoryIcon name={cat.iconName} size={13} color={cat.accent} />
              <span>{cat.name}</span>
            </span>
            {routineContext && (
              <span className="meta-pill" style={{ fontFamily: 'var(--font-mono)' }}>
                Rutina {routineContext.index + 1} / {routineContext.total}
              </span>
            )}
          </div>

          <button className="btn btn-icon" onClick={onClose} aria-label="Cerrar reproductor">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="player-frame-wrap">
            {isFileMode && !forceEmbed ? (
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 24,
                  textAlign: 'center',
                  color: '#fff',
                  overflow: 'hidden',
                }}
              >
                <img
                  src={getHighResThumbnailUrl(video.videoId)}
                  alt=""
                  style={{
                    position: 'absolute',
                    inset: 0,
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    filter: 'brightness(0.32) blur(2px)',
                    transform: 'scale(1.04)',
                  }}
                />
                <div
                  style={{
                    position: 'relative',
                    zIndex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 12,
                    maxWidth: 540,
                  }}
                >
                  <div
                    style={{
                      width: 64,
                      height: 64,
                      borderRadius: 999,
                      background: 'var(--accent)',
                      display: 'grid',
                      placeItems: 'center',
                      boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
                    }}
                  >
                    <Play size={28} fill="#fff" color="#fff" style={{ marginLeft: 3 }} />
                  </div>
                  <div style={{ fontWeight: 700, fontSize: '1.05rem' }}>
                    Modo archivo portable (sin servidor)
                  </div>
                  <p style={{ margin: 0, fontSize: '0.84rem', color: 'rgba(255,255,255,0.85)', lineHeight: 1.45 }}>
                    YouTube bloquea su reproductor incrustado al abrir archivos locales{' '}
                    <code style={{ fontFamily: 'var(--font-mono)' }}>file://</code> (Error 153).
                    Ábrelo directamente en YouTube o usa la versión publicada en web para verlo incrustado.
                  </p>
                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
                    <a
                      href={getWatchUrl(video.videoId)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary"
                    >
                      <Play size={15} fill="currentColor" />
                      <span>Reproducir en YouTube</span>
                      <ExternalLink size={14} />
                    </a>
                    <button
                      type="button"
                      className="btn"
                      style={{ background: 'rgba(255,255,255,0.12)', borderColor: 'rgba(255,255,255,0.28)', color: '#fff' }}
                      onClick={openFloatingPopup}
                    >
                      <PictureInPicture2 size={15} />
                      <span>Ventana flotante</span>
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForceEmbed(true)}
                    style={{
                      marginTop: 4,
                      background: 'transparent',
                      border: 'none',
                      color: 'rgba(255,255,255,0.65)',
                      fontSize: '0.75rem',
                      textDecoration: 'underline',
                      cursor: 'pointer',
                    }}
                  >
                    Intentar reproductor incrustado de todos modos
                  </button>
                </div>
              </div>
            ) : (
              <iframe
                key={video.videoId}
                className="player-frame"
                src={getEmbedUrl(video.videoId, true)}
                title={video.title}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            )}
          </div>

          {routineContext && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                borderRadius: 10,
                background: 'var(--accent-soft)',
                border: '1px solid var(--accent-soft-strong)',
              }}
            >
              <button
                className="btn btn-sm"
                onClick={routineContext.onPrev}
                disabled={routineContext.index === 0}
              >
                <ChevronLeft size={14} />
                <span>Anterior</span>
              </button>
              <span style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Sesión guiada · Ejercicio {routineContext.index + 1} de {routineContext.total}
              </span>
              <button
                className="btn btn-primary btn-sm"
                onClick={routineContext.onNext}
                disabled={routineContext.index >= routineContext.total - 1}
              >
                <span>Siguiente</span>
                <ChevronRight size={14} />
              </button>
            </div>
          )}

          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.35rem', lineHeight: 1.25 }}>
              {video.title}
            </h2>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
                marginTop: 10,
                fontSize: '0.82rem',
                color: 'var(--text-secondary)',
              }}
            >
              {channel && (
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 600 }}>
                  <span className="channel-dot" style={{ background: channel.accentColor }} />
                  {channel.name} ({channel.handle})
                </span>
              )}
              {video.duration && <span>· {video.duration}</span>}
              {video.views > 0 && <span>· {formatViewsCompact(video.views, video.viewsLabel)} vistas</span>}
              {video.publishedTime && <span>· {video.publishedTime}</span>}
              <span className="meta-pill">{VOICE_TYPE_LABELS[video.voiceType]}</span>
              <span className="meta-pill">{LEVEL_LABELS[video.level]}</span>
              <span className="meta-pill">{FORMAT_LABELS[video.format]}</span>
              {video.vocalRange && (
                <span className="meta-pill" style={{ fontFamily: 'var(--font-mono)' }}>
                  Rango {video.vocalRange}
                </span>
              )}
            </div>

            {video.notes && (
              <p style={{ marginTop: 10, fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                {video.notes}
              </p>
            )}

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14 }}>
              <button
                className={`btn ${isPracticed ? 'btn-soft' : 'btn-primary'}`}
                onClick={() => onMarkPracticed(video.id)}
              >
                <CheckCircle2 size={16} />
                <span>{isPracticed ? 'Practicado (registrar otra vez)' : 'Marcar como practicado'}</span>
              </button>

              <button className="btn" onClick={() => onToggleFavorite(video.id)}>
                <Heart size={15} fill={isFavorite ? '#dc2626' : 'none'} color={isFavorite ? '#dc2626' : 'currentColor'} />
                <span>{isFavorite ? 'En favoritos' : 'Guardar favorito'}</span>
              </button>

              <button className="btn" onClick={() => onToggleRoutine(video.id)}>
                <ListPlus size={15} />
                <span>{isInRoutine ? 'Quitar de Mi Rutina' : 'Añadir a Mi Rutina'}</span>
              </button>

              <button
                className="btn"
                style={{ color: 'var(--danger)' }}
                onClick={() => {
                  onDelete(video);
                  onClose();
                }}
                title="Eliminar este vídeo de mi biblioteca"
              >
                <Trash2 size={15} />
                <span>Eliminar vídeo</span>
              </button>

              <a
                href={getWatchUrl(video.videoId)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn"
                style={{ marginLeft: 'auto' }}
              >
                <span>Ver en YouTube</span>
                <ExternalLink size={14} />
              </a>
            </div>
          </div>

          {relatedVideos.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
              <div className="sidebar-section-label" style={{ paddingLeft: 0 }}>
                Ejercicios relacionados en {cat.shortName}
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
                  gap: 10,
                }}
              >
                {relatedVideos.map((rel) => (
                  <button
                    key={rel.id}
                    type="button"
                    onClick={() => onSelectVideo(rel)}
                    style={{
                      display: 'flex',
                      gap: 10,
                      alignItems: 'center',
                      textAlign: 'left',
                      padding: 8,
                      borderRadius: 10,
                      border: '1px solid var(--border)',
                      background: 'var(--bg-subtle)',
                      cursor: 'pointer',
                    }}
                  >
                    <div style={{ position: 'relative', flexShrink: 0 }}>
                      <img
                        src={getThumbnailUrl(rel.videoId)}
                        alt=""
                        style={{ width: 78, height: 46, objectFit: 'cover', borderRadius: 6, display: 'block' }}
                      />
                      <span
                        style={{
                          position: 'absolute',
                          inset: 0,
                          display: 'grid',
                          placeItems: 'center',
                          color: '#fff',
                          background: 'rgba(0,0,0,0.28)',
                          borderRadius: 6,
                        }}
                      >
                        <Play size={14} fill="currentColor" />
                      </span>
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.79rem',
                          fontWeight: 600,
                          lineHeight: 1.25,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {rel.title}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 3 }}>
                        {rel.duration} · {VOICE_TYPE_LABELS[rel.voiceType]}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
