import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ORGANS_DATA } from '../data/organs.data';
import { BODY_SYSTEMS_DATA, getSystemById } from '../data/systems.data';
import { PageHeader } from '../components/layout/PageHeader';
import { AtlasSelect } from '../components/ui/AtlasSelect';
import {
  IconArrowRight,
  IconFilterLines,
  IconSearchLens,
  OrganGlyph,
} from '../components/icons/AnatomyIcons';
import type { BodySystemId } from '../features/anatomy/types/anatomy.types';

export function OrganLibraryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSystem, setSelectedSystem] = useState<BodySystemId | 'all'>('all');
  const [availabilityFilter, setAvailabilityFilter] = useState<'all' | '3d_ready'>('all');

  const filteredOrgans = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return ORGANS_DATA.filter((organ) => {
      const matchesSearch =
        query.length === 0 ||
        organ.name.toLowerCase().includes(query) ||
        organ.scientificName.toLowerCase().includes(query) ||
        organ.englishName.toLowerCase().includes(query) ||
        organ.shortSummary.toLowerCase().includes(query);

      const matchesSystem = selectedSystem === 'all' || organ.systems.includes(selectedSystem);

      const has3D = organ.models.male || organ.models.female;
      const matchesAvailability =
        availabilityFilter === 'all' || (availabilityFilter === '3d_ready' && has3D);

      return matchesSearch && matchesSystem && matchesAvailability;
    });
  }, [searchQuery, selectedSystem, availabilityFilter]);

  const hasActiveFilter =
    searchQuery !== '' || selectedSystem !== 'all' || availabilityFilter !== 'all';

  return (
    <div className="wrap py-10 lg:py-14">
      <PageHeader
        eyebrow="Direktori anatomi"
        title="Pustaka organ manusia"
        lead="Telusuri entri organ tubuh manusia lengkap dengan nomenklatur Latin, fungsi fisiologis, struktur utama, serta tautan langsung menuju inspeksi 3D."
      >
        <form
          role="search"
          aria-label="Cari dan saring organ"
          onSubmit={(e) => e.preventDefault()}
          className="mt-7 grid gap-3 md:grid-cols-12"
        >
          <div className="relative md:col-span-6">
            <label htmlFor="cari-organ" className="sr-only">
              Cari organ anatomi
            </label>
            <IconSearchLens className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              id="cari-organ"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama organ (Indonesia, Latin, atau Inggris)"
              className="field pl-10 text-[13px]"
            />
          </div>

          <div className="md:col-span-4">
            <label htmlFor="filter-sistem" className="sr-only">
              Filter sistem organ
            </label>
            <AtlasSelect
              id="filter-sistem"
              ariaLabel="Filter sistem organ"
              value={selectedSystem}
              onChange={(val) => setSelectedSystem(val as BodySystemId | 'all')}
              leadingIcon={<IconFilterLines className="h-4 w-4 text-muted" />}
              options={[
                { value: 'all', label: 'Semua sistem organ' },
                ...BODY_SYSTEMS_DATA.map((sys) => ({ value: sys.id, label: sys.name })),
              ]}
            />
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-3d" className="sr-only">
              Filter ketersediaan model 3D
            </label>
            <AtlasSelect
              id="filter-3d"
              ariaLabel="Filter ketersediaan model 3D"
              value={availabilityFilter}
              onChange={(val) => setAvailabilityFilter(val as 'all' | '3d_ready')}
              options={[
                { value: 'all', label: 'Semua entri' },
                { value: '3d_ready', label: 'Tersedia 3D' },
              ]}
            />
          </div>
        </form>
      </PageHeader>

      <div
        className="mt-5 flex items-center justify-between text-xs text-muted"
        aria-live="polite"
      >
        <p className="tabular-nums">
          Menampilkan <strong className="font-semibold text-ink">{filteredOrgans.length}</strong> dari{' '}
          {ORGANS_DATA.length} organ terdaftar
        </p>
        {hasActiveFilter && (
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedSystem('all');
              setAvailabilityFilter('all');
            }}
            className="font-medium text-primary hover:underline"
          >
            Hapus filter
          </button>
        )}
      </div>

      {filteredOrgans.length === 0 ? (
        <div className="mt-6 border border-line bg-surface p-12 text-center">
          <p className="font-serif text-lg font-medium text-ink">
            Tidak ada organ yang cocok dengan pencarian Anda.
          </p>
          <p className="mt-1.5 text-xs text-muted">
            Gunakan kata kunci lain atau kembalikan filter sistem organ ke semula.
          </p>
        </div>
      ) : (
        <ul className="mt-5 grid border-t border-l border-line bg-surface sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredOrgans.map((organ) => {
            const has3D = organ.models.male || organ.models.female;

            return (
              <li key={organ.id} className="border-r border-b border-line">
                <article className="flex h-full flex-col justify-between p-6 transition-colors hover:bg-tile/70">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <OrganGlyph id={organ.id} className="h-6 w-6 text-primary" />
                      {has3D ? (
                        <span className="text-[11px] font-medium text-ok">Model 3D aktif</span>
                      ) : (
                        <span className="text-[11px] text-muted">Referensi teks</span>
                      )}
                    </div>

                    <h2 className="mt-4 font-serif text-[22px] leading-tight font-medium text-ink">
                      {organ.name}
                    </h2>
                    <p className="latin mt-0.5 text-[13px] text-primary">
                      {organ.scientificName}{' '}
                      <span className="font-sans text-xs not-italic text-muted">
                        ({organ.englishName})
                      </span>
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {organ.systems.map((sysId) => {
                        const sys = getSystemById(sysId);
                        return (
                          <span key={sysId} className="tag-neutral">
                            {sys?.name ?? sysId}
                          </span>
                        );
                      })}
                      {organ.animations.length > 0 && (
                        <span className="tag-ok">
                          Animasi {organ.animations[0] === 'Heartbeat' ? 'detak' : 'napas'}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-[13px] leading-relaxed text-muted">
                      {organ.shortSummary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-line pt-4 text-xs">
                    <Link
                      to={`/organs/${organ.slug}`}
                      className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-primary"
                    >
                      Baca detail
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {has3D && (
                      <Link
                        to={`/explore?organ=${organ.id}`}
                        className="border border-line px-2.5 py-1 font-medium text-primary transition-colors hover:border-primary hover:bg-primary hover:text-white"
                        aria-label={`Lihat ${organ.name} di Explorer 3D`}
                      >
                        Buka 3D
                      </Link>
                    )}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
