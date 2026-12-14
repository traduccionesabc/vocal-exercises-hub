import { useState } from 'react';
import {
  CheckCircle2,
  Download,
  FolderPlus,
  PlusCircle,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  FORMAT_LABELS,
  LEVEL_LABELS,
  UNIVERSAL_CATEGORIES,
  VOICE_TYPE_LABELS,
} from '../data/categories';
import type {
  CategoryId,
  Channel,
  ContentFormat,
  SkillLevel,
  UserCatalogExport,
  VocalVideo,
  VoiceType,
} from '../types/vocal';
import {
  autoClassifyVocalVideo,
  extractYouTubeVideoId,
  parseDurationToSeconds,
} from '../utils/autoClassifier';
import { getThumbnailUrl } from '../utils/formatters';

interface ManageCatalogModalProps {
  open: boolean;
  channels: Channel[];
  onClose: () => void;
  onAddChannel: (channel: Channel) => void;
  onDeleteCustomChannel: (channelId: string) => void;
  onAddVideo: (video: VocalVideo) => void;
  onBulkAddVideos: (videos: VocalVideo[]) => void;
  onExportBackup: () => UserCatalogExport;
  onImportBackup: (data: UserCatalogExport) => void;
}

const CHANNEL_COLORS = ['#c25e2a', '#2563eb', '#0f766e', '#7c3aed', '#be185d', '#b45309', '#15803d'];

