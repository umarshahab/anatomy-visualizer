import { useAnatomyStore } from '../stores/anatomyStore';
import type { AnimationClipName, CameraPresetView } from '../types/anatomy.types';
import {
  IconOrbit360,
  IconPauseBars,
  IconPlayPulse,
  IconPulseWave,
  IconResetCycle,
  IconZoomMinus,
  IconZoomPlus,
} from '../../../components/icons/AnatomyIcons';

const SPEED_OPTIONS = [0.5, 1.0, 1.5, 2.0];

const CAMERA_BUTTONS: { id: CameraPresetView; label: string }[] = [
  { id: 'front', label: 'Depan' },
  { id: 'side', label: 'Samping' },
  { id: 'back', label: 'Belakang' },
];

interface AnimationControlsProps {
  autoRotate?: boolean;
  onToggleAutoRotate?: () => void;
}

export function AnimationControls({
  autoRotate = false,
  onToggleAutoRotate,
}: AnimationControlsProps) {
  const activeAnimation = useAnatomyStore((s) => s.activeAnimation);
  const animationPlaying = useAnatomyStore((s) => s.animationPlaying);
  const animationSpeed = useAnatomyStore((s) => s.animationSpeed);
  const cameraView = useAnatomyStore((s) => s.cameraView);

  const setActiveAnimation = useAnatomyStore((s) => s.setActiveAnimation);
  const toggleAnimationPlaying = useAnatomyStore((s) => s.toggleAnimationPlaying);
  const resetAnimation = useAnatomyStore((s) => s.resetAnimation);
  const setAnimationSpeed = useAnatomyStore((s) => s.setAnimationSpeed);
  const setCameraPreset = useAnatomyStore((s) => s.setCameraPreset);
  const resetCamera = useAnatomyStore((s) => s.resetCamera);
  const triggerZoom = useAnatomyStore((s) => s.triggerZoom);

  return (
    <div
      role="toolbar"
      aria-label="Kontrol animasi biologis dan kamera 3D"
      className="card flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4"
    >
      {/* Biological Animation Controls */}
      <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
        <div className="flex items-center gap-1.5 rounded-xl border border-line bg-tile px-2.5 py-1.5">
          <IconPulseWave className="h-4 w-4 text-primary" />
          <select
            aria-label="Pilih klip animasi biologis"
            value={activeAnimation}
            onChange={(e) => setActiveAnimation(e.target.value as AnimationClipName)}
            className="bg-transparent text-xs font-semibold text-ink focus:outline-none"
          >
            <option value="Heartbeat">Detak Jantung (Heartbeat)</option>
            <option value="Breathing">Pernapasan (Breathing)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={toggleAnimationPlaying}
          aria-label={animationPlaying ? 'Jeda animasi' : 'Putar animasi'}
          className="btn btn-primary btn-sm min-h-9 rounded-xl"
        >
          {animationPlaying ? (
            <>
              <IconPauseBars className="h-3.5 w-3.5" />
              Jeda
            </>
          ) : (
            <>
              <IconPlayPulse className="h-3.5 w-3.5" />
              Putar
            </>
          )}
        </button>

        <button
          type="button"
          onClick={resetAnimation}
          aria-label="Reset animasi ke posisi awal"
          title="Reset animasi"
          className="btn btn-outline btn-sm min-h-9 rounded-xl"
        >
          <IconResetCycle className="h-3.5 w-3.5 text-primary" />
          <span className="hidden md:inline">Reset</span>
        </button>

        <div
          role="group"
          aria-label="Kecepatan animasi"
          className="hidden items-center rounded-xl border border-line bg-tile p-0.5 lg:flex"
        >
          {SPEED_OPTIONS.map((spd) => (
            <button
              key={spd}
              type="button"
              onClick={() => setAnimationSpeed(spd)}
              aria-pressed={animationSpeed === spd}
              className={`rounded-lg px-2 py-1 font-mono text-[11px] font-semibold transition-all ${
                animationSpeed === spd
                  ? 'bg-surface text-primary shadow-2xs'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {spd}×
            </button>
          ))}
        </div>
      </div>

      {/* Camera & Viewport Controls */}
      <div className="flex flex-wrap items-center gap-1.5">
        {onToggleAutoRotate && (
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-pressed={autoRotate}
            title="Putar model 3D 360° perlahan"
            className={`btn btn-sm min-h-9 rounded-xl ${
              autoRotate ? 'btn-soft border-primary/25' : 'btn-outline'
            }`}
          >
            <IconOrbit360 className="h-4 w-4" />
            <span className="hidden xl:inline">Putar 360°</span>
          </button>
        )}

        <div
          role="group"
          aria-label="Sudut pandang kamera"
          className="flex items-center rounded-xl border border-line bg-tile p-0.5"
        >
          {CAMERA_BUTTONS.map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setCameraPreset(btn.id)}
              aria-pressed={cameraView === btn.id}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                cameraView === btn.id
                  ? 'bg-primary text-white shadow-2xs'
                  : 'text-muted hover:text-ink'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => triggerZoom('in')}
          aria-label="Perbesar tampilan (Zoom In)"
          title="Zoom In"
          className="btn btn-outline h-9 min-h-9 w-9 rounded-xl px-0"
        >
          <IconZoomPlus className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={() => triggerZoom('out')}
          aria-label="Perkecil tampilan (Zoom Out)"
          title="Zoom Out"
          className="btn btn-outline h-9 min-h-9 w-9 rounded-xl px-0"
        >
          <IconZoomMinus className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset posisi kamera"
          title="Reset Kamera"
          className="btn btn-outline btn-sm min-h-9 rounded-xl"
        >
          <IconResetCycle className="h-3.5 w-3.5 text-primary" />
          <span className="hidden sm:inline">Reset Kamera</span>
        </button>
      </div>
    </div>
  );
}
