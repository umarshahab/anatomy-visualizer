import { Link, useParams } from 'react-router-dom';
import { getOrganById, getOrganBySlug } from '../data/organs.data';
import { getSystemById } from '../data/systems.data';
import {
  IconArrowLeft,
  IconClinicalBook,
  IconInfoNote,
  IconLayerSlice,
  IconPinLocation,
  IconPulseWave,
  IconRelationLink,
  IconSpecimen3D,
  OrganGlyph,
} from '../components/icons/AnatomyIcons';

export function OrganDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const organ = getOrganBySlug(slug);

  if (!organ) {
    return (
      <div className="wrap py-16 text-center">
        <div className="card-lg mx-auto max-w-xl p-10">
          <h1 className="text-xl font-extrabold text-ink">Data Organ Tidak Ditemukan</h1>
          <p className="mt-2 text-xs text-muted">
            Halaman organ yang Anda cari tidak terdaftar dalam pustaka anatomi saat ini.
          </p>
          <Link to="/organs" className="btn btn-primary mt-5 text-xs">
            <IconArrowLeft className="h-4 w-4" />
            Kembali ke Pustaka Organ
          </Link>
        </div>
      </div>
    );
  }

  const has3D = organ.models.male || organ.models.female;

  return (
    <article className="wrap py-6 lg:py-8">
      <Link
        to="/organs"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
      >
        <IconArrowLeft className="h-4 w-4" />
        Kembali ke Organ Library
      </Link>

      {/* Main Header Card */}
      <header className="card-lg mt-4 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-wash text-primary sm:flex">
              <OrganGlyph id={organ.id} className="h-8 w-8" />
            </div>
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
                  <span className="tag-ok">
                    <IconSpecimen3D className="h-3.5 w-3.5" />
                    Tersedia di 3D Explorer (Laki-laki &amp; Perempuan)
                  </span>
                ) : (
                  <span className="tag-neutral">
                    Entri Pustaka (Model 3D pada Ekspansi Fase 6)
                  </span>
                )}
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">
                {organ.name}
              </h1>
              <p className="latin mt-1 text-sm text-primary">
                {organ.scientificName}{' '}
                <span className="font-sans not-italic text-muted">({organ.englishName})</span>
              </p>
            </div>
          </div>

          {has3D && (
            <Link
              to={`/explore?organ=${organ.id}`}
              className="btn btn-primary shrink-0 px-5 py-3 text-xs font-bold"
            >
              <IconSpecimen3D className="h-4 w-4" />
              Buka di Anatomy Explorer 3D
            </Link>
          )}
        </div>

        <p className="mt-5 max-w-4xl text-sm leading-relaxed text-ink">{organ.description}</p>

        <div className="mini-tile mt-5 p-4">
          <div className="flex items-center gap-2 text-xs font-bold tracking-wide text-ink uppercase">
            <IconPinLocation className="h-4 w-4 text-primary" />
            Letak &amp; Posisi Anatomi
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">{organ.location}</p>
        </div>
      </header>

      {/* Content Grid */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-7">
          <section className="card-lg p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-ink uppercase">
              <IconLayerSlice className="h-4 w-4 text-primary" />
              Struktur Anatomi Utama
            </h2>
            <div className="mt-4 space-y-2.5">
              {organ.structures.map((st, idx) => (
                <div key={idx} className="mini-tile p-4">
                  <p className="text-sm font-bold text-ink">{st.name}</p>
                  {st.scientificName && (
                    <p className="latin text-xs text-primary">{st.scientificName}</p>
                  )}
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{st.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="card-lg p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-ink uppercase">
              <IconInfoNote className="h-4 w-4 text-primary" />
              Mekanisme &amp; Cara Kerja Fisiologis
            </h2>
            <ol className="mt-4 space-y-2.5">
              {organ.workingMechanism.map((step, idx) => (
                <li key={idx} className="mini-tile flex items-start gap-3 p-3.5">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <p className="text-xs leading-relaxed text-ink">{step}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="space-y-5 lg:col-span-5">
          <section className="card-lg p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-ink uppercase">
              <IconPulseWave className="h-4 w-4 text-primary" />
              Fungsi Fisiologis
            </h2>
            <ul className="mt-4 space-y-2.5">
              {organ.functions.map((fn, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs leading-relaxed text-ink">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />
                  <span>{fn}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="card-lg p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-ink uppercase">
              <IconRelationLink className="h-4 w-4 text-primary" />
              Hubungan dengan Organ Lain
            </h2>
            <div className="mt-4 space-y-2.5">
              {organ.organRelationships.map((rel, idx) => {
                const targetOrgan = getOrganById(rel.organId);
                return (
                  <div key={idx} className="mini-tile p-3.5">
                    {targetOrgan ? (
                      <Link
                        to={`/organs/${targetOrgan.slug}`}
                        className="text-xs font-bold text-primary hover:underline"
                      >
                        {rel.organName} ({targetOrgan.scientificName})
                      </Link>
                    ) : (
                      <p className="text-xs font-bold text-ink">{rel.organName}</p>
                    )}
                    <p className="mt-1 text-xs leading-relaxed text-muted">{rel.relation}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className="rounded-3xl border border-primary/20 bg-primary-wash/75 p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-primary uppercase">
              <IconInfoNote className="h-4 w-4" />
              Fakta Ilmiah &amp; Edukasi
            </h2>
            <ul className="mt-3 space-y-2.5">
              {organ.clinicalOrEducationalFacts.map((fact, idx) => (
                <li key={idx} className="text-xs leading-relaxed text-ink">
                  • {fact}
                </li>
              ))}
            </ul>
          </section>

          <section className="card-lg p-6">
            <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wide text-ink uppercase">
              <IconClinicalBook className="h-4 w-4 text-primary" />
              Referensi Ilmiah
            </h2>
            <ul className="mt-3 space-y-2.5">
              {organ.references.map((ref, idx) => (
                <li key={idx} className="text-xs text-muted">
                  <p className="font-semibold text-ink">{ref.title}</p>
                  <p>
                    {ref.authorsOrSource} — {ref.editionOrYear}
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