export function ManageCatalogModal({
  open,
  channels,
  onClose,
  onAddChannel,
  onDeleteCustomChannel,
  onAddVideo,
  onBulkAddVideos,
  onExportBackup,
  onImportBackup,
}: ManageCatalogModalProps) {
  const [tab, setTab] = useState<'video' | 'channel' | 'bulk'>('video');
  const [statusMsg, setStatusMsg] = useState<string>('');

  // Single video form
  const [vidChannelId, setVidChannelId] = useState<string>(channels[0]?.id ?? 'dots-singing');
  const [vidUrl, setVidUrl] = useState('');
  const [vidTitle, setVidTitle] = useState('');
  const [vidDuration, setVidDuration] = useState('2:00');
  const [vidCategory, setVidCategory] = useState<CategoryId>('resonancia-colocacion');
  const [vidVoice, setVidVoice] = useState<VoiceType>('all');
  const [vidLevel, setVidLevel] = useState<SkillLevel>('all');
  const [vidFormat, setVidFormat] = useState<ContentFormat>('exercise');
  const [vidTags, setVidTags] = useState('');
  const [vidNotes, setVidNotes] = useState('');

  // New channel form
  const [chName, setChName] = useState('');
  const [chHandle, setChHandle] = useState('');
  const [chUrl, setChUrl] = useState('');
  const [chLang, setChLang] = useState('ES / EN');
  const [chCountry, setChCountry] = useState('');
  const [chDesc, setChDesc] = useState('');
  const [chColor, setChColor] = useState(CHANNEL_COLORS[1]);

  // Bulk import form
  const [bulkChannelId, setBulkChannelId] = useState<string>(channels[0]?.id ?? 'dots-singing');
  const [bulkText, setBulkText] = useState('');

  if (!open) return null;

  const parsedVideoId = extractYouTubeVideoId(vidUrl);

  const handleAutoClassify = () => {
    if (!vidTitle.trim()) return;
    const sec = parseDurationToSeconds(vidDuration);
    const res = autoClassifyVocalVideo(vidTitle, sec);
    setVidCategory(res.categoryId);
    setVidVoice(res.voiceType);
    setVidLevel(res.level);
    setVidFormat(res.format);
    setVidTags(res.tags.join(', '));
    setStatusMsg('Categoría, voz, nivel y etiquetas detectados automáticamente.');
  };

  const handleSubmitVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!parsedVideoId || !vidTitle.trim()) {
      setStatusMsg('Introduce una URL válida de YouTube y un título.');
      return;
    }
    const sec = parseDurationToSeconds(vidDuration);
    const auto = autoClassifyVocalVideo(vidTitle, sec);
    const manualTags = vidTags
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newVideo: VocalVideo = {
      id: `custom-${vidChannelId}-${parsedVideoId}-${Date.now()}`,
      videoId: parsedVideoId,
      channelId: vidChannelId,
      orderIndex: 0,
      title: vidTitle.trim(),
      duration: vidDuration.trim() || '0:00',
      durationSeconds: sec,
      views: 0,
      publishedTime: 'Añadido manualmente',
      categoryId: vidCategory,
      secondaryCategories: auto.secondaryCategories.filter((c) => c !== vidCategory),
      format: vidFormat,
      voiceType: vidVoice,
      level: vidLevel,
      tags: manualTags.length > 0 ? manualTags : auto.tags,
      vocalRange: auto.vocalRange,
      notes: vidNotes.trim() || undefined,
      isCustom: true,
    };

    onAddVideo(newVideo);
    setVidUrl('');
    setVidTitle('');
    setVidTags('');
    setVidNotes('');
    setStatusMsg(`Ejercicio "${newVideo.title}" añadido al catálogo.`);
  };

  const handleSubmitChannel = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chName.trim()) {
      setStatusMsg('Escribe el nombre del canal.');
      return;
    }
    const slug = chName
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = slug || `canal-${Date.now()}`;
    const handle = chHandle.trim() || `@${slug}`;
    const url = chUrl.trim() || `https://www.youtube.com/${handle}/videos`;

    const channel: Channel = {
      id,
      name: chName.trim(),
      handle,
      url,
      description: chDesc.trim() || `Ejercicios y recursos vocales del canal ${chName.trim()}.`,
      language: chLang.trim() || 'ES / EN',
      country: chCountry.trim() || undefined,
      accentColor: chColor,
      addedAt: new Date().toISOString().slice(0, 10),
      isBuiltIn: false,
    };

    onAddChannel(channel);
    setVidChannelId(channel.id);
    setBulkChannelId(channel.id);
    setChName('');
    setChHandle('');
    setChUrl('');
    setChCountry('');
    setChDesc('');
    setStatusMsg(`Canal "${channel.name}" creado. Ya puedes añadirle vídeos en la pestaña "Añadir ejercicio" o "Importación masiva".`);
  };

  const handleBulkImport = () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    const created: VocalVideo[] = [];

    for (const line of lines) {
      const [rawUrl, rawTitle, rawDur] = line.split('|').map((s) => s?.trim() ?? '');
      const videoId = extractYouTubeVideoId(rawUrl);
      if (!videoId || !rawTitle) continue;
      const dur = rawDur || '2:00';
      const sec = parseDurationToSeconds(dur);
      const cls = autoClassifyVocalVideo(rawTitle, sec);
      created.push({
        id: `custom-${bulkChannelId}-${videoId}-${Date.now()}-${created.length}`,
        videoId,
        channelId: bulkChannelId,
        orderIndex: created.length,
        title: rawTitle,
        duration: dur,
        durationSeconds: sec,
        views: 0,
        publishedTime: 'Importado',
        categoryId: cls.categoryId,
        secondaryCategories: cls.secondaryCategories,
        format: cls.format,
        voiceType: cls.voiceType,
        level: cls.level,
        tags: cls.tags,
        vocalRange: cls.vocalRange,
        isCustom: true,
      });
    }

    if (created.length === 0) {
      setStatusMsg('No se detectaron líneas válidas. Usa el formato: URL | Título | Duración (ej. 3:15).');
      return;
    }

    onBulkAddVideos(created);
    setBulkText('');
    setStatusMsg(`Se importaron y clasificaron automáticamente ${created.length} vídeos.`);
  };

  const handleDownloadJson = () => {
    const payload = onExportBackup();
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vocalhub-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg('Backup JSON descargado.');
  };

  const handleUploadJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as UserCatalogExport;
        if (!parsed || !Array.isArray(parsed.customChannels) || !Array.isArray(parsed.customVideos)) {
          setStatusMsg('El archivo JSON no tiene el formato de backup de VocalHub.');
          return;
        }
        onImportBackup(parsed);
        setStatusMsg(
          `Importados ${parsed.customChannels.length} canales y ${parsed.customVideos.length} vídeos.`
        );
      } catch {
        setStatusMsg('Error al leer el archivo JSON.');
      }
    };
    reader.readAsText(file);
  };

  const customChannels = channels.filter((c) => !c.isBuiltIn);

  return (
    <div className="overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="Gestionar canales y ejercicios">
      <div className="modal" style={{ maxWidth: 780 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 style={{ margin: 0, fontFamily: 'var(--font-serif)', fontSize: '1.3rem' }}>
              Ampliar biblioteca multi-canal
            </h2>
            <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
              Añade nuevos canales de canto o ejercicios: el clasificador los ubica en las categorías universales.
            </div>
          </div>
          <button className="btn btn-icon" onClick={onClose} aria-label="Cerrar">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <div className="tabs">
            <button
              className={`tab-btn ${tab === 'video' ? 'active' : ''}`}
              onClick={() => {
                setTab('video');
                setStatusMsg('');
              }}
            >
              <PlusCircle size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Añadir ejercicio
            </button>
            <button
              className={`tab-btn ${tab === 'channel' ? 'active' : ''}`}
              onClick={() => {
                setTab('channel');
                setStatusMsg('');
              }}
            >
              <FolderPlus size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Nuevo canal ({channels.length})
            </button>
            <button
              className={`tab-btn ${tab === 'bulk' ? 'active' : ''}`}
              onClick={() => {
                setTab('bulk');
                setStatusMsg('');
              }}
            >
              <Upload size={14} style={{ verticalAlign: '-2px', marginRight: 6 }} />
              Importar / Exportar
            </button>
          </div>

          {statusMsg && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--success-soft)',
                color: 'var(--success)',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <CheckCircle2 size={16} />
              <span>{statusMsg}</span>
            </div>
          )}

          {tab === 'video' && (
            <form onSubmit={handleSubmitVideo} className="form-grid">
              <div className="field">
                <label>Canal</label>
                <select value={vidChannelId} onChange={(e) => setVidChannelId(e.target.value)}>
                  {channels.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.name} ({ch.handle})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>URL o ID de YouTube</label>
                <input
                  type="text"
                  value={vidUrl}
                  onChange={(e) => setVidUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=..."
                  required
                />
              </div>

              {parsedVideoId && (
                <div className="field full" style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
                  <img
                    src={getThumbnailUrl(parsedVideoId)}
                    alt="Vista previa"
                    style={{ width: 112, height: 63, objectFit: 'cover', borderRadius: 8 }}
                  />
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    ID detectado: <code style={{ fontFamily: 'var(--font-mono)' }}>{parsedVideoId}</code>
                  </div>
                </div>
              )}

              <div className="field full">
                <label>Título del ejercicio</label>
                <div style={{ display: 'flex', gap: 8 }}>
                  <input
                    style={{ flex: 1 }}
                    type="text"
                    value={vidTitle}
                    onChange={(e) => setVidTitle(e.target.value)}
                    placeholder="Ej.: 10 Minute Mixed Voice Warm Up for Male Singers"
                    required
                  />
                  <button type="button" className="btn btn-soft" onClick={handleAutoClassify}>
                    <Sparkles size={14} />
                    <span>Auto-clasificar</span>
                  </button>
                </div>
              </div>

              <div className="field">
                <label>Categoría universal</label>
                <select
                  value={vidCategory}
                  onChange={(e) => setVidCategory(e.target.value as CategoryId)}
                >
                  {UNIVERSAL_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.order}. {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Duración (mm:ss)</label>
                <input
                  type="text"
                  value={vidDuration}
                  onChange={(e) => setVidDuration(e.target.value)}
                  placeholder="3:20"
                />
              </div>

              <div className="field">
                <label>Tipo de voz</label>
                <select value={vidVoice} onChange={(e) => setVidVoice(e.target.value as VoiceType)}>
                  {Object.entries(VOICE_TYPE_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Nivel</label>
                <select value={vidLevel} onChange={(e) => setVidLevel(e.target.value as SkillLevel)}>
                  {Object.entries(LEVEL_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Formato</label>
                <select
                  value={vidFormat}
                  onChange={(e) => setVidFormat(e.target.value as ContentFormat)}
                >
                  {Object.entries(FORMAT_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Etiquetas técnicas (separadas por coma)</label>
                <input
                  type="text"
                  value={vidTags}
                  onChange={(e) => setVidTags(e.target.value)}
                  placeholder="Lip Trills / SOVT, Arpegio, Twang"
                />
              </div>

              <div className="field full">
                <label>Notas personales (opcional)</label>
                <input
                  type="text"
                  value={vidNotes}
                  onChange={(e) => setVidNotes(e.target.value)}
                  placeholder="Ej.: Ideal antes de cantar agudos en pasaje"
                />
              </div>

              <div className="field full" style={{ alignItems: 'flex-end' }}>
                <button type="submit" className="btn btn-primary">
                  <PlusCircle size={15} />
                  <span>Guardar ejercicio en el catálogo</span>
                </button>
              </div>
            </form>
          )}

          {tab === 'channel' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <form onSubmit={handleSubmitChannel} className="form-grid">
                <div className="field">
                  <label>Nombre del canal</label>
                  <input
                    type="text"
                    value={chName}
                    onChange={(e) => setChName(e.target.value)}
                    placeholder="Ej.: Jacobs Vocal Academy, Jeff Rolka, Gret Rocha..."
                    required
                  />
                </div>
                <div className="field">
                  <label>Handle de YouTube</label>
                  <input
                    type="text"
                    value={chHandle}
                    onChange={(e) => setChHandle(e.target.value)}
                    placeholder="@JacobsVocalAcademy"
                  />
                </div>
                <div className="field full">
                  <label>URL del canal</label>
                  <input
                    type="url"
                    value={chUrl}
                    onChange={(e) => setChUrl(e.target.value)}
                    placeholder="https://www.youtube.com/@JacobsVocalAcademy/videos"
                  />
                </div>
                <div className="field">
                  <label>Idioma</label>
                  <input
                    type="text"
                    value={chLang}
                    onChange={(e) => setChLang(e.target.value)}
                    placeholder="Español / Inglés"
                  />
                </div>
                <div className="field">
                  <label>País (opcional)</label>
                  <input
                    type="text"
                    value={chCountry}
                    onChange={(e) => setChCountry(e.target.value)}
                    placeholder="España, EE. UU., México..."
                  />
                </div>
                <div className="field full">
                  <label>Descripción / especialidad del canal</label>
                  <input
                    type="text"
                    value={chDesc}
                    onChange={(e) => setChDesc(e.target.value)}
                    placeholder="Ej.: Calentamientos guiados con piano por tesitura y técnica contemporánea."
                  />
                </div>
                <div className="field full">
                  <label>Color identificativo</label>
                  <div style={{ display: 'flex', gap: 8 }}>
                    {CHANNEL_COLORS.map((col) => (
                      <button
                        key={col}
                        type="button"
                        onClick={() => setChColor(col)}
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 999,
                          background: col,
                          border: chColor === col ? '3px solid var(--text)' : '2px solid transparent',
                          cursor: 'pointer',
                        }}
                        aria-label={`Color ${col}`}
                      />
                    ))}
                  </div>
                </div>
                <div className="field full" style={{ alignItems: 'flex-end' }}>
                  <button type="submit" className="btn btn-primary">
                    <FolderPlus size={15} />
                    <span>Crear canal</span>
                  </button>
                </div>
              </form>

              {customChannels.length > 0 && (
                <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
                  <div className="sidebar-section-label" style={{ paddingLeft: 0 }}>
                    Canales añadidos por ti
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {customChannels.map((ch) => (
                      <div
                        key={ch.id}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '10px 12px',
                          borderRadius: 10,
                          border: '1px solid var(--border)',
                          background: 'var(--bg-subtle)',
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span className="channel-dot" style={{ background: ch.accentColor }} />
                          <strong>{ch.name}</strong>
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                            {ch.handle}
                          </span>
                        </div>
                        <button
                          className="btn btn-sm"
                          onClick={() => onDeleteCustomChannel(ch.id)}
                          style={{ color: 'var(--danger)' }}
                        >
                          <Trash2 size={13} />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {tab === 'bulk' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="field">
                <label>Canal destino para importación rápida</label>
                <select value={bulkChannelId} onChange={(e) => setBulkChannelId(e.target.value)}>
                  {channels.map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.name} ({ch.handle})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label>Pega una lista de vídeos (uno por línea: URL | Título | Duración)</label>
                <textarea
                  rows={6}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={`https://www.youtube.com/watch?v=dQw4w9WgXcQ | 10 Minute Lip Trill Warm Up Male | 10:12\nhttps://youtu.be/abcdefghijk | Ejercicio de Respiración Farinelli | 4:30`}
                />
              </div>

              <div>
                <button className="btn btn-primary" onClick={handleBulkImport}>
                  <Sparkles size={15} />
                  <span>Importar y auto-clasificar lista</span>
                </button>
              </div>

              <div
                style={{
                  borderTop: '1px solid var(--border)',
                  paddingTop: 14,
                  display: 'flex',
                  gap: 10,
                  flexWrap: 'wrap',
                  alignItems: 'center',
                }}
              >
                <button className="btn" onClick={handleDownloadJson}>
                  <Download size={15} />
                  <span>Exportar backup JSON</span>
                </button>

                <label className="btn" style={{ cursor: 'pointer' }}>
                  <Upload size={15} />
                  <span>Importar backup JSON</span>
                  <input
                    type="file"
                    accept="application/json"
                    onChange={handleUploadJson}
                    style={{ display: 'none' }}
                  />
                </label>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
