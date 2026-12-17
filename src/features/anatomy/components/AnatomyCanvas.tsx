import React, { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { HumanModel } from './HumanModel';
import { CameraControls } from './CameraControls';
import { useAnatomyStore } from '../stores/anatomyStore';
import { isWebGLAvailable } from '../utils/modelLoader';
import { getOrganById } from '../../../data/organs.data';
import { resolveMeshNameToOrgan } from '../utils/organMapping';
import {
  IconIsolateTarget,
  IconMedicalNotice,
  IconPulseWave,
  IconSpinner,
} from '../../../components/icons/AnatomyIcons';

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; onRetry: () => void },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode; onRetry: () => void }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      errorMessage: error.message || 'Gagal memuat model anatomi 3D.',
    };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          role="alert"
          className="stage-medical flex h-full w-full flex-col items-center justify-center p-6 text-center"
        >
          <div className="card max-w-md p-6">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-warn-wash text-warn">
              <IconMedicalNotice className="h-6 w-6" />
            </div>
            <h3 className="text-base font-bold text-ink">Model 3D Belum Dapat Dimuat</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                this.props.onRetry();
              }}
              className="btn btn-primary btn-sm mt-4"
            >
              Muat Ulang Viewport 3D
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

interface AnatomyCanvasProps {
  compactPreview?: boolean;
  autoRotate?: boolean;
}

