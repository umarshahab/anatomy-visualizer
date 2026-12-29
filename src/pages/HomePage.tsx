import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { getOrganById, INTERACTIVE_3D_ORGANS } from '../data/organs.data';
import { BODY_SYSTEMS_DATA, getSystemById } from '../data/systems.data';
import { useAnatomyStore } from '../features/anatomy/stores/anatomyStore';
import {
  IconArrowRight,
  IconArrowUpRight,
  IconExpandStage,
  IconIsolateTarget,
  IconLayerSlice,
  IconPulseWave,
  IconQuizCheck,
  IconZoomMinus,
  IconZoomPlus,
  OrganGlyph,
  SystemGlyph,
} from '../components/icons/AnatomyIcons';

const AnatomyCanvas = lazy(() =>
  import('../features/anatomy/components/AnatomyCanvas').then((m) => ({
    default: m.AnatomyCanvas,
  }))
);

const QUICK_ORGANS = [
  { id: 'heart', label: 'Jantung', latin: 'Cor' },
  { id: 'lungs', label: 'Paru-paru', latin: 'Pulmones' },
  { id: 'brain', label: 'Otak', latin: 'Encephalon' },
  { id: 'liver', label: 'Hati', latin: 'Hepar' },
];

const FEATURE_LIST = [
  {
    icon: IconIsolateTarget,
    title: 'Inspeksi ruang 3D real-time',
    description:
      'Putar 360 derajat, perbesar hingga sub-struktur, dan bandingkan proporsi anatomi model laki-laki maupun perempuan.',
  },
  {
    icon: IconPulseWave,
    title: 'Simulasi siklus fisiologis',
    description:
      'Amati ritme detak jantung serta ekspansi dan kontraksi paru-paru dengan pengaturan kecepatan pemutaran.',
  },
  {
    icon: IconLayerSlice,
    title: 'Disseksi lapisan & isolasi',
    description:
      'Atur opasitas kulit, sistem otot, dan sistem rangka secara independen untuk memeriksa struktur terdalam.',
  },
  {
    icon: IconQuizCheck,
    title: 'Modul ajar & kuis terukur',
    description:
      'Dilengkapi nomenklatur Bahasa Indonesia serta Latin, bacaan berjenjang, dan evaluasi pilihan ganda dengan pembahasan.',
  },
];

const SCIENTIFIC_SOURCES = [
  { title: "Gray's Anatomy for Students", meta: 'Edisi ke-5, Drake, Vogl & Mitchell' },
  { title: 'Atlas of Human Anatomy', meta: 'Edisi ke-8, Frank H. Netter, MD' },
  { title: 'Principles of Anatomy and Physiology', meta: 'Edisi ke-16, Tortora & Derrickson' },
  { title: 'Guyton and Hall Textbook of Medical Physiology', meta: 'Edisi ke-14, John E. Hall' },
];

