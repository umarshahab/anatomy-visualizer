import { Link } from 'react-router-dom';
import { BODY_SYSTEMS_DATA } from '../data/systems.data';
import { PageHeader } from '../components/layout/PageHeader';
import {
  IconArrowRight,
  IconCheck,
  IconLayerSlice,
  IconRelationLink,
  IconSpecimen3D,
  SystemGlyph,
} from '../components/icons/AnatomyIcons';

export function BodySystemsPage() {
  return (
    <div className="wrap py-6 lg:py-8">
      <PageHeader
        eyebrow="12 Sistem Organ Utama Manusia"
        title="Body Systems Architecture"
        lead="Tubuh manusia tersusun atas 12 sistem organ yang saling bergantung menjaga homeostasis kehidupan. Beberapa organ seperti Pankreas (Pencernaan & Endokrin) serta Otak (Saraf & Sensorik) berperan lintas sistem."
      />

      <div className="mt-6 grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {BODY_SYSTEMS_DATA.map((system) => (
          <article
            id={system.id}
            key={system.id}
            className="card-lg flex scroll-mt-24 flex-col justify-between p-6 transition-colors hover:border-primary/40"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-wash text-primary">
                    <SystemGlyph id={system.id} className="h-5 w-5" />
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[11px] font-bold text-primary tabular-nums">
                        {String(system.number).padStart(2, '0')}
                      </span>
                      <h2 className="text-base font-extrabold text-ink">{system.name}</h2>
                    </div>
                    <p className="latin text-[11px] text-primary">
                      {system.scientificName} • {system.englishName}
                    </p>
                  </div>
                </div>

                {system.has3DPoCModels ? (
                  <span className="tag">
                    <IconSpecimen3D className="h-3 w-3" />
                    Model 3D Tersedia
                  </span>
                ) : (
                  <span className="tag-neutral">Kurikulum Fase 6</span>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-ink">{system.overview}</p>

              <div className="mt-4">
                <h3 className="text-xs font-bold tracking-wide text-ink uppercase">Fungsi Utama</h3>
                <ul className="mt-2 space-y-1.5">
                  {system.mainFunctions.map((fn, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-muted"
                    >
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4">
                <h3 className="flex items-center gap-1.5 text-xs font-bold tracking-wide text-ink uppercase">
                  <IconLayerSlice className="h-3.5 w-3.5 text-primary" />
                  Organ Penyusun
                </h3>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {system.keyOrgans.map((org, idx) =>
                    org.organSlug ? (
                      <Link
                        key={idx}
                        to={`/organs/${org.organSlug}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-primary/25 bg-primary-wash/70 px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary-wash"
                      >
                        {org.name}
                        {org.has3DModel && (
                          <span className="rounded bg-primary px-1 text-[9px] text-white">3D</span>
                        )}
                      </Link>
                    ) : (
                      <span
                        key={idx}
                        className="inline-flex items-center rounded-lg border border-line bg-tile px-2.5 py-1 text-xs font-medium text-muted"
                      >
                        {org.name}
                      </span>
                    )
                  )}
                </div>
              </div>

              <div className="mini-tile mt-4 p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-ink uppercase">
                  <IconRelationLink className="h-3.5 w-3.5 text-primary" />
                  Hubungan Antarorgan &amp; Sistem
                </div>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {system.interSystemRelationships}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
              {system.has3DPoCModels ? (
                <Link
                  to={`/explore?system=${system.id}`}
                  className="btn btn-primary btn-sm px-4 text-xs font-bold"
                >
                  <IconSpecimen3D className="h-3.5 w-3.5" />
                  Eksplorasi Sistem di 3D Explorer
                </Link>
              ) : (
                <Link
                  to="/organs"
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  Lihat Referensi di Pustaka Organ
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
