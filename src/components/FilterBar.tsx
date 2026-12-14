import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import type {
  ContentFormat,
  DurationBucket,
  FilterState,
  SkillLevel,
  SortOption,
  VoiceType,
} from '../types/vocal';

interface FilterBarProps {
  filters: FilterState;
  availableTags: { tag: string; count: number }[];
  onChange: (patch: Partial<FilterState>) => void;
  onReset: () => void;
  hasActiveFilters: boolean;
}

const VOICE_OPTIONS: { value: VoiceType | 'any'; label: string }[] = [
  { value: 'any', label: 'Todas' },
  { value: 'female', label: 'Femenina' },
  { value: 'male', label: 'Masculina' },
  { value: 'all', label: 'Neutra / General' },
  { value: 'kids', label: 'Niños / Inicio' },
];

const FORMAT_OPTIONS: { value: ContentFormat | 'all'; label: string }[] = [
  { value: 'all', label: 'Todos los formatos' },
  { value: 'exercise', label: 'Ejercicios' },
  { value: 'routine', label: 'Rutinas completas' },
  { value: 'theory_ear', label: 'Oído y Teoría' },
  { value: 'tip_tool', label: 'Consejos y Tools' },
  { value: 'repertoire', label: 'Repertorio' },
];

const DURATION_OPTIONS: { value: DurationBucket; label: string }[] = [
  { value: 'all', label: 'Cualquier duración' },
  { value: 'express', label: '< 2 min' },
  { value: 'short', label: '2–5 min' },
  { value: 'medium', label: '5–12 min' },
  { value: 'long', label: '> 12 min' },
];

const LEVEL_OPTIONS: { value: SkillLevel | 'any'; label: string }[] = [
  { value: 'any', label: 'Cualquier nivel' },
  { value: 'beginner', label: 'Principiante' },
  { value: 'intermediate', label: 'Intermedio' },
  { value: 'advanced', label: 'Avanzado' },
];

export function FilterBar({
  filters,
  availableTags,
  onChange,
  onReset,
  hasActiveFilters,
}: FilterBarProps) {
  return (
    <section className="filter-bar" aria-label="Filtros de ejercicios">
      <div className="filter-row">
        <div className="filter-group">
          <span className="filter-label">
            <SlidersHorizontal size={12} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Voz:
          </span>
          {VOICE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              className={`chip ${filters.voiceType === opt.value ? 'active' : ''}`}
              onClick={() => onChange({ voiceType: opt.value })}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="filter-group" style={{ marginLeft: 'auto' }}>
          <select
            className="select-control"
            value={filters.format}
            onChange={(e) => onChange({ format: e.target.value as ContentFormat | 'all' })}
            aria-label="Filtrar por formato"
          >
            {FORMAT_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={filters.level}
            onChange={(e) => onChange({ level: e.target.value as SkillLevel | 'any' })}
            aria-label="Filtrar por nivel"
          >
            {LEVEL_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={filters.durationBucket}
            onChange={(e) => onChange({ durationBucket: e.target.value as DurationBucket })}
            aria-label="Filtrar por duración"
          >
            {DURATION_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>

          <select
            className="select-control"
            value={filters.sort}
            onChange={(e) => onChange({ sort: e.target.value as SortOption })}
            aria-label="Ordenar ejercicios"
          >
            <option value="pedagogical">Orden pedagógico</option>
            <option value="popular">Más populares</option>
            <option value="recent">Más recientes</option>
            <option value="duration-asc">Más cortos primero</option>
            <option value="duration-desc">Más largos primero</option>
          </select>

          {hasActiveFilters && (
            <button className="btn btn-sm" onClick={onReset} title="Restablecer filtros">
              <RotateCcw size={13} />
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </div>

      {availableTags.length > 0 && (
        <div className="filter-row" style={{ gap: 6 }}>
          <span className="filter-label">Técnica:</span>
          {filters.tag && (
            <button className="chip active" onClick={() => onChange({ tag: '' })}>
              {filters.tag} ×
            </button>
          )}
          {availableTags
            .filter((t) => t.tag !== filters.tag)
            .slice(0, 12)
            .map(({ tag, count }) => (
              <button
                key={tag}
                className="chip"
                onClick={() => onChange({ tag })}
                style={{ fontSize: '0.74rem', padding: '4px 9px' }}
              >
                {tag}{' '}
                <span style={{ opacity: 0.65, fontFamily: 'var(--font-mono)' }}>{count}</span>
              </button>
            ))}
        </div>
      )}
    </section>
  );
}