export function HomePage() {
  const selectedGender = useAnatomyStore((s) => s.selectedGender);
  const selectedOrganId = useAnatomyStore((s) => s.selectedOrgan);
  const selectedSubMesh = useAnatomyStore((s) => s.selectedSubMesh);
  const setSelectedGender = useAnatomyStore((s) => s.setSelectedGender);
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const resetCamera = useAnatomyStore((s) => s.resetCamera);
  const focusSelectedOrgan = useAnatomyStore((s) => s.focusSelectedOrgan);
  const triggerZoom = useAnatomyStore((s) => s.triggerZoom);

  const activeOrgan = getOrganById(selectedOrganId) ?? getOrganById('heart');
  const featuredSystems = BODY_SYSTEMS_DATA.slice(0, 6);

  return (
    <div className="bg-canvas">
      {/* HERO: Asymmetric editorial plate flush beside live 3D specimen stage */}
      <section aria-labelledby="hero-title" className="border-b border-line bg-canvas">
        <div className="grid lg:min-h-[calc(100dvh-3.5rem)] lg:grid-cols-12">
          {/* LEFT: Open editorial typography & specimen selector index */}
          <div className="plate-reveal flex flex-col justify-between px-4 py-10 sm:px-6 lg:col-span-5 lg:py-12 lg:pr-10 lg:pl-10 xl:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
            <div>
              <p className="text-xs font-medium text-primary">
                Atlas anatomi tubuh manusia
              </p>

              <h1
                id="hero-title"
                className="editorial-title mt-3 text-[34px] font-medium text-ink sm:text-[42px] xl:text-[48px]"
              >
                Explore the Human Body. Understand How Life Works.
              </h1>

              <p className="mt-4 max-w-[44ch] text-[15px] leading-relaxed text-muted">
                Visualisasi anatomi 3D berbasis web untuk mempelajari hubungan spasial, struktur
                tulang, otot, dan fisiologi organ pada model laki-laki maupun perempuan.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link to="/explore" className="btn btn-primary px-5">
                  Mulai eksplorasi 3D
                  <IconArrowRight className="h-4 w-4" />
                </Link>
                <Link to="/organs" className="btn btn-outline px-4">
                  Pustaka organ
                </Link>
              </div>
            </div>

            {/* Quiet hairline-ruled organ selector index */}
            <div className="mt-10 pt-6 lg:mt-12">
              <div className="flex items-baseline justify-between border-b border-line pb-2">
                <h2 className="font-sans text-xs font-semibold text-ink">
                  Pilih spesimen fokus
                </h2>
                <Link
                  to="/organs"
                  className="text-xs font-medium text-muted transition-colors hover:text-primary"
                >
                  Semua organ ({INTERACTIVE_3D_ORGANS.length})
                </Link>
              </div>

              <ul className="divide-y divide-line" aria-label="Pilih organ fokus 3D">
                {QUICK_ORGANS.map((item) => {
                  const isActive = activeOrgan?.id === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectOrgan(item.id, null, true)}
                        aria-pressed={isActive}
                        className={`group flex w-full items-center justify-between py-3 pr-1 pl-3 text-left transition-colors ${
                          isActive
                            ? 'border-l-2 border-primary bg-surface/75'
                            : 'border-l-2 border-transparent hover:border-line-strong hover:bg-surface/40'
                        }`}
                      >
                        <div className="flex items-baseline gap-3">
                          <OrganGlyph
                            id={item.id}
                            className={`h-4 w-4 shrink-0 self-center transition-colors ${
                              isActive ? 'text-primary' : 'text-muted group-hover:text-ink'
                            }`}
                          />
                          <span className={`text-sm ${isActive ? 'font-semibold text-ink' : 'font-medium text-ink-soft'}`}>
                            {item.label}
                          </span>
                          <span className="latin text-[13px] text-muted">{item.latin}</span>
                        </div>
                        <IconArrowUpRight
                          className={`h-3.5 w-3.5 transition-colors ${
                            isActive ? 'text-primary' : 'text-muted/60 group-hover:text-ink'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>

              <p className="mt-4 text-xs text-muted tabular-nums">
                2 model tubuh, {INTERACTIVE_3D_ORGANS.length} organ interaktif, 12 sistem organ, 2 animasi fisiologis
              </p>
            </div>
          </div>

          {/* RIGHT: Unobstructed museum cyclorama with live 3D specimen */}
          <div className="plate-reveal-delay relative flex min-h-[480px] flex-col border-t border-line lg:col-span-7 lg:min-h-[660px] lg:border-t-0 lg:border-l">
            <Suspense
              fallback={
                <div className="stage-medical flex flex-1 items-center justify-center text-xs font-medium text-muted">
                  Menyiapkan mesin 3D…
                </div>
              }
            >
              <AnatomyCanvas compactPreview autoRotate />
            </Suspense>

            {/* Top-left segmented model switcher */}
            <div className="pointer-events-none absolute top-4 right-5 left-5 z-20 flex items-center justify-between gap-2">
              <div
                role="group"
                aria-label="Kontrol model tubuh dan sudut kamera"
                className="pointer-events-auto inline-flex items-center border border-line bg-surface/94"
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
                      className={`min-h-8 px-3.5 text-xs font-medium transition-colors ${
                        active
                          ? 'bg-ink text-white'
                          : 'text-muted hover:bg-tile hover:text-ink'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}
              </div>

              <div className="pointer-events-auto flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={focusSelectedOrgan}
                  className="hidden min-h-8 border border-line bg-surface/94 px-3 text-xs font-medium text-ink transition-colors hover:border-ink sm:inline-flex sm:items-center"
                >
                  Fokus organ
                </button>
                <Link
                  to="/explore"
                  aria-label="Buka Explorer 3D layar penuh"
                  title="Buka Explorer 3D layar penuh"
                  className="inline-flex h-8 w-8 items-center justify-center border border-line bg-surface/94 text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                >
                  <IconExpandStage className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>

            {/* Bottom-left minimal optical zoom controls */}
            <div className="pointer-events-none absolute bottom-4 left-5 z-20 flex items-center gap-1">
              <button
                type="button"
                onClick={() => triggerZoom('in')}
                aria-label="Perbesar tampilan 3D"
                title="Perbesar"
                className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center border border-line bg-surface/94 text-ink transition-colors hover:border-ink"
              >
                <IconZoomPlus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => triggerZoom('out')}
                aria-label="Perkecil tampilan 3D"
                title="Perkecil"
                className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center border border-line bg-surface/94 text-ink transition-colors hover:border-ink"
              >
                <IconZoomMinus className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={resetCamera}
                className="pointer-events-auto inline-flex h-8 items-center border border-line bg-surface/94 px-2.5 text-[11px] font-medium text-ink transition-colors hover:border-ink"
              >
                Utuh
              </button>
            </div>

            {/* Bottom-right docked specimen caption plate */}
            {activeOrgan && (
              <div className="relative z-20 border-t border-line bg-surface/95 p-4 md:absolute md:right-0 md:bottom-0 md:max-w-[290px] md:border-l">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-muted">
                      {activeOrgan.systems[0]
                        ? getSystemById(activeOrgan.systems[0])?.name
                        : 'Spesimen aktif'}
                    </p>
                    <h2 className="mt-0.5 font-serif text-xl font-medium leading-tight text-ink">
                      {activeOrgan.name}
                    </h2>
                    <p className="latin text-[13px] text-primary">{activeOrgan.scientificName}</p>
                  </div>
                  <Link
                    to={`/explore?organ=${activeOrgan.id}`}
                    aria-label={`Buka ${activeOrgan.name} di Explorer 3D`}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center border border-line text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
                  >
                    <IconArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>

                <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                  {activeOrgan.shortSummary}
                </p>

                {activeOrgan.subStructures.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1">
                    {activeOrgan.subStructures.slice(0, 3).map((sub) => {
                      const activeSub =
                        selectedSubMesh?.toLowerCase() === sub.meshName.toLowerCase();
                      return (
                        <button
                          key={sub.meshName}
                          type="button"
                          onClick={() =>
                            selectOrgan(activeOrgan.id, activeSub ? null : sub.meshName, true)
                          }
                          className={`border px-2 py-0.5 text-[10px] font-medium transition-colors ${
                            activeSub
                              ? 'border-ink bg-ink text-white'
                              : 'border-line bg-tile text-ink-soft hover:border-ink'
                          }`}
                        >
                          {sub.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                <Link
                  to={`/organs/${activeOrgan.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                >
                  Baca catatan anatomi
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CAPABILITIES: Open 4-column hairline band (zero card boxes) */}
      <section className="wrap cv-section py-16 lg:py-20" aria-labelledby="features-heading">
        <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-primary">Metodologi interaktif</p>
            <h2
              id="features-heading"
              className="editorial-title mt-1.5 text-2xl font-medium text-ink sm:text-3xl"
            >
              Dirancang untuk pemahaman spasial dan fisiologis
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted">
            Akurasi nomenklatur kedokteran dipadukan dengan ruang inspeksi tiga dimensi langsung di
            peramban tanpa instalasi.
          </p>
        </div>

        <div className="grid divide-y divide-line md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {FEATURE_LIST.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`py-7 lg:py-8 ${
                  idx === 0 ? 'lg:pr-7' : idx === FEATURE_LIST.length - 1 ? 'lg:pl-7' : 'lg:px-7'
                } ${idx % 2 === 0 ? 'md:pr-7 lg:pr-7' : 'md:pl-7 lg:pl-7'}`}
              >
                <Icon className="h-5 w-5 text-primary" />
                <h3 className="mt-4 text-[15px] font-semibold text-ink">{feat.title}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* BODY SYSTEMS INDEX: Clean 3-column typographic plate index */}
      <section className="border-t border-line bg-surface cv-section" aria-labelledby="systems-heading">
        <div className="wrap py-16 lg:py-20">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-primary">Arsitektur tubuh manusia</p>
              <h2
                id="systems-heading"
                className="editorial-title mt-1.5 text-2xl font-medium text-ink sm:text-3xl"
              >
                Sistem organ utama
              </h2>
            </div>
            <Link
              to="/systems"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink transition-colors hover:text-primary"
            >
              Lihat seluruh 12 sistem organ
              <IconArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid gap-x-10 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
            {featuredSystems.map((sys) => (
              <article
                key={sys.id}
                className="flex flex-col justify-between border-b border-line py-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-muted">
                      <SystemGlyph id={sys.id} className="h-4 w-4 text-primary" />
                      <span className="latin text-[13px] text-primary">{sys.scientificName}</span>
                    </span>
                    {sys.has3DPoCModels && (
                      <span className="text-[11px] font-medium text-ok">Model 3D aktif</span>
                    )}
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-ink">{sys.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed text-muted">
                    {sys.shortDescription}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between text-xs">
                  <span className="text-muted tabular-nums">
                    {sys.keyOrgans.length} komponen utama
                  </span>
                  <Link
                    to={sys.has3DPoCModels ? `/explore?system=${sys.id}` : `/systems#${sys.id}`}
                    className="inline-flex items-center gap-1 font-medium text-ink transition-colors hover:text-primary"
                  >
                    {sys.has3DPoCModels ? 'Buka di 3D' : 'Pelajari'}
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EDITORIAL SPLIT BAND: Learning CTA (solid Carbon Slate) + Literature Ledger */}
      <section className="border-t border-line cv-section" aria-labelledby="learning-cta-heading">
        <div className="grid lg:grid-cols-12">
          <div className="flex flex-col justify-between bg-ink px-4 py-14 text-white sm:px-6 lg:col-span-6 lg:py-16 lg:pr-12 xl:pl-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
            <div>
              <p className="text-xs font-medium text-white/65">Materi dan evaluasi</p>
              <h2
                id="learning-cta-heading"
                className="editorial-title mt-3 max-w-md text-3xl font-medium text-white sm:text-[36px]"
              >
                Uji pemahaman struktur, fungsi, dan hubungan antarorgan
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-white/75">
                Pelajari alur kardiopulmonal, neuroanatomi otak, hingga sistem hepatopankreatik,
                lalu evaluasi hasil belajar melalui kuis pilihan ganda beserta pembahasannya.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="btn bg-white px-5 text-ink hover:bg-primary hover:text-white"
              >
                Mulai belajar dan kuis
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="btn border-white/25 bg-transparent px-4 text-white hover:border-white hover:bg-white/10"
              >
                Metodologi platform
              </Link>
            </div>
          </div>

          <div className="bg-canvas px-4 py-14 sm:px-6 lg:col-span-6 lg:py-16 lg:pl-12 xl:pr-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]">
            <p className="text-xs font-medium text-primary">Rujukan ilmiah</p>
            <h2 className="editorial-title mt-2 text-2xl font-medium text-ink">
              Berlandaskan literatur kedokteran standar
            </h2>
            <ul className="mt-6 divide-y divide-line border-t border-b border-line">
              {SCIENTIFIC_SOURCES.map((src) => (
                <li
                  key={src.title}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-baseline"
                >
                  <span className="font-serif text-[16px] font-medium text-ink">{src.title}</span>
                  <span className="text-xs text-muted">{src.meta}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs text-muted">
              Nomenklatur disajikan dwibahasa dalam Bahasa Indonesia dan Terminologia Anatomica.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
