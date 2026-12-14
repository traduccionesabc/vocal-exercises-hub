import { useState } from 'react';
import { ArrowDown, ArrowUp, Play, Sparkles, Trash2, X } from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { RoutineDurationMinutes, RoutineFocusId, VocalVideo, VoiceType } from '../types/vocal';
import {
  formatDurationTotal,
  getThumbnailUrl,
  ROUTINE_DURATION_OPTIONS,
  ROUTINE_PRESET_MAP,
  ROUTINE_PRESETS,
} from '../utils/formatters';

interface RoutineDrawerProps {
  open: boolean;
  routineVideos: VocalVideo[];
  activeRoutineFocus: RoutineFocusId | null;
  selectedChannelName: string | null;
  onClose: () => void;
  onStartRoutine: () => void;
  onPlayItem: (index: number) => void;
  onMoveItem: (index: number, dir: -1 | 1) => void;
  onRemoveItem: (id: string) => void;
  onClearRoutine: () => void;
  onGenerateRoutine: (
    focus: RoutineFocusId,
    voice: VoiceType | 'any',
    minutes: RoutineDurationMinutes,
    useAllChannels: boolean
  ) => void;
}

export function RoutineDrawer({
  open,
  routineVideos,
  activeRoutineFocus,
  selectedChannelName,
  onClose,
  onStartRoutine,
  onPlayItem,
  onMoveItem,
  onRemoveItem,
  onClearRoutine,
  onGenerateRoutine,
}: RoutineDrawerProps) {
  const [genFocus, setGenFocus] = useState<RoutineFocusId>(activeRoutineFocus ?? 'equilibrada');
  const [genVoice, setGenVoice] = useState<VoiceType | 'any'>('any');
  const [genMinutes, setGenMinutes] = useState<RoutineDurationMinutes>(15);
  const [useAllChannels, setUseAllChannels] = useState<boolean>(true);

  if (!open) return null;

  const totalSec = routineVideos.reduce((acc, v) => acc + v.durationSeconds, 0);
  const selectedPreset = ROUTINE_PRESET_MAP[genFocus];
  const activePreset = activeRoutineFocus ? ROUTINE_PRESET_MAP[activeRoutineFocus] : null;

  return (
    <div className="drawer-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Mi Rutina Vocal">
      <div className="drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.25rem' }}>
              Mi Rutina de Práctica
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: 2 }}>
              {activePreset ? `${activePreset.shortName} · ` : ''}
              {routineVideos.length} ejercicios · {formatDurationTotal(totalSec)}
            </div>
          </div>
          <button className="btn btn-icon" onClick={onClose} aria-label="Cerrar rutina">
            <X size={18} />
          </button>
        </div>

        <div className="drawer-content">
          <div
            style={{
              padding: 14,
              borderRadius: 12,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: '0.84rem' }}>
              <Sparkles size={15} color="var(--accent)" />
              <span>Generador de rutinas por objetivo</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
              <label
                htmlFor="routine-focus-select"
                style={{ fontSize: '0.73rem', fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}
              >
                ¿Qué quieres entrenar?
              </label>
              <select
                id="routine-focus-select"
                className="select-control"
                style={{ width: '100%' }}
                value={genFocus}
                onChange={(e) => setGenFocus(e.target.value as RoutineFocusId)}
              >
                {ROUTINE_PRESETS.map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.name}
                  </option>
                ))}
              </select>
            </div>

            <div
              style={{
                fontSize: '0.76rem',
                color: 'var(--text-secondary)',
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 9,
                padding: '8px 10px',
                lineHeight: 1.4,
              }}
            >
              <div>{selectedPreset.description}</div>
              <div style={{ color: 'var(--accent)', fontWeight: 600, marginTop: 4, fontSize: '0.72rem' }}>
                {selectedPreset.flowLabel}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <select
                className="select-control"
                style={{ flex: 1 }}
                value={genVoice}
                onChange={(e) => setGenVoice(e.target.value as VoiceType | 'any')}
                aria-label="Tipo de voz para la rutina"
              >
                <option value="any">Cualquier voz</option>
                <option value="female">Voz femenina</option>
                <option value="male">Voz masculina</option>
              </select>

              <select
                className="select-control"
                value={genMinutes}
                onChange={(e) => setGenMinutes(Number(e.target.value) as RoutineDurationMinutes)}
                aria-label="Duración objetivo de la rutina"
              >
                {ROUTINE_DURATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {selectedChannelName && (
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  fontSize: '0.77rem',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={!useAllChannels}
                  onChange={(e) => setUseAllChannels(!e.target.checked)}
                />
                <span>Usar solo ejercicios de {selectedChannelName}</span>
              </label>
            )}

            <button
              className="btn btn-soft"
              onClick={() => onGenerateRoutine(genFocus, genVoice, genMinutes, useAllChannels)}
            >
              <Sparkles size={14} />
              <span>Generar rutina: {selectedPreset.shortName}</span>
            </button>
          </div>

          {routineVideos.length === 0 ? (
            <div className="empty-state" style={{ padding: '28px 16px' }}>
              <p style={{ margin: 0, fontSize: '0.86rem' }}>
                Tu cola está vacía. Elige qué quieres entrenar arriba o pulsa el botón{' '}
                <strong>+</strong> en cualquier tarjeta.
              </p>
            </div>
          ) : (
            <>
              <div style={{ display: 'flex', gap: 8 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={onStartRoutine}>
                  <Play size={15} fill="currentColor" />
                  <span>Iniciar sesión guiada</span>
                </button>
                <button className="btn" onClick={onClearRoutine} title="Vaciar rutina">
                  <Trash2 size={15} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {routineVideos.map((v, idx) => {
                  const cat = CATEGORY_MAP[v.categoryId];
                  return (
                    <div key={v.id} className="routine-item">
                      <span
                        style={{
                          fontFamily: 'var(--font-mono)',
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: 'var(--text-muted)',
                          width: 18,
                        }}
                      >
                        {idx + 1}.
                      </span>
                      <img
                        src={getThumbnailUrl(v.videoId)}
                        alt=""
                        style={{ cursor: 'pointer' }}
                        onClick={() => onPlayItem(idx)}
                      />
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 600,
                            whiteSpace: 'nowrap',
                            overflow: 'hidden',
                            textOverflow: 'ellipsis',
                            cursor: 'pointer',
                          }}
                          onClick={() => onPlayItem(idx)}
                          title={v.title}
                        >
                          {v.title}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: 2 }}>
                          <span style={{ color: cat.accent, fontWeight: 600 }}>{cat.shortName}</span> ·{' '}
                          {v.duration}
                        </div>
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <button
                          className="icon-action"
                          style={{ width: 24, height: 22 }}
                          onClick={() => onMoveItem(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Subir"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          className="icon-action"
                          style={{ width: 24, height: 22 }}
                          onClick={() => onMoveItem(idx, 1)}
                          disabled={idx === routineVideos.length - 1}
                          aria-label="Bajar"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </div>
                      <button
                        className="icon-action"
                        style={{ width: 26, height: 26 }}
                        onClick={() => onRemoveItem(v.id)}
                        aria-label="Quitar"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
