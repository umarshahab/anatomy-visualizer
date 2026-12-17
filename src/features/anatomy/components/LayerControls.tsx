import { AVAILABLE_POC_LAYERS } from '../../../data/layers.data';
import { useAnatomyStore } from '../stores/anatomyStore';
import {
  IconIsolateTarget,
  IconLayerSlice,
  IconResetCycle,
  IconVisibilityOff,
  IconVisibilityOn,
} from '../../../components/icons/AnatomyIcons';

export function LayerControls() {
  const visibleLayers = useAnatomyStore((s) => s.visibleLayers);
  const skinOpacity = useAnatomyStore((s) => s.skinOpacity);
  const hiddenOrgans = useAnatomyStore((s) => s.hiddenOrgans);
  const selectedOrgan = useAnatomyStore((s) => s.selectedOrgan);
  const toggleLayer = useAnatomyStore((s) => s.toggleLayer);
  const setSkinOpacity = useAnatomyStore((s) => s.setSkinOpacity);
  const hideNonSelectedOrgans = useAnatomyStore((s) => s.hideNonSelectedOrgans);
  const restoreAllOrgans = useAnatomyStore((s) => s.restoreAllOrgans);

  const skinVisible = visibleLayers.includes('skin');

  return (
    <section
      aria-labelledby="lapisan-heading"
      className="space-y-3 rounded-2xl border border-line bg-tile p-3.5"
    >
      <div className="flex items-center gap-1.5 text-xs font-bold text-ink">
        <IconLayerSlice className="h-4 w-4 text-primary" />
        <h2 id="lapisan-heading">Kontrol Lapisan Tubuh</h2>
      </div>

      <div className="space-y-2">
        {AVAILABLE_POC_LAYERS.map((layer) => {
          const isVisible = visibleLayers.includes(layer.id);
          return (
            <button
              key={layer.id}
              type="button"
              onClick={() => toggleLayer(layer.id)}
              aria-pressed={isVisible}
              className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
                isVisible
                  ? 'border-primary/25 bg-surface text-ink shadow-2xs'
                  : 'border-line bg-surface/50 text-muted'
              }`}
            >
              <div className="min-w-0">
                <p className="text-xs font-semibold">{layer.name}</p>
                <p className="latin truncate text-[10px] text-muted">{layer.scientificLabel}</p>
              </div>
              <span
                className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                  isVisible ? 'bg-primary-wash text-primary' : 'bg-tile text-muted'
                }`}
              >
                {isVisible ? (
                  <IconVisibilityOn className="h-4 w-4" />
                ) : (
                  <IconVisibilityOff className="h-4 w-4" />
                )}
              </span>
            </button>
          );
        })}
      </div>

      {skinVisible && (
        <div className="rounded-xl border border-line/70 bg-surface px-3 py-2.5">
          <div className="mb-1.5 flex items-center justify-between text-[11px] text-muted">
            <label htmlFor="skin-opacity" className="font-medium">
              Transparansi Kulit
            </label>
            <span className="font-mono font-semibold text-primary tabular-nums">
              {Math.round(skinOpacity * 100)}%
            </span>
          </div>
          <input
            id="skin-opacity"
            type="range"
            min={0.08}
            max={0.75}
            step={0.02}
            value={skinOpacity}
            onChange={(e) => setSkinOpacity(parseFloat(e.target.value))}
            aria-label="Atur tingkat transparansi permukaan kulit"
            className="h-1.5 w-full cursor-pointer accent-primary"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-2">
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
          className="btn btn-outline btn-sm"
          title="Tampilkan kembali seluruh organ yang disembunyikan"
        >
          <IconResetCycle className="h-3.5 w-3.5 text-primary" />
          Pulihkan ({hiddenOrgans.length})
        </button>
      </div>
    </section>
  );
}
