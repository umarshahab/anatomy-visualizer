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
          <div className="max-w-md border border-line bg-surface p-6">
            <IconMedicalNotice className="mx-auto mb-3 h-7 w-7 text-primary" />
            <h3 className="text-base font-semibold text-ink">Model 3D belum dapat dimuat</h3>
            <p className="mt-2 text-xs leading-relaxed text-muted">{this.state.errorMessage}</p>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, errorMessage: '' });
                this.props.onRetry();
              }}
              className="btn btn-primary btn-sm mt-4"
            >
              Muat ulang viewport 3D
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

  // Jeda render WebGL otomatis saat canvas berada di luar layar agar scroll tetap mulus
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
        <div className="max-w-md border border-line bg-surface p-6">
          <IconMedicalNotice className="mx-auto h-7 w-7 text-primary" />
          <h3 className="mt-3 text-base font-semibold text-ink">
            WebGL tidak tersedia pada perangkat ini
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Peramban Anda tidak mengaktifkan akselerasi grafis WebGL. Struktur, fungsi, dan
            mekanisme organ tetap dapat dipelajari melalui panel daftar organ serta halaman
            Pustaka Organ.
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
      {/* Subtle optical specimen registration ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 left-3 z-10 h-3 w-3 border-t border-l border-ink/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3 right-3 z-10 h-3 w-3 border-t border-r border-ink/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 z-10 h-3 w-3 border-b border-l border-ink/20"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3 bottom-3 z-10 h-3 w-3 border-r border-b border-ink/20"
      />

      {/* Minimal top optical HUD strip (full explorer mode) */}
      {!compactPreview && (
        <div className="pointer-events-none absolute top-4 right-5 left-5 z-10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-3 text-xs text-ink">
            <span className="inline-flex items-center gap-2 border border-line bg-surface/92 px-2.5 py-1 font-medium">
              <span className="h-1.5 w-1.5 bg-ink" />
              Spesimen {selectedGender === 'male' ? 'laki-laki' : 'perempuan'}
            </span>
            {animationPlaying && (
              <span className="hidden items-center gap-1.5 border border-ok/25 bg-ok-wash/95 px-2.5 py-1 text-[11px] font-medium text-ok sm:inline-flex">
                <IconPulseWave className="h-3.5 w-3.5" />
                {activeAnimation === 'Heartbeat' ? 'Siklus detak jantung' : 'Siklus pernapasan'}
              </span>
            )}
          </div>

          {selectedOrgan && (
            <button
              type="button"
              onClick={focusSelectedOrgan}
              className="group pointer-events-auto inline-flex items-center gap-1.5 border border-line-strong/70 bg-surface/95 px-3 py-1 text-xs font-medium text-ink transition-colors hover:border-ink hover:bg-ink hover:text-white"
              title="Arahkan kamera fokus ke organ terpilih"
            >
              <IconIsolateTarget className="h-3.5 w-3.5 text-primary transition-colors group-hover:text-white" />
              Fokus ke {selectedOrgan.name}
            </button>
          )}
        </div>
      )}

      {/* Flat quiet loading scrim */}
      {modelLoadingStatus === 'loading' && (
        <div
          role="status"
          className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-[#E4E7E4]/82"
        >
          <div className="flex items-center gap-2.5 border border-line bg-surface px-4 py-2.5">
            <IconSpinner className="h-4 w-4 animate-spin text-primary" />
            <span className="text-xs font-medium text-ink">Memuat spesimen 3D…</span>
          </div>
        </div>
      )}

      {/* Live Hover Organ & Sub-structure Plaque */}
      {hoveredOrgan && (
        <div className="pointer-events-none absolute bottom-4 left-1/2 z-10 -translate-x-1/2">
          <div className="border border-ink/25 bg-surface/96 px-3.5 py-2 text-center">
            <p className="text-xs font-semibold text-ink">
              {hoveredResolved?.subStructure
                ? `${hoveredOrgan.name}, ${hoveredResolved.subStructure.name}`
                : hoveredOrgan.name}
            </p>
            <p className="latin text-[12px] text-primary">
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
          {/* Neutral Museum Studio 3-Point Lighting */}
          <ambientLight intensity={0.82} color="#FAFBF9" />
          <hemisphereLight args={['#FFFFFF', '#C6CCC8', 0.62]} />
          <directionalLight position={[2.6, 3.4, 3.2]} intensity={1.38} color="#FFFFFF" />
          <directionalLight position={[-2.4, 2.0, -2.2]} intensity={0.62} color="#E6ECEA" />
          <directionalLight position={[0, 1.5, -3.0]} intensity={0.44} color="#ECEEEB" />

          <Suspense fallback={null}>
            <HumanModel />
            <ContactShadows
              key={selectedGender}
              frames={3}
              resolution={256}
              position={[0, 0.002, 0]}
              opacity={0.3}
              scale={2.2}
              blur={2.2}
              far={1.6}
              color="#1A2024"
            />
          </Suspense>

          {/* Calibrated Architectural Graphite Turntable Ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} raycast={() => {}}>
            <ringGeometry args={[0.355, 0.365, 96]} />
            <meshBasicMaterial color="#5E686D" transparent opacity={0.34} />
          </mesh>

          <CameraControls autoRotate={autoRotate && isRenderActive} />
        </Canvas>
      </CanvasErrorBoundary>
    </div>
  );
}
