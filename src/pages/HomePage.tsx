import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { getOrganById, INTERACTIVE_3D_ORGANS } from '../data/organs.data';
import { BODY_SYSTEMS_DATA, getSystemById } from '../data/systems.data';
import { useAnatomyStore } from '../features/anatomy/stores/anatomyStore';
import {
  IconAnatomyBody,
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconChevronRight,
  IconClinicalBook,
  IconExpandStage,
  IconIsolateTarget,
  IconLayerSlice,
  IconOrbit360,
  IconOrganBrain,
  IconOrganHeart,
  IconPulseWave,
  IconQuizCheck,
  IconSpecimen3D,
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
  { id: 'heart', label: 'Jantung', latin: 'Cor', tag: 'Kardiovaskular' },
  { id: 'lungs', label: 'Paru-paru', latin: 'Pulmones', tag: 'Pernapasan' },
  { id: 'brain', label: 'Otak', latin: 'Encephalon', tag: 'Saraf Pusat' },
  { id: 'liver', label: 'Hati', latin: 'Hepar', tag: 'Pencernaan' },
];

const FEATURE_CARDS = [
  {
    icon: IconIsolateTarget,
    title: 'Eksplorasi 3D Interaktif Real-Time',
    description:
      'Putar 360°, perbesar hingga detail sub-struktur, dan pilih langsung bagian organ pada model tubuh laki-laki maupun perempuan.',
  },
  {
    icon: IconPulseWave,
    title: 'Animasi Biologis Fisiologis',
    description:
      'Amati simulasi siklus detak jantung (sistol-diastol) serta ekspansi dan kontraksi pernapasan paru-paru dengan kontrol kecepatan.',
  },
  {
    icon: IconLayerSlice,
    title: 'Kontrol Lapisan & Isolasi Visera',
    description:
      'Atur transparansi siluet permukaan tubuh (X-Ray), sembunyikan organ pelindung di depan, atau isolasi satu organ fokus.',
  },
  {
    icon: IconQuizCheck,
    title: 'Materi Terstruktur & Kuis Evaluasi',
    description:
      'Dilengkapi nomenklatur Bahasa Indonesia & Latin, modul pembelajaran terarah, serta kuis identifikasi dan fungsi organ.',
  },
];

