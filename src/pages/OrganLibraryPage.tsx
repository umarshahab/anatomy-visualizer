import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ORGANS_DATA } from '../data/organs.data';
import { BODY_SYSTEMS_DATA, getSystemById } from '../data/systems.data';
import { PageHeader } from '../components/layout/PageHeader';
import {
  IconArrowRight,
  IconFilterLines,
  IconPulseWave,
  IconSearchLens,
  IconSpecimen3D,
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
    <div className="wrap py-6 lg:py-8">
      <PageHeader
        eyebrow="Pustaka Anatomi Manusia"
        title="Organ Library"
        lead="Telusuri direktori organ tubuh manusia lengkap dengan nama ilmiah Latin, fungsi fisiologis, struktur anatomi, dan akses langsung ke visualisasi 3D interaktif."
      >
        <form
          role="search"
          aria-label="Cari dan saring organ"
          onSubmit={(e) => e.preventDefault()}
          className="mt-6 grid gap-3 md:grid-cols-12"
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
              placeholder="Cari nama organ (Indonesia, Latin, atau Inggris)..."
              className="field pl-10 text-xs font-medium"
            />
          </div>

          <div className="relative md:col-span-4">
            <label htmlFor="filter-sistem" className="sr-only">
              Filter sistem organ
            </label>
            <IconFilterLines className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-muted" />
            <select
              id="filter-sistem"
              value={selectedSystem}
              onChange={(e) => setSelectedSystem(e.target.value as BodySystemId | 'all')}
              className="field pl-10 text-xs font-semibold"
            >
              <option value="all">Semua Sistem Organ</option>
              {BODY_SYSTEMS_DATA.map((sys) => (
                <option key={sys.id} value={sys.id}>
                  {sys.name}
                </option>
              ))}
            </select>
          </div>

          <div className="md:col-span-2">
            <label htmlFor="filter-3d" className="sr-only">
              Filter ketersediaan model 3D
            </label>
            <select
              id="filter-3d"
              value={availabilityFilter}
              onChange={(e) => setAvailabilityFilter(e.target.value as 'all' | '3d_ready')}
              className="field text-xs font-semibold"
            >
              <option value="all">Semua Entri</option>
              <option value="3d_ready">Tersedia 3D</option>
            </select>
          </div>
        </form>
      </PageHeader>

      <div
        className="mt-5 flex items-center justify-between text-xs text-muted"
        aria-live="polite"
      >
        <p>
          Menampilkan <strong className="text-ink">{filteredOrgans.length}</strong> dari{' '}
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
            className="font-semibold text-primary hover:underline"
          >
            Reset Filter
          </button>
        )}
      </div>

      {filteredOrgans.length === 0 ? (
        <div className="card mt-5 p-10 text-center">
          <p className="text-sm font-bold text-ink">
            Tidak ditemukan organ yang sesuai dengan pencarian Anda.
          </p>
          <p className="mt-1 text-xs text-muted">
            Coba gunakan kata kunci lain atau ubah filter sistem organ.
          </p>
        </div>
      ) : (
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredOrgans.map((organ) => {
            const has3D = organ.models.male || organ.models.female;

            return (
              <li key={organ.id}>
                <article className="card flex h-full flex-col justify-between p-5 transition-colors hover:border-primary/40">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-wash text-primary">
                        <OrganGlyph id={organ.id} className="h-5 w-5" />
                      </div>

                      {has3D ? (
                        <span className="tag">
                          <IconSpecimen3D className="h-3 w-3" />
                          Model 3D Interaktif
                        </span>
                      ) : (
                        <span className="tag-neutral">Referensi Pustaka</span>
                      )}
                    </div>

                    <h2 className="mt-4 text-lg font-extrabold text-ink">{organ.name}</h2>
                    <p className="latin text-xs text-primary">
                      {organ.scientificName}{' '}
                      <span className="font-sans not-italic text-muted">
                        • {organ.englishName}
                      </span>
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {organ.systems.map((sysId) => {
                        const sys = getSystemById(sysId);
                        return (
                          <span
                            key={sysId}
                            className="rounded-lg bg-tile px-2 py-0.5 text-[10px] font-semibold text-ink"
                          >
                            {sys?.name ?? sysId}
                          </span>
                        );
                      })}
                      {organ.animations.length > 0 && (
                        <span className="tag-ok">
                          <IconPulseWave className="h-3 w-3" />
                          Animasi {organ.animations[0]}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-xs leading-relaxed text-muted">
                      {organ.shortSummary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-line pt-4">
                    <Link to={`/organs/${organ.slug}`} className="btn btn-primary btn-sm flex-1">
                      Detail Organ
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    {has3D && (
                      <Link
                        to={`/explore?organ=${organ.id}`}
                        className="btn btn-soft btn-sm"
                        aria-label={`Lihat ${organ.name} di 3D Explorer`}
                      >
                        3D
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
