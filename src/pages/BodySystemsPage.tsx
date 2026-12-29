import { Link } from 'react-router-dom';
import { BODY_SYSTEMS_DATA } from '../data/systems.data';
import { PageHeader } from '../components/layout/PageHeader';
import {
  IconArrowRight,
  IconSpecimen3D,
  SystemGlyph,
} from '../components/icons/AnatomyIcons';

export function BodySystemsPage() {
  return (
    <div className="wrap py-10 lg:py-14">
      <PageHeader
        eyebrow="Klasifikasi anatomi sistemik"
        title="Dua belas sistem organ manusia"
        lead="Tubuh manusia bekerja melalui dua belas sistem yang saling terkait menjaga homeostasis. Sejumlah organ seperti pankreas dan otak menjalankan peran lintas sistem secara bersamaan."
      />

      <div className="mt-8 grid border-t border-l border-line bg-surface lg:grid-cols-2 xl:grid-cols-3">
        {BODY_SYSTEMS_DATA.map((system) => (
          <article
            id={system.id}
            key={system.id}
            className="flex scroll-mt-20 flex-col justify-between border-r border-b border-line p-7 transition-colors hover:bg-tile/55"
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <span className="font-serif text-3xl leading-none font-normal text-primary tabular-nums">
                  {String(system.number).padStart(2, '0')}
                </span>
                {system.has3DPoCModels ? (
                  <span className="text-[11px] font-medium text-ok">Model 3D aktif</span>
                ) : (
                  <span className="text-[11px] text-muted">Kurikulum teks</span>
                )}
              </div>

              <div className="mt-4 flex items-center gap-2.5">
                <SystemGlyph id={system.id} className="h-5 w-5 shrink-0 text-ink" />
                <h2 className="font-serif text-[22px] leading-tight font-medium text-ink">
                  {system.name}
                </h2>
              </div>
              <p className="latin mt-0.5 text-[13px] text-primary">
                {system.scientificName}{' '}
                <span className="font-sans text-xs not-italic text-muted">
                  ({system.englishName})
                </span>
              </p>

              <p className="mt-4 text-[13px] leading-relaxed text-ink-soft lg:min-h-[5.25rem]">
                {system.overview}
              </p>

              <div className="mt-5 border-t border-line pt-4">
                <h3 className="text-xs font-semibold text-ink">Fungsi utama</h3>
                <ul className="mt-2 space-y-1.5">
                  {system.mainFunctions.map((fn, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-muted"
                    >
                      <span className="mt-1.5 h-1 w-1 shrink-0 bg-primary" />
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <h3 className="text-xs font-semibold text-ink">Organ penyusun</h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {system.keyOrgans.map((org, idx) =>
                    org.organSlug ? (
                      <Link
                        key={idx}
                        to={`/organs/${org.organSlug}`}
                        className="inline-flex items-center gap-1.5 border border-line bg-surface px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink"
                      >
                        {org.name}
                        {org.has3DModel && (
                          <span className="h-1.5 w-1.5 rounded-full bg-ok" title="Tersedia 3D" />
                        )}
                      </Link>
                    ) : (
                      <span
                        key={idx}
                        className="inline-flex items-center border border-line/70 bg-tile px-2.5 py-1 text-xs text-muted"
                      >
                        {org.name}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mt-5 border-l-2 border-line-strong pl-3.5">
                <p className="text-[11px] font-semibold text-ink">Keterkaitan lintas sistem</p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {system.interSystemRelationships}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-line pt-4">
              {system.has3DPoCModels ? (
                <Link
                  to={`/explore?system=${system.id}`}
                  className="btn btn-primary btn-sm px-4"
                >
                  <IconSpecimen3D className="h-3.5 w-3.5" />
                  Eksplorasi di Explorer 3D
                </Link>
              ) : (
                <Link
                  to="/organs"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-primary"
                >
                  Lihat entri di pustaka organ
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
