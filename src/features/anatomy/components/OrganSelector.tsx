import { INTERACTIVE_3D_ORGANS } from '../../../data/organs.data';
import { BODY_SYSTEMS_DATA } from '../../../data/systems.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import { LayerControls } from './LayerControls';
import {
  IconAnatomyBody,
  IconChevronRight,
  IconFilterLines,
  IconVisibilityOff,
  IconVisibilityOn,
  OrganGlyph,
} from '../../../components/icons/AnatomyIcons';
import type { BodySystemId } from '../types/anatomy.types';

const EXPLORER_POC_SYSTEMS = BODY_SYSTEMS_DATA.filter((s) => s.has3DPoCModels);

export function OrganSelector() {
  const selectedGender = useAnatomyStore((s) => s.selectedGender);
  const selectedSystem = useAnatomyStore((s) => s.selectedSystem);
  const selectedOrgan = useAnatomyStore((s) => s.selectedOrgan);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);

  const setSelectedGender = useAnatomyStore((s) => s.setSelectedGender);
  const setSelectedSystem = useAnatomyStore((s) => s.setSelectedSystem);
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const toggleOrganVisibility = useAnatomyStore((s) => s.toggleOrganVisibility);

  const availableOrgans = INTERACTIVE_3D_ORGANS.filter((organ) => {
    const genderMatch = organ.models[selectedGender];
    const systemMatch = selectedSystem === 'all' || organ.systems.includes(selectedSystem);
    return genderMatch && systemMatch;
  });

  return (
    <div className="flex h-full flex-col gap-4 overflow-y-auto p-4">
      {/* 1. Body Gender Selection */}
      <section aria-labelledby="gender-heading">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconAnatomyBody className="h-4 w-4 text-primary" />
          <h2 id="gender-heading">Model Tubuh Manusia</h2>
        </div>
        <div
          role="group"
          aria-label="Pilih model tubuh"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-tile p-1"
        >
          {(
            [
              { id: 'male', label: 'Laki-laki' },
              { id: 'female', label: 'Perempuan' },
            ] as const
          ).map((g) => {
            const active = selectedGender === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGender(g.id)}
                aria-pressed={active}
                className={`flex min-h-9 items-center justify-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-all ${
                  active ? 'bg-primary text-white shadow-xs' : 'text-ink hover:bg-surface/80'
                }`}
              >
                <IconAnatomyBody className="h-3.5 w-3.5" />
                {g.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Layer Controls */}
      <LayerControls />

      {/* 3. Body Systems Filter */}
      <section aria-labelledby="system-filter-heading">
        <div className="mb-2 flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconFilterLines className="h-4 w-4 text-primary" />
          <h2 id="system-filter-heading">Filter Sistem Organ</h2>
        </div>
        <select
          aria-label="Filter berdasarkan sistem organ"
          value={selectedSystem}
          onChange={(e) => setSelectedSystem(e.target.value as BodySystemId | 'all')}
          className="field min-h-9 text-xs font-semibold"
        >
          <option value="all">Semua Sistem Aktif (3D)</option>
          {EXPLORER_POC_SYSTEMS.map((sys) => (
            <option key={sys.id} value={sys.id}>
              {sys.name}
            </option>
          ))}
        </select>
      </section>

      {/* 4. Interactive Organ List */}
      <section aria-labelledby="organ-list-heading" className="flex-1">
        <div className="mb-2 flex items-center justify-between">
          <h2 id="organ-list-heading" className="text-xs font-bold text-ink">
            Daftar Organ 3D ({availableOrgans.length})
          </h2>
          <span className="text-[11px] text-muted">Klik untuk fokus</span>
        </div>

        <div className="space-y-2">
          {availableOrgans.map((organ) => {
            const isSelected = selectedOrgan === organ.id;
            const isHidden = hiddenOrgans.includes(organ.id);

            return (
              <div
                key={organ.id}
                className={`flex items-center justify-between rounded-xl px-3 py-2 transition-colors ${
                  isSelected
                    ? 'bg-primary text-white shadow-xs'
                    : 'border border-line/70 bg-tile text-ink hover:bg-primary-wash'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectOrgan(organ.id, null, true)}
                  aria-pressed={isSelected}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                      isSelected ? 'bg-white/20 text-white' : 'bg-surface text-primary'
                    }`}
                  >
                    <OrganGlyph id={organ.id} className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`truncate text-xs font-bold ${
                          isSelected ? 'text-white' : 'text-ink'
                        } ${isHidden ? 'line-through opacity-60' : ''}`}
                      >
                        {organ.name}
                      </span>
                      {organ.animations.length > 0 && (
                        <span
                          className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-ok-wash text-ok'
                          }`}
                        >
                          Animasi
                        </span>
                      )}
                    </div>
                    <p
                      className={`latin truncate text-[10px] ${
                        isSelected ? 'text-white/85' : 'text-muted'
                      }`}
                    >
                      {organ.scientificName}
                    </p>
                  </div>
                </button>

                <div className="ml-2 flex shrink-0 items-center gap-1">
                  <button
                    type="button"
                    onClick={() => toggleOrganVisibility(organ.id)}
                    aria-label={
                      isHidden
                        ? `Tampilkan organ ${organ.name}`
                        : `Sembunyikan organ ${organ.name}`
                    }
                    title={isHidden ? 'Tampilkan organ' : 'Sembunyikan organ'}
                    className={`inline-flex h-7 w-7 items-center justify-center rounded-lg transition-colors ${
                      isSelected
                        ? 'bg-white/15 text-white hover:bg-white/25'
                        : isHidden
                          ? 'bg-surface text-muted hover:text-ink'
                          : 'bg-surface text-primary hover:bg-primary-wash'
                    }`}
                  >
                    {isHidden ? (
                      <IconVisibilityOff className="h-3.5 w-3.5" />
                    ) : (
                      <IconVisibilityOn className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <IconChevronRight
                    className={`h-3.5 w-3.5 ${isSelected ? 'text-white/80' : 'text-muted'}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
