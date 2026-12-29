import { Link, Navigate, useParams } from 'react-router-dom';
import { getOrganById, getOrganBySlug } from '../data/organs.data';
import { getSystemById } from '../data/systems.data';
import {
  IconArrowLeft,
  IconPinLocation,
  IconSpecimen3D,
  OrganGlyph,
} from '../components/icons/AnatomyIcons';

export function OrganDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const organ = getOrganBySlug(slug);

  if (!organ && slug) {
    const byId = getOrganById(slug);
    if (byId && byId.slug !== slug) {
      return <Navigate to={`/organs/${byId.slug}`} replace />;
    }
  }

  if (!organ) {
    return (
      <div className="wrap py-20">
        <div className="max-w-lg border-l-2 border-primary pl-6">
          <h1 className="editorial-title text-2xl font-medium text-ink">
            Data organ tidak ditemukan
          </h1>
          <p className="mt-2 text-sm text-muted">
            Entri organ yang Anda buka tidak tersedia pada pustaka saat ini.
          </p>
          <Link to="/organs" className="btn btn-primary mt-5 text-xs">
            <IconArrowLeft className="h-4 w-4" />
            Kembali ke pustaka organ
          </Link>
        </div>
      </div>
    );
  }

  const has3D = organ.models.male || organ.models.female;

  return (
    <article className="wrap py-10 lg:py-14">
      <Link
        to="/organs"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted transition-colors hover:text-ink"
      >
        <IconArrowLeft className="h-3.5 w-3.5" />
        Kembali ke pustaka organ
      </Link>

      {/* Monograph Header */}
      <header className="mt-6 border-b border-line pb-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex items-start gap-5">
            <OrganGlyph id={organ.id} className="mt-1 hidden h-11 w-11 shrink-0 text-primary sm:block" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                {organ.systems.map((sysId) => {
                  const sys = getSystemById(sysId);
                  return (
                    <span key={sysId} className="tag">
                      {sys?.name ?? sysId}
                    </span>
                  );
                })}
                {has3D ? (
                  <span className="tag-ok">Tersedia model 3D laki-laki dan perempuan</span>
                ) : (
                  <span className="tag-neutral">Referensi literatur</span>
                )}
              </div>

              <h1 className="editorial-title mt-3 text-4xl font-medium text-ink sm:text-[46px]">
                {organ.name}
              </h1>
              <p className="latin mt-1.5 text-lg text-primary">
                {organ.scientificName}{' '}
                <span className="font-sans text-sm not-italic text-muted">
                  ({organ.englishName})
                </span>
              </p>
            </div>
          </div>

          {has3D && (
            <Link
              to={`/explore?organ=${organ.id}`}
              className="btn btn-primary shrink-0 px-5"
            >
              <IconSpecimen3D className="h-4 w-4" />
              Periksa di Explorer 3D
            </Link>
          )}
        </div>

        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-ink-soft">
          {organ.description}
        </p>

        <div className="mt-6 flex max-w-3xl items-start gap-2.5 border-l-2 border-primary pl-4">
          <IconPinLocation className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
          <div>
            <p className="text-xs font-semibold text-ink">Letak anatomis</p>
            <p className="mt-0.5 text-[13px] leading-relaxed text-muted">{organ.location}</p>
          </div>
        </div>
      </header>

      {/* Open Two-Column Monograph Sheet */}
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        <div className="space-y-10 lg:col-span-7">
          <section>
            <h2 className="border-b border-line pb-2.5 font-serif text-2xl font-medium text-ink">
              Struktur anatomi utama
            </h2>
            <div className="divide-y divide-line">
              {organ.structures.map((st, idx) => (
                <div key={idx} className="py-4">
                  <p className="text-[15px] font-semibold text-ink">{st.name}</p>
                  {st.scientificName && (
                    <p className="latin text-[13px] text-primary">{st.scientificName}</p>
                  )}
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{st.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="border-b border-line pb-2.5 font-serif text-2xl font-medium text-ink">
              Mekanisme fisiologis
            </h2>
            <ol className="divide-y divide-line">
              {organ.workingMechanism.map((step, idx) => (
                <li key={idx} className="flex items-start gap-4 py-4">
                  <span className="w-6 shrink-0 font-serif text-lg font-medium text-primary tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="text-[14px] leading-relaxed text-ink-soft">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="space-y-10 lg:col-span-5">
          <section>
            <h2 className="border-b border-line pb-2.5 font-serif text-2xl font-medium text-ink">
              Fungsi fisiologis
            </h2>
            <ul className="mt-4 space-y-3">
              {organ.functions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-line pb-2.5 font-serif text-2xl font-medium text-ink">
              Hubungan dengan organ lain
            </h2>
            <div className="divide-y divide-line">
              {organ.organRelationships.map((rel, idx) => {
                const targetOrgan = getOrganById(rel.organId);
                return (
                  <div key={idx} className="py-3.5">
                    {targetOrgan ? (
                      <Link
                        to={`/organs/${targetOrgan.slug}`}
                        className="text-[13px] font-semibold text-primary hover:underline"
                      >
                        {rel.organName}{' '}
                        <span className="latin font-normal">({targetOrgan.scientificName})</span>
                      </Link>
                    ) : (
                      <p className="text-[13px] font-semibold text-ink">{rel.organName}</p>
                    )}
                    <p className="mt-1 text-xs leading-relaxed text-muted">{rel.relation}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="border-l-2 border-ok bg-surface p-5">
            <h2 className="font-sans text-xs font-semibold text-ok">
              Catatan ilmiah dan edukasi
            </h2>
            <ul className="mt-3 space-y-2.5">
              {organ.clinicalOrEducationalFacts.map((fact, idx) => (
                <li key={idx} className="text-[13px] leading-relaxed text-ink-soft">
                  {fact}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="border-b border-line pb-2 font-sans text-xs font-semibold text-ink">
              Referensi ilmiah
            </h2>
            <ul className="mt-3 space-y-2.5">
              {organ.references.map((ref, idx) => (
                <li key={idx} className="text-xs text-muted">
                  <p className="font-medium text-ink">{ref.title}</p>
                  <p>
                    {ref.authorsOrSource}, {ref.editionOrYear}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
