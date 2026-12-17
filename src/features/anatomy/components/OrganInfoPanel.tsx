import { Link } from 'react-router-dom';
import { getOrganById } from '../../../data/organs.data';
import { getSystemById } from '../../../data/systems.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import {
  IconArrowUpRight,
  IconClinicalBook,
  IconInfoNote,
  IconIsolateTarget,
  IconLayerSlice,
  IconPinLocation,
  IconPulseWave,
  IconRelationLink,
  IconVisibilityOff,
  IconVisibilityOn,
  OrganGlyph,
} from '../../../components/icons/AnatomyIcons';

export function OrganInfoPanel() {
  const selectedOrganId = useAnatomyStore((s) => s.selectedOrgan);
  const selectedSubMesh = useAnatomyStore((s) => s.selectedSubMesh);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const toggleOrganVisibility = useAnatomyStore((s) => s.toggleOrganVisibility);
  const setActiveAnimation = useAnatomyStore((s) => s.setActiveAnimation);

  const organ = getOrganById(selectedOrganId);

  if (!organ) {
    return (
      <div className="flex h-full flex-col items-center justify-center p-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-wash text-primary">
          <IconIsolateTarget className="h-7 w-7" />
        </div>
        <h2 className="mt-4 text-sm font-bold text-ink">Belum Ada Organ Terpilih</h2>
        <p className="mt-2 text-xs leading-relaxed text-muted">
          Klik langsung pada model organ 3D di tengah layar (Jantung, Paru-paru, Otak, atau organ
          Sistem Pencernaan), atau pilih dari daftar di panel kiri untuk mempelajari struktur dan
          fungsinya.
        </p>
      </div>
    );
  }

  const isHidden = hiddenOrgans.includes(organ.id);
  const activeSubStructure = organ.subStructures.find(
    (s) => s.meshName.toLowerCase() === selectedSubMesh?.toLowerCase()
  );

  return (
    <div className="flex h-full flex-col gap-3.5 overflow-y-auto p-4">
      {/* Header Visual Card */}
      <div className="rounded-2xl border border-line bg-gradient-to-br from-primary-wash/75 via-surface to-tile p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {organ.systems.map((sysId) => {
              const sys = getSystemById(sysId);
              return (
                <span key={sysId} className="tag">
                  {sys?.name ?? sysId}
                </span>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => toggleOrganVisibility(organ.id)}
            className="btn btn-outline btn-sm shrink-0"
            title={isHidden ? 'Tampilkan kembali organ ini' : 'Sembunyikan organ ini di viewport'}
          >
            {isHidden ? (
              <>
                <IconVisibilityOn className="h-3.5 w-3.5 text-primary" />
                Tampilkan
              </>
            ) : (
              <>
                <IconVisibilityOff className="h-3.5 w-3.5 text-muted" />
                Sembunyikan
              </>
            )}
          </button>
        </div>

        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white shadow-xs">
            <OrganGlyph id={organ.id} className="h-6 w-6" />
          </div>
          <div className="min-w-0">
            <h2 className="text-lg font-extrabold tracking-tight text-ink">{organ.name}</h2>
            <p className="latin text-xs text-primary">
              {organ.scientificName}{' '}
              <span className="font-sans not-italic text-muted">({organ.englishName})</span>
            </p>
          </div>
        </div>

        {organ.animations.length > 0 && (
          <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-ok/20 bg-ok-wash px-3 py-2">
            <span className="text-[11px] font-semibold text-ok">Animasi Biologis Tersedia</span>
            <button
              type="button"
              onClick={() => setActiveAnimation(organ.animations[0])}
              className="btn btn-sm shrink-0 bg-ok text-white hover:bg-ok-deep"
            >
              <IconPulseWave className="h-3.5 w-3.5" />
              Putar {organ.animations[0] === 'Heartbeat' ? 'Detak' : 'Napasan'}
            </button>
          </div>
        )}
      </div>

      {/* Sub-structure Selector */}
      {organ.subStructures.length > 1 && (
        <div className="rounded-2xl border border-line bg-tile p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-[11px] font-bold tracking-wide text-ink uppercase">
              Sub-Struktur Mesh 3D
            </span>
            {selectedSubMesh && (
              <button
                type="button"
                onClick={() => selectOrgan(organ.id, null, false)}
                className="text-[11px] font-semibold text-primary hover:underline"
              >
                Sorot Seluruh Organ
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {organ.subStructures.map((sub) => {
              const isActive =
                selectedSubMesh?.toLowerCase() === sub.meshName.toLowerCase();
              return (
                <button
                  key={sub.meshName}
                  type="button"
                  onClick={() => selectOrgan(organ.id, isActive ? null : sub.meshName, false)}
                  aria-pressed={isActive}
                  className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                    isActive
                      ? 'border-primary bg-primary text-white'
                      : 'border-line bg-surface text-ink hover:border-primary/40 hover:text-primary'
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>

          {activeSubStructure && (
            <div className="mt-2.5 rounded-xl border border-primary/20 bg-surface p-2.5">
              <p className="text-xs font-bold text-ink">
                {activeSubStructure.name}{' '}
                <span className="latin text-[10px] font-normal text-primary">
                  ({activeSubStructure.scientificName})
                </span>
              </p>
              <p className="mt-1 text-[11px] leading-relaxed text-muted">
                {activeSubStructure.summary}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Modular Info Sub-Cards */}
      <section className="rounded-2xl border border-line bg-tile p-3.5">
        <h3 className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconInfoNote className="h-4 w-4 text-primary" />
          Deskripsi &amp; Lokasi Anatomis
        </h3>
        <p className="mt-2 text-xs leading-relaxed text-ink">{organ.description}</p>
        <div className="mt-2.5 flex items-start gap-2 rounded-xl bg-surface p-2.5 text-[11px] leading-relaxed text-muted">
          <IconPinLocation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{organ.location}</span>
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-tile p-3.5">
        <h3 className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconPulseWave className="h-4 w-4 text-primary" />
          Fungsi Utama
        </h3>
        <ul className="mt-2 space-y-1.5">
          {organ.functions.map((fn, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-ink">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <span>{fn}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-line bg-tile p-3.5">
        <h3 className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconLayerSlice className="h-4 w-4 text-primary" />
          Struktur Anatomi
        </h3>
        <div className="mt-2 space-y-2">
          {organ.structures.map((st, idx) => (
            <div key={idx} className="rounded-xl border border-line/70 bg-surface p-2.5">
              <p className="text-xs font-bold text-ink">{st.name}</p>
              {st.scientificName && (
                <p className="latin text-[10px] text-primary">{st.scientificName}</p>
              )}
              <p className="mt-1 text-[11px] leading-relaxed text-muted">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-line bg-tile p-3.5">
        <h3 className="flex items-center gap-1.5 text-xs font-bold text-ink">
          <IconClinicalBook className="h-4 w-4 text-primary" />
          Mekanisme &amp; Cara Kerja
        </h3>
        <ol className="mt-2 space-y-1.5">
          {organ.workingMechanism.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2 rounded-xl bg-surface p-2.5 text-xs leading-relaxed text-ink"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-wash font-mono text-[10px] font-bold text-primary">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {organ.relatedOrgans.length > 0 && (
        <section className="rounded-2xl border border-line bg-tile p-3.5">
          <h3 className="flex items-center gap-1.5 text-xs font-bold text-ink">
            <IconRelationLink className="h-4 w-4 text-primary" />
            Organ Terkait
          </h3>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {organ.relatedOrgans.map((relId) => {
              const relOrgan = getOrganById(relId);
              if (!relOrgan) return null;
              const has3D = relOrgan.models.male || relOrgan.models.female;
              return has3D ? (
                <button
                  key={relId}
                  type="button"
                  onClick={() => selectOrgan(relOrgan.id, null, true)}
                  className="rounded-lg border border-primary/25 bg-surface px-2.5 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary-wash"
                >
                  {relOrgan.name}
                </button>
              ) : (
                <Link
                  key={relId}
                  to={`/organs/${relOrgan.slug}`}
                  className="rounded-lg border border-line bg-surface px-2.5 py-1 text-xs font-medium text-muted hover:text-primary"
                >
                  {relOrgan.name}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* CTA Button to Full Organ Detail Page */}
      <div className="pt-1">
        <Link to={`/organs/${organ.slug}`} className="btn btn-primary w-full text-xs">
          Buka Halaman Detail {organ.name}
          <IconArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
