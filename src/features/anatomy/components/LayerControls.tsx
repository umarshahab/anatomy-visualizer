import { AVAILABLE_POC_LAYERS } from '../../../data/layers.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import {
  IconIsolateTarget,
  IconResetCycle,
  IconVisibilityOff,
  IconVisibilityOn,
} from '../../../components/icons/AnatomyIcons';

export function LayerControls() {
  const visibleLayers = useAnatomyStore((s) => s.visibleLayers);
  const skinOpacity = useAnatomyStore((s) => s.skinOpacity);
  const skeletalOpacity = useAnatomyStore((s) => s.skeletalOpacity);
  const muscularOpacity = useAnatomyStore((s) => s.muscularOpacity);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);
  const selectedOrgan = useAnatomyStore((s) => s.selectedOrgan);
  const toggleLayer = useAnatomyStore((s) => s.toggleLayer);
  const setSkinOpacity = useAnatomyStore((s) => s.setSkinOpacity);
  const setSkeletalOpacity = useAnatomyStore((s) => s.setSkeletalOpacity);
  const setMuscularOpacity = useAnatomyStore((s) => s.setMuscularOpacity);
  const hideNonSelectedOrgans = useAnatomyStore((s) => s.hideNonSelectedOrgans);
  const restoreAllOrgans = useAnatomyStore((s) => s.restoreAllOrgans);

  const sliderConfig: Record<
    string,
    { label: string; value: number; min: number; max: number; step: number; onChange: (v: number) => void }
  > = {
    skin: {
      label: 'Transparansi kulit',
      value: skinOpacity,
      min: 0.08,
      max: 0.75,
      step: 0.02,
      onChange: setSkinOpacity,
    },
    muscular: {
      label: 'Opasitas sistem otot',
      value: muscularOpacity,
      min: 0.1,
      max: 1.0,
      step: 0.05,
      onChange: setMuscularOpacity,
    },
    skeletal: {
      label: 'Opasitas sistem rangka',
      value: skeletalOpacity,
      min: 0.1,
      max: 1.0,
      step: 0.05,
      onChange: setSkeletalOpacity,
    },
  };

  return (
    <section aria-labelledby="lapisan-heading" className="border-b border-line py-4">
      <h2 id="lapisan-heading" className="mb-2.5 px-4 font-sans text-xs font-semibold text-ink">
        Lapisan tubuh
      </h2>

      <div className="divide-y divide-line border-t border-b border-line">
        {AVAILABLE_POC_LAYERS.map((layer) => {
          const isVisible = visibleLayers.includes(layer.id);
          const slider = sliderConfig[layer.id];

          return (
            <div key={layer.id} className="px-4 py-2.5">
              <button
                type="button"
                onClick={() => toggleLayer(layer.id)}
                aria-pressed={isVisible}
                className="flex w-full items-center justify-between gap-2 text-left"
              >
                <div className="min-w-0">
                  <p
                    className={`truncate text-[13px] ${
                      isVisible ? 'font-medium text-ink' : 'font-normal text-muted'
                    }`}
                  >
                    {layer.name}
                  </p>
                  <p className="latin truncate text-[12px] leading-tight text-muted">
                    {layer.scientificLabel}
                  </p>
                </div>
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center transition-colors ${
                    isVisible ? 'text-primary' : 'text-muted/60'
                  }`}
                >
                  {isVisible ? (
                    <IconVisibilityOn className="h-4 w-4" />
                  ) : (
                    <IconVisibilityOff className="h-4 w-4" />
                  )}
                </span>
              </button>

              {isVisible && slider && (
                <div className="mt-1.5 pt-1">
                  <div className="flex items-center justify-between text-[11px] text-muted">
                    <label htmlFor={`${layer.id}-opacity`}>{slider.label}</label>
                    <span className="font-medium text-ink tabular-nums">
                      {Math.round(slider.value * 100)}%
                    </span>
                  </div>
                  <input
                    id={`${layer.id}-opacity`}
                    type="range"
                    min={slider.min}
                    max={slider.max}
                    step={slider.step}
                    value={slider.value}
                    onChange={(e) => slider.onChange(parseFloat(e.target.value))}
                    aria-label={slider.label}
                    className="instrument-range"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 px-4">
        <button
          type="button"
          disabled={!selectedOrgan}
          onClick={hideNonSelectedOrgans}
          className="btn btn-outline btn-sm"
          title="Sembunyikan organ selain yang sedang dipilih"
        >
          <IconIsolateTarget className="h-3.5 w-3.5 text-primary" />
          Isolasi
        </button>

        <button
          type="button"
          disabled={hiddenOrgans.length === 0 && visibleLayers.includes('internal_organs')}
          onClick={restoreAllOrgans}
          className="btn btn-outline btn-sm tabular-nums"
          title="Tampilkan kembali seluruh organ yang disembunyikan"
        >
          <IconResetCycle className="h-3.5 w-3.5 text-ink" />
          Pulihkan ({hiddenOrgans.length})
        </button>
      </div>
    </section>
  );
}