export function AnatomyCanvas({
  compactPreview = false,
  autoRotate = compactPreview,
}: AnatomyCanvasProps) {
  const webglSupported = useMemo(() => isWebGLAvailable(), []);
  const selectedGender = useAnatomyStore((s) => s.selectedGender);
  const hoveredOrganId = useAnatomyStore((s) => s.hoveredOrgan);
  const hoveredMeshName = useAnatomyStore((s) => s.hoveredMeshName);
  const selectedOrganId = useAnatomyStore((s) => s.selectedOrgan);
  const activeAnimation = useAnatomyStore((s) => s.activeAnimation);
  const animationPlaying = useAnatomyStore((s) => s.animationPlaying);
  const modelLoadingStatus = useAnatomyStore((s) => s.modelLoadingStatus);
  const setModelLoadingStatus = useAnatomyStore((s) => s.setModelLoadingStatus);
  const focusSelectedOrgan = useAnatomyStore((s) => s.focusSelectedOrgan);
  const [retryKey, setRetryKey] = useState(0);

  const containerRef = useRef<HTMLDivElement>(null);
  const [isInViewport, setIsInViewport] = useState(true);
  const [isTabActive, setIsTabActive] = useState(() =>
    typeof document !== 'undefined' ? !document.hidden : true
  );

  // Jeda render WebGL otomatis saat canvas berada di luar layar agar scroll tetap 60fps
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) {
          setIsInViewport(entry.isIntersecting);
        }
      },
      { rootMargin: '80px 0px', threshold: 0 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Jeda render WebGL saat tab browser tidak aktif
  useEffect(() => {
    const handleVisibility = () => setIsTabActive(!document.hidden);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  useEffect(() => {
    setModelLoadingStatus('loading');
  }, [selectedGender, retryKey, setModelLoadingStatus]);

  const hoveredOrgan = getOrganById(hoveredOrganId);
  const hoveredResolved = resolveMeshNameToOrgan(hoveredMeshName);
  const selectedOrgan = getOrganById(selectedOrganId);
  const isRenderActive = isInViewport && isTabActive;

  if (!webglSupported) {
    return (
      <div
        role="region"
        aria-label="Alternatif teks ketika WebGL tidak tersedia"
        className="stage-medical flex h-full w-full flex-col items-center justify-center p-6 text-center"
      >
        <div className="card max-w-md p-6">
          <IconMedicalNotice className="mx-auto h-8 w-8 text-primary" />
          <h3 className="mt-3 text-base font-bold text-ink">
            WebGL Tidak Tersedia pada Perangkat Ini
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Peramban Anda tidak mengaktifkan akselerasi grafis WebGL. Anda tetap dapat mempelajari
            seluruh struktur, fungsi, dan mekanisme kerja organ melalui panel daftar organ serta
            halaman Pustaka Organ.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="application"
      aria-label={`Viewport 3D Anatomi Manusia (${
        selectedGender === 'male' ? 'Laki-laki' : 'Perempuan'
      }). Gunakan mouse atau sentuhan untuk memutar, zoom, dan klik organ untuk melihat penjelasan anatomi.`}
      className="stage-medical relative h-full w-full overflow-hidden"
    >
      {/* Top Floating Medical HUD Badges (full explorer mode) */}
      {!compactPreview && (
        <div className="pointer-events-none absolute top-3.5 right-3.5 left-3.5 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/95 px-3 py-1 text-xs font-semibold text-ink shadow-xs">
              <span className="h-2 w-2 rounded-full bg-primary" />
              Model: {selectedGender === 'male' ? 'Laki-laki' : 'Perempuan'}
            </span>
            {animationPlaying && (
              <span className="hidden items-center gap-1.5 rounded-full border border-ok/20 bg-ok-wash px-2.5 py-1 text-[11px] font-semibold text-ok shadow-xs sm:inline-flex">
                <IconPulseWave className="h-3.5 w-3.5" />
                {activeAnimation === 'Heartbeat' ? 'Detak Jantung' : 'Pernapasan'}
              </span>
            )}
          </div>

          {selectedOrgan && (
            <button
              type="button"
              onClick={focusSelectedOrgan}
              className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/90 bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow-xs transition hover:bg-primary hover:text-white"
              title="Arahkan kamera fokus ke organ terpilih"
            >
              <IconIsolateTarget className="h-3.5 w-3.5" />
              Fokus ke {selectedOrgan.name}
            </button>
          )}
        </div>
      )}

      {/* Pure React DOM Loading Overlay */}
      {modelLoadingStatus === 'loading' && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#E3ECF6]/75"
        >
          <div className="flex items-center gap-2.5 rounded-2xl border border-line bg-white/95 px-4 py-3 shadow-md">
            <IconSpinner className="h-4 w-4 animate-spin text-primary" />
            <span className="text-xs font-semibold text-ink">Memuat Model Anatomi 3D…</span>
          </div>
        </div>
      )}

      {/* Live Hover Organ & Sub-structure Tooltip */}
      {hoveredOrgan && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
          <div className="rounded-xl border border-line bg-white/95 px-3.5 py-2 text-center shadow-md">
            <p className="text-xs font-bold text-ink">
              {hoveredResolved?.subStructure
                ? `${hoveredOrgan.name} — ${hoveredResolved.subStructure.name}`
                : hoveredOrgan.name}
            </p>
            <p className="latin text-[11px] text-primary">
              {hoveredResolved?.subStructure
                ? hoveredResolved.subStructure.scientificName
                : hoveredOrgan.scientificName}
            </p>
          </div>
        </div>
      )}

      <CanvasErrorBoundary onRetry={() => setRetryKey((k) => k + 1)}>
        <Canvas
          key={retryKey}
          frameloop={isRenderActive ? 'always' : 'demand'}
          dpr={compactPreview ? [1, 1.5] : [1, 2]}
          camera={{ position: [0, 1.1, 2.25], fov: 40, near: 0.05, far: 25 }}
          gl={{ antialias: true, powerPreference: 'high-performance', alpha: true }}
        >
          {/* Balanced Medical Studio 3-Point Lighting (Original 3D setup preserved) */}
          <ambientLight intensity={0.85} color="#F8FAFC" />
          <hemisphereLight args={['#FFFFFF', '#CBD5E1', 0.65]} />
          <directionalLight position={[2.6, 3.4, 3.2]} intensity={1.35} color="#FFFFFF" />
          <directionalLight position={[-2.4, 2.0, -2.2]} intensity={0.65} color="#DBEAFE" />
          <directionalLight position={[0, 1.5, -3.0]} intensity={0.45} color="#E0F2FE" />

          <Suspense fallback={null}>
            <HumanModel />
            <ContactShadows
              key={selectedGender}
              frames={3}
              resolution={256}
              position={[0, 0.002, 0]}
              opacity={0.28}
              scale={2.2}
              blur={2.2}
              far={1.6}
              color="#1E3A5F"
            />
          </Suspense>

          {/* Subtle Anatomical Floor Reference Ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} raycast={() => {}}>
            <ringGeometry args={[0.36, 0.385, 64]} />
            <meshBasicMaterial color="#93C5FD" transparent opacity={0.45} />
          </mesh>

          <CameraControls autoRotate={autoRotate && isRenderActive} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
