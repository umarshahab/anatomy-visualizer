import { useAnatomyStore } from '../stores/anatomyStore';
import { AtlasSelect } from '../../../components/ui/AtlasSelect';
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
      className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2 border-t border-line bg-surface px-3 py-2"
    >
      {/* Biological simulation group */}
      <div className="flex flex-wrap items-center gap-1">
        <AtlasSelect
          ariaLabel="Pilih klip animasi biologis"
          value={activeAnimation}
          onChange={(val) => setActiveAnimation(val as AnimationClipName)}
          size="sm"
          surface="tile"
          menuPlacement="top"
          className="w-[144px]"
          leadingIcon={<IconPulseWave className="h-3.5 w-3.5 text-ok" />}
          options={[
            { value: 'Heartbeat', label: 'Detak jantung' },
            { value: 'Breathing', label: 'Pernapasan' },
          ]}
        />

        <button
          type="button"
          onClick={toggleAnimationPlaying}
          aria-label={animationPlaying ? 'Jeda animasi' : 'Putar animasi'}
          className={`inline-flex h-8 items-center gap-1 px-2.5 text-xs font-medium text-white transition-colors ${
            animationPlaying ? 'bg-ok hover:bg-ok-deep' : 'bg-ink hover:bg-primary'
          }`}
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
          className="inline-flex h-8 w-8 items-center justify-center border border-line text-ink transition-colors hover:border-ink"
        >
          <IconResetCycle className="h-3.5 w-3.5" />
        </button>

        <div
          role="group"
          aria-label="Kecepatan animasi"
          className="hidden items-center border border-line xl:flex"
        >
          {SPEED_OPTIONS.map((spd, idx) => (
            <button
              key={spd}
              type="button"
              onClick={() => setAnimationSpeed(spd)}
              aria-pressed={animationSpeed === spd}
              className={`h-8 px-1.5 text-[11px] font-medium tabular-nums transition-colors ${
                idx > 0 ? 'border-l border-line' : ''
              } ${
                animationSpeed === spd
                  ? 'bg-ink text-white'
                  : 'bg-surface text-muted hover:bg-tile hover:text-ink'
              }`}
            >
              {spd}×
            </button>
          ))}
        </div>
      </div>

      {/* Camera & optics group */}
      <div className="flex flex-wrap items-center gap-1">
        {onToggleAutoRotate && (
          <button
            type="button"
            onClick={onToggleAutoRotate}
            aria-pressed={autoRotate}
            aria-label="Putar otomatis 360 derajat"
            title="Putar otomatis 360°"
            className={`inline-flex h-8 w-8 items-center justify-center border transition-colors ${
              autoRotate
                ? 'border-ok bg-ok-wash text-ok'
                : 'border-line bg-surface text-ink hover:border-ink'
            }`}
          >
            <IconOrbit360 className="h-3.5 w-3.5" />
          </button>
        )}

        <div
          role="group"
          aria-label="Sudut pandang kamera"
          className="flex items-center border border-line"
        >
          {CAMERA_BUTTONS.map((btn, idx) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setCameraPreset(btn.id)}
              aria-pressed={cameraView === btn.id}
              className={`h-8 px-2 text-xs font-medium transition-colors ${
                idx > 0 ? 'border-l border-line' : ''
              } ${
                cameraView === btn.id
                  ? 'bg-ink text-white'
                  : 'bg-surface text-muted hover:bg-tile hover:text-ink'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        <div className="flex items-center border border-line">
          <button
            type="button"
            onClick={() => triggerZoom('in')}
            aria-label="Perbesar tampilan"
            title="Perbesar"
            className="inline-flex h-8 w-8 items-center justify-center bg-surface text-ink transition-colors hover:bg-tile"
          >
            <IconZoomPlus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => triggerZoom('out')}
            aria-label="Perkecil tampilan"
            title="Perkecil"
            className="inline-flex h-8 w-8 items-center justify-center border-l border-line bg-surface text-ink transition-colors hover:bg-tile"
          >
            <IconZoomMinus className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={resetCamera}
          aria-label="Reset posisi kamera"
          title="Reset kamera"
          className="inline-flex h-8 items-center gap-1 border border-line px-2 text-xs font-medium text-ink transition-colors hover:border-ink"
        >
          <IconResetCycle className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Utuh</span>
        </button>
      </div>
    </div>
  );
}
