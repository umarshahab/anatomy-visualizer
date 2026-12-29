import { INTERACTIVE_3D_ORGANS } from '../../../data/organs.data';
import { BODY_SYSTEMS_DATA } from '../../../data/systems.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import { LayerControls } from './LayerControls';
import { AtlasSelect } from '../../../components/ui/AtlasSelect';
import {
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
    <div className="flex h-full flex-col overflow-y-auto bg-surface">
      {/* 1. Model selector */}
      <section aria-labelledby="gender-heading" className="border-b border-line px-4 py-4">
        <h2 id="gender-heading" className="mb-2.5 font-sans text-xs font-semibold text-ink">
          Model tubuh
        </h2>
        <div
          role="group"
          aria-label="Pilih model tubuh"
          className="grid grid-cols-2 border border-line"
        >
          {(
            [
              { id: 'male', label: 'Laki-laki' },
              { id: 'female', label: 'Perempuan' },
            ] as const
          ).map((g, idx) => {
            const active = selectedGender === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setSelectedGender(g.id)}
                aria-pressed={active}
                className={`min-h-8.5 px-3 text-xs font-medium transition-colors ${
                  idx === 1 ? 'border-l border-line' : ''
                } ${
                  active ? 'bg-ink text-white' : 'bg-surface text-muted hover:bg-tile hover:text-ink'
                }`}
              >
                {g.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. Dissection layers */}
      <LayerControls />

      {/* 3. System filter */}
      <section aria-labelledby="system-filter-heading" className="border-b border-line px-4 py-4">
        <label
          id="system-filter-heading"
          htmlFor="system-filter-select"
          className="mb-2 block text-xs font-semibold text-ink"
        >
          Filter sistem organ
        </label>
        <AtlasSelect
          id="system-filter-select"
          ariaLabel="Filter berdasarkan sistem organ"
          value={selectedSystem}
          onChange={(val) => setSelectedSystem(val as BodySystemId | 'all')}
          size="sm"
          options={[
            { value: 'all', label: 'Semua sistem aktif (3D)' },
            ...EXPLORER_POC_SYSTEMS.map((sys) => ({ value: sys.id, label: sys.name })),
          ]}
        />
      </section>

      {/* 4. Specimen ledger list */}
      <section aria-labelledby="organ-list-heading" className="flex-1 py-4">
        <div className="mb-2 flex items-baseline justify-between px-4">
          <h2 id="organ-list-heading" className="font-sans text-xs font-semibold text-ink">
            Indeks organ 3D
          </h2>
          <span className="text-[11px] text-muted tabular-nums">
            {availableOrgans.length} organ
          </span>
        </div>

        <div className="divide-y divide-line border-t border-b border-line">
          {availableOrgans.map((organ) => {
            const isSelected = selectedOrgan === organ.id;
            const isHidden = hiddenOrgans.includes(organ.id);

            return (
              <div
                key={organ.id}
                className={`flex items-center justify-between border-l-2 py-2.5 pr-3 pl-3.5 transition-colors ${
                  isSelected
                    ? 'border-l-primary bg-primary-wash/55'
                    : 'border-l-transparent hover:bg-tile'
                }`}
              >
                <button
                  type="button"
                  onClick={() => selectOrgan(organ.id, null, true)}
                  aria-pressed={isSelected}
                  className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                >
                  <OrganGlyph
                    id={organ.id}
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-primary' : 'text-muted'
                    }`}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`truncate text-[13px] ${
                          isSelected ? 'font-semibold text-ink' : 'font-medium text-ink-soft'
                        } ${isHidden ? 'line-through opacity-50' : ''}`}
                      >
                        {organ.name}
                      </span>
                      {organ.animations.length > 0 && (
                        <span
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-ok"
                          title="Memiliki animasi fisiologis"
                          aria-label="Memiliki animasi fisiologis"
                        />
                      )}
                    </div>
                    <p className="latin truncate text-[12px] leading-tight text-muted">
                      {organ.scientificName}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => toggleOrganVisibility(organ.id)}
                  aria-label={
                    isHidden
                      ? `Tampilkan organ ${organ.name}`
                      : `Sembunyikan organ ${organ.name}`
                  }
                  title={isHidden ? 'Tampilkan organ' : 'Sembunyikan organ'}
                  className={`ml-2 inline-flex h-7 w-7 shrink-0 items-center justify-center transition-colors ${
                    isHidden
                      ? 'text-muted/60 hover:text-ink'
                      : 'text-ink-soft hover:text-primary'
                  }`}
                >
                  {isHidden ? (
                    <IconVisibilityOff className="h-3.5 w-3.5" />
                  ) : (
                    <IconVisibilityOn className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