const SCIENTIFIC_SOURCES = [
  "Gray's Anatomy for Students (5th Ed., Drake, Vogl & Mitchell)",
  'Atlas of Human Anatomy (8th Ed., Frank H. Netter, MD)',
  'Principles of Anatomy and Physiology (16th Ed., Tortora & Derrickson)',
  'Guyton and Hall Textbook of Medical Physiology (14th Ed., Hall)',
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
  const subMeshBars = Math.min(10, Math.max(2, activeOrgan?.subStructures.length ?? 4));

  return (
    <div className="space-y-12 pt-4 pb-14">
      {/* HERO WORKSPACE: Full edge-to-edge tanpa margin pembatas */}
      <section aria-labelledby="hero-title" className="wrap">
        <div className="grid gap-4 lg:grid-cols-12">
          {/* LEFT COLUMN: Modular White Overview & Quick Organ Cards */}
          <div className="flex flex-col gap-4 lg:col-span-4 xl:col-span-3">
            {/* Card 1: Platform Identity + 2x2 Metrics */}
            <div className="card p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold tracking-wide text-muted uppercase">
                  Platform Anatomi
                </span>
                <Link
                  to="/explore"
                  aria-label="Buka Anatomy Explorer 3D"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-tile text-ink transition-colors hover:bg-primary-wash hover:text-primary"
                >
                  <IconArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <h1
                id="hero-title"
                className="mt-3 text-xl leading-tight font-extrabold tracking-tight text-ink sm:text-2xl"
              >
                Explore the Human Body.{' '}
                <span className="text-primary">Understand How Life Works.</span>
              </h1>

              <p className="mt-2 text-xs leading-relaxed text-muted">
                Visualisasi anatomi manusia 3D interaktif untuk mempelajari struktur, letak
                spasial, dan fisiologi organ laki-laki serta perempuan.
              </p>

              {/* 2x2 Mini Stat Tiles */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div className="mini-tile flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-wash text-primary">
                    <IconAnatomyBody className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-muted">Model Tubuh</p>
                    <p className="truncate text-xs font-bold text-ink">2 Model</p>
                  </div>
                </div>

                <div className="mini-tile flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-wash text-primary">
                    <IconOrganHeart className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-muted">Organ 3D</p>
                    <p className="truncate text-xs font-bold text-ink">
                      {INTERACTIVE_3D_ORGANS.length} Organ
                    </p>
                  </div>
                </div>

                <div className="mini-tile flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-wash text-primary">
                    <IconLayerSlice className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-muted">Kurikulum</p>
                    <p className="truncate text-xs font-bold text-ink">12 Sistem</p>
                  </div>
                </div>

                <div className="mini-tile flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary-wash text-primary">
                    <IconPulseWave className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[10px] font-medium text-muted">Animasi</p>
                    <p className="truncate text-xs font-bold text-ink">2 Siklus</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <Link to="/explore" className="btn btn-primary flex-1 text-xs">
                  Mulai Eksplorasi 3D
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
                <Link to="/organs" className="btn btn-outline text-xs">
                  <IconClinicalBook className="h-3.5 w-3.5 text-primary" />
                  Pustaka
                </Link>
              </div>
            </div>

            {/* Card 2: Fokus Organ 3D List */}
            <div className="card flex-1 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-bold text-ink">Fokus Organ 3D</h2>
                <Link
                  to="/organs"
                  aria-label="Lihat seluruh pustaka organ"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-tile text-ink transition-colors hover:bg-primary-wash hover:text-primary"
                >
                  <IconArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <ul className="mt-3 space-y-2" aria-label="Pilih organ fokus 3D">
                {QUICK_ORGANS.map((item) => {
                  const isActive = activeOrgan?.id === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => selectOrgan(item.id, null, true)}
                        aria-pressed={isActive}
                        className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                          isActive
                            ? 'bg-primary text-white shadow-xs'
                            : 'bg-tile text-ink hover:bg-primary-wash'
                        }`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                              isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-surface text-primary shadow-2xs'
                            }`}
                          >
                            <OrganGlyph id={item.id} className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p
                              className={`truncate text-xs font-bold ${
                                isActive ? 'text-white' : 'text-ink'
                              }`}
                            >
                              {item.label}
                            </p>
                            <p
                              className={`latin truncate text-[11px] ${
                                isActive ? 'text-white/85' : 'text-muted'
                              }`}
                            >
                              {item.latin} · {item.tag}
                            </p>
                          </div>
                        </div>
                        <IconChevronRight
                          className={`h-4 w-4 shrink-0 ${
                            isActive ? 'text-white' : 'text-muted'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* RIGHT COLUMN: Full-span Luminous 3D Clinical Stage (slow 360 auto-rotate) */}
          <div className="stage-medical relative flex flex-col overflow-hidden rounded-2xl border border-white/85 shadow-[0_14px_34px_-16px_rgba(15,40,80,0.12)] lg:col-span-8 xl:col-span-9">
            {/* Top Segmented Pill Bar inside stage */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-2 p-3 sm:px-4 sm:pt-3.5">
              <Link
                to="/explore"
                aria-label="Buka 3D Explorer layar penuh"
                title="Buka 3D Explorer layar penuh"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/95 bg-white/95 text-ink shadow-xs transition-colors hover:bg-primary hover:text-white"
              >
                <IconExpandStage className="h-4 w-4" />
              </Link>

              <div
                role="group"
                aria-label="Kontrol model tubuh dan sudut kamera"
                className="flex flex-wrap items-center gap-1 rounded-2xl border border-white/90 bg-white/85 p-1 shadow-2xs"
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
                      className={`min-h-8 rounded-xl px-3.5 text-xs font-semibold transition-all ${
                        active ? 'bg-surface text-ink shadow-xs' : 'text-muted hover:text-ink'
                      }`}
                    >
                      {g.label}
                    </button>
                  );
                })}

                <span className="mx-0.5 hidden h-4 w-px bg-line sm:inline-block" />

                <button
                  type="button"
                  onClick={resetCamera}
                  className="hidden min-h-8 rounded-xl px-3 text-xs font-semibold text-muted transition-colors hover:bg-white/70 hover:text-ink sm:inline-flex sm:items-center"
                >
                  Tampak Utuh
                </button>
                <button
                  type="button"
                  onClick={focusSelectedOrgan}
                  className="hidden min-h-8 rounded-xl px-3 text-xs font-semibold text-primary transition-colors hover:bg-white/80 sm:inline-flex sm:items-center"
                >
                  Fokus Organ
                </button>
              </div>

              <span className="hidden items-center gap-1.5 rounded-full border border-white/90 bg-white/90 px-3 py-1 text-[11px] font-semibold text-muted xl:inline-flex">
                <IconOrbit360 className="h-3.5 w-3.5 text-primary" />
                Putar 360° otomatis
              </span>
            </div>

            {/* Stage Content Grid: Rotating 3D Viewport + Floating Organ Card */}
            <div className="relative grid flex-1 items-stretch md:grid-cols-[1fr_280px] xl:grid-cols-[1fr_320px]">
              <div className="relative min-h-[400px] sm:min-h-[460px] lg:min-h-[540px]">
                <Suspense
                  fallback={
                    <div className="flex h-full w-full items-center justify-center text-xs font-semibold text-primary">
                      Menyiapkan Mesin 3D…
                    </div>
                  }
                >
                  <AnatomyCanvas compactPreview autoRotate />
                </Suspense>

                {/* Bottom-Left Circular Zoom In / Out Buttons */}
                <div className="pointer-events-none absolute bottom-3.5 left-3.5 z-20 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => triggerZoom('in')}
                    aria-label="Perbesar tampilan 3D"
                    title="Zoom In"
                    className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/95 bg-white/95 text-ink shadow-sm transition-colors hover:bg-primary hover:text-white"
                  >
                    <IconZoomPlus className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerZoom('out')}
                    aria-label="Perkecil tampilan 3D"
                    title="Zoom Out"
                    className="pointer-events-auto inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/95 bg-white/95 text-ink shadow-sm transition-colors hover:bg-primary hover:text-white"
                  >
                    <IconZoomMinus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Floating Right White Organ Card */}
              {activeOrgan && (
                <div className="relative z-10 flex flex-col p-3 pt-0 md:p-3.5 md:pt-1">
                  <div className="card flex flex-1 flex-col justify-between p-4 shadow-[0_14px_34px_-14px_rgba(15,40,80,0.16)]">
                    <div className="space-y-3.5">
                      <div className="flex items-start justify-between gap-2 border-b border-line pb-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-wash text-primary">
                            <OrganGlyph id={activeOrgan.id} className="h-5 w-5" />
                          </span>
                          <div className="min-w-0">
                            <h2 className="truncate text-base font-extrabold text-ink">
                              {activeOrgan.name}
                            </h2>
                            <p className="latin truncate text-[11px] text-primary">
                              {activeOrgan.scientificName}
                            </p>
                          </div>
                        </div>
                        <Link
                          to={`/explore?organ=${activeOrgan.id}`}
                          aria-label={`Buka ${activeOrgan.name} di 3D Explorer`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-tile text-ink transition-colors hover:bg-primary-wash hover:text-primary"
                        >
                          <IconExpandStage className="h-3.5 w-3.5" />
                        </Link>
                      </div>

                      <div className="rounded-xl border border-line/80 bg-tile p-3">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-[11px] font-bold text-ink">Ringkasan Anatomi</p>
                          {activeOrgan.systems[0] && (
                            <span className="tag text-[10px]">
                              {getSystemById(activeOrgan.systems[0])?.name}
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-muted">
                          {activeOrgan.shortSummary}
                        </p>

                        {activeOrgan.subStructures.length > 0 && (
                          <div className="mt-2.5 flex flex-wrap gap-1">
                            {activeOrgan.subStructures.slice(0, 4).map((sub) => {
                              const activeSub =
                                selectedSubMesh?.toLowerCase() === sub.meshName.toLowerCase();
                              return (
                                <button
                                  key={sub.meshName}
                                  type="button"
                                  onClick={() =>
                                    selectOrgan(
                                      activeOrgan.id,
                                      activeSub ? null : sub.meshName,
                                      true
                                    )
                                  }
                                  className={`rounded-lg px-2 py-1 text-[10px] font-semibold transition-colors ${
                                    activeSub
                                      ? 'bg-primary text-white'
                                      : 'bg-surface text-ink hover:bg-primary-wash hover:text-primary'
                                  }`}
                                >
                                  {sub.name}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>

                      <div className="rounded-xl border border-line/80 bg-tile p-3">
                        <p className="text-[11px] font-bold text-ink">Fungsi Utama</p>
                        <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-muted">
                          {activeOrgan.functions[0]}
                        </p>

                        <div className="mt-3">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-ink">Sub-mesh 3D</span>
                            <span className="font-mono font-bold text-primary">
                              {activeOrgan.subStructures.length} bagian
                            </span>
                          </div>
                          <div aria-hidden="true" className="mt-1.5 grid grid-cols-10 gap-1">
                            {Array.from({ length: 10 }).map((_, idx) => (
                              <span
                                key={idx}
                                className={`h-3 rounded-full ${
                                  idx < subMeshBars ? 'bg-primary' : 'bg-[#D7E2F0]'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <Link
                      to={`/organs/${activeOrgan.slug}`}
                      className="btn btn-soft mt-3.5 w-full text-xs"
                    >
                      Buka Detail {activeOrgan.name}
                      <IconArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* CORE CAPABILITIES / FITUR UNGGULAN */}
      <section className="wrap cv-section" aria-labelledby="features-heading">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <span className="tag">Fitur Unggulan Platform</span>
            <h2 id="features-heading" className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
              Dirancang untuk Pemahaman Spasial &amp; Fisiologis
            </h2>
          </div>
          <p className="max-w-xl text-sm text-muted">
            Menggabungkan akurasi anatomi berbasis literatur kedokteran dengan kemudahan eksplorasi
            visual 3D langsung di peramban.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURE_CARDS.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className="card p-5 transition-colors hover:border-primary/40"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-wash text-primary">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-sm font-bold text-ink">{feat.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-muted">{feat.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* PENGENALAN SISTEM ORGAN */}
      <section className="wrap cv-section" aria-labelledby="systems-heading">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="tag">Arsitektur Tubuh Manusia</span>
            <h2 id="systems-heading" className="mt-2 text-2xl font-extrabold text-ink sm:text-3xl">
              Pengenalan Sistem Organ Utama
            </h2>
          </div>
          <Link
            to="/systems"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:underline"
          >
            Lihat Seluruh 12 Sistem Organ
            <IconArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featuredSystems.map((sys) => (
            <article
              key={sys.id}
              className="card flex flex-col justify-between p-5 transition-colors hover:border-primary/40"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary-wash text-primary">
                      <SystemGlyph id={sys.id} className="h-4 w-4" />
                    </span>
                    <span className="latin text-[11px] font-semibold text-primary">
                      {sys.scientificName}
                    </span>
                  </div>
                  {sys.has3DPoCModels && <span className="tag">3D Aktif</span>}
                </div>
                <h3 className="mt-3 text-base font-bold text-ink">{sys.name}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{sys.shortDescription}</p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                <span className="text-[11px] font-medium text-muted">
                  {sys.keyOrgans.length} komponen utama
                </span>
                <Link
                  to={sys.has3DPoCModels ? `/explore?system=${sys.id}` : `/systems#${sys.id}`}
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  {sys.has3DPoCModels ? 'Eksplorasi 3D' : 'Pelajari Sistem'}
                  <IconArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* LEARNING & QUIZ + REFERENCES SECTION */}
      <section className="wrap cv-section" aria-labelledby="learning-cta-heading">
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-3xl bg-gradient-to-br from-primary to-primary-deep p-7 text-white shadow-sm lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
              <IconOrganBrain className="h-3.5 w-3.5" />
              Modul Pembelajaran &amp; Kuis Interaktif
            </div>
            <h2 id="learning-cta-heading" className="mt-4 text-2xl font-extrabold tracking-tight">
              Uji Pemahaman Struktur, Fungsi, dan Sistem Organ
            </h2>
            <p className="mt-2.5 max-w-2xl text-xs leading-relaxed text-blue-100 sm:text-sm">
              Pelajari hubungan kardiopulmonal, neuroanatomi otak, hingga alur pencernaan
              hepatopankreatik, lalu evaluasi pemahaman Anda dengan kuis pilihan ganda beserta
              pembahasan ilmiahnya.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/learning"
                className="btn bg-white text-xs font-bold text-primary hover:bg-primary-wash"
              >
                Mulai Belajar &amp; Kuis
                <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="btn border-white/30 bg-white/12 text-xs font-semibold text-white hover:bg-white/20"
              >
                <IconAnatomyBody className="h-4 w-4" />
                Metodologi Pembelajaran
              </Link>
            </div>
          </div>

          <div className="card-lg p-6 lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary uppercase">
              <IconClinicalBook className="h-4 w-4" />
              Sumber Referensi Anatomi &amp; Fisiologi
            </div>
            <h3 className="mt-2 text-base font-bold text-ink">
              Berlandaskan Literatur Kedokteran Terverifikasi
            </h3>
            <ul className="mt-3.5 space-y-2.5">
              {SCIENTIFIC_SOURCES.map((src) => (
                <li key={src} className="flex items-start gap-2 text-xs leading-relaxed text-muted">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{src}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 flex items-center gap-2 border-t border-line pt-3 text-[11px] text-muted">
              <IconSpecimen3D className="h-3.5 w-3.5 text-primary" />
              <span>Terminologi dwibahasa: Bahasa Indonesia &amp; Latin Medis</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
