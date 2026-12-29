import { Link } from 'react-router-dom';
import { getOrganById } from '../../../data/organs.data';
import { getSystemById } from '../../../data/systems.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import {
  IconArrowUpRight,
  IconIsolateTarget,
  IconPinLocation,
  IconPulseWave,
  IconVisibilityOff,
  IconVisibilityOn,
  OrganGlyph,
} from '../../../components/icons/AnatomyIcons';

export function OrganInfoPanel() {
  const selectedOrganId = useAnatomyStore((s) => s.selectedOrgan);
  const selectedSubMesh = useAnatomyStore((s) => s.selectedSubMesh);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);
  const activeAnimation = useAnatomyStore((s) => s.activeAnimation);
  const animationPlaying = useAnatomyStore((s) => s.animationPlaying);
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const toggleOrganVisibility = useAnatomyStore((s) => s.toggleOrganVisibility);
  const setActiveAnimation = useAnatomyStore((s) => s.setActiveAnimation);
  const toggleAnimationPlaying = useAnatomyStore((s) => s.toggleAnimationPlaying);

  const organ = getOrganById(selectedOrganId);

  if (!organ) {
    return (
      <div className="flex h-full flex-col items-center justify-center bg-surface p-8 text-center">
        <IconIsolateTarget className="h-7 w-7 text-muted" />
        <h2 className="mt-4 font-serif text-xl font-medium text-ink">
          Pilih spesimen untuk diperiksa
        </h2>
        <p className="mt-2 max-w-[26ch] text-xs leading-relaxed text-muted">
          Klik langsung organ pada model 3D atau pilih salah satu entri di indeks sebelah kiri.
        </p>
      </div>
    );
  }

  const isHidden = hiddenOrgans.includes(organ.id);
  const activeSubStructure = organ.subStructures.find(
    (s) => s.meshName.toLowerCase() === selectedSubMesh?.toLowerCase()
  );

  return (
    <div className="flex h-full flex-col overflow-y-auto bg-surface">
      {/* Specimen header */}
      <div className="border-b border-line px-5 py-5">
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
            className="inline-flex h-7 shrink-0 items-center gap-1.5 border border-line px-2 text-[11px] font-medium text-ink transition-colors hover:border-ink"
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

        <div className="mt-4 flex items-center gap-3">
          <OrganGlyph id={organ.id} className="h-7 w-7 shrink-0 text-primary" />
          <div className="min-w-0">
            <h2 className="font-serif text-[26px] leading-tight font-medium text-ink">
              {organ.name}
            </h2>
            <p className="latin mt-0.5 text-[14px] text-primary">
              {organ.scientificName}{' '}
              <span className="font-sans text-xs not-italic text-muted">({organ.englishName})</span>
            </p>
          </div>
        </div>

        {organ.animations.length > 0 && (() => {
          const clip = organ.animations[0];
          const isThisPlaying = animationPlaying && activeAnimation === clip;
          const clipLabel = clip === 'Heartbeat' ? 'detak' : 'napasan';
          return (
            <div className="mt-4 flex items-center justify-between gap-3 border-l-2 border-ok bg-ok-wash px-3 py-2">
              <span className="text-[11px] font-medium text-ok">
                {isThisPlaying ? 'Simulasi sedang berjalan' : 'Simulasi fisiologis tersedia'}
              </span>
              <button
                type="button"
                onClick={() => {
                  if (activeAnimation === clip) {
                    toggleAnimationPlaying();
                  } else {
                    setActiveAnimation(clip);
                  }
                }}
                aria-pressed={isThisPlaying}
                className="inline-flex h-7 shrink-0 items-center gap-1 bg-ok px-2.5 text-[11px] font-medium text-white transition-colors hover:bg-ok-deep"
              >
                <IconPulseWave className="h-3.5 w-3.5" />
                {isThisPlaying ? `Jeda ${clipLabel}` : `Putar ${clipLabel}`}
              </button>
            </div>
          );
        })()}
      </div>

      {/* Sub-structure selector */}
      {organ.subStructures.length > 1 && (
        <section className="border-b border-line px-5 py-4">
          <div className="mb-2.5 flex items-baseline justify-between">
            <h3 className="text-xs font-semibold text-ink">Sub-struktur mesh 3D</h3>
            {selectedSubMesh && (
              <button
                type="button"
                onClick={() => selectOrgan(organ.id, null, false)}
                className="text-[11px] font-medium text-primary hover:underline"
              >
                Sorot semua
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
                  className={`border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    isActive
                      ? 'border-ink bg-ink text-white'
                      : 'border-line bg-surface text-ink-soft hover:border-ink'
                  }`}
                >
                  {sub.name}
                </button>
              );
            })}
          </div>

          {activeSubStructure && (
            <div className="mt-3 border-l-2 border-ok pl-3">
              <p className="text-xs font-semibold text-ink">
                {activeSubStructure.name}{' '}
                <span className="latin text-[12px] font-normal text-primary">
                  ({activeSubStructure.scientificName})
                </span>
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-muted">
                {activeSubStructure.summary}
              </p>
            </div>
          )}
        </section>
      )}

      {/* Description & location */}
      <section className="border-b border-line px-5 py-4">
        <h3 className="text-xs font-semibold text-ink">Deskripsi dan lokasi anatomis</h3>
        <p className="mt-2 text-[13px] leading-relaxed text-ink-soft">{organ.description}</p>
        <div className="mt-3 flex items-start gap-2 border-l border-line-strong pl-3 text-xs leading-relaxed text-muted">
          <IconPinLocation className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" />
          <span>{organ.location}</span>
        </div>
      </section>

      {/* Primary functions */}
      <section className="border-b border-line px-5 py-4">
        <h3 className="text-xs font-semibold text-ink">Fungsi utama</h3>
        <ul className="mt-2.5 space-y-2">
          {organ.functions.map((fn, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-relaxed text-ink-soft">
              <span className="mt-2 h-1 w-1 shrink-0 bg-primary" />
              <span>{fn}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Anatomical structures */}
      <section className="border-b border-line px-5 py-4">
        <h3 className="text-xs font-semibold text-ink">Struktur anatomi</h3>
        <div className="mt-2 divide-y divide-line">
          {organ.structures.map((st, idx) => (
            <div key={idx} className="py-2.5 first:pt-1 last:pb-0">
              <p className="text-[13px] font-semibold text-ink">{st.name}</p>
              {st.scientificName && (
                <p className="latin text-[12px] text-primary">{st.scientificName}</p>
              )}
              <p className="mt-1 text-xs leading-relaxed text-muted">{st.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Sequential physiological mechanism */}
      <section className="border-b border-line px-5 py-4">
        <h3 className="text-xs font-semibold text-ink">Mekanisme kerja</h3>
        <ol className="mt-2.5 space-y-2.5">
          {organ.workingMechanism.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3 text-[13px] leading-relaxed text-ink-soft">
              <span className="w-4 shrink-0 pt-0.5 text-xs font-semibold text-primary tabular-nums">
                {idx + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Related organs */}
      {organ.relatedOrgans.length > 0 && (
        <section className="border-b border-line px-5 py-4">
          <h3 className="text-xs font-semibold text-ink">Organ terkait</h3>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {organ.relatedOrgans.map((relId) => {
              const relOrgan = getOrganById(relId);
              if (!relOrgan) return null;
              const has3D = relOrgan.models.male || relOrgan.models.female;
              return has3D ? (
                <button
                  key={relId}
                  type="button"
                  onClick={() => selectOrgan(relOrgan.id, null, true)}
                  className="border border-line px-2.5 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-tile"
                >
                  {relOrgan.name}
                </button>
              ) : (
                <Link
                  key={relId}
                  to={`/organs/${relOrgan.slug}`}
                  className="border border-line px-2.5 py-1 text-xs text-muted hover:border-ink hover:text-ink"
                >
                  {relOrgan.name}
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* Full dossier link */}
      <div className="p-5">
        <Link to={`/organs/${organ.slug}`} className="btn btn-primary w-full text-xs">
          Buka catatan lengkap {organ.name}
          <IconArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
