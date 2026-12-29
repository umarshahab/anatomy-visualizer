import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OrganSelector } from '../features/anatomy/components/OrganSelector';
import { OrganInfoPanel } from '../features/anatomy/components/OrganInfoPanel';
import { AnimationControls } from '../features/anatomy/components/AnimationControls';
import { useAnatomyStore } from '../features/anatomy/stores/anatomyStore';
import { getOrganById, getOrganBySlug } from '../data/organs.data';
import { BODY_SYSTEMS_DATA } from '../data/systems.data';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { IconCross, IconInfoNote, IconPanelToggle } from '../components/icons/AnatomyIcons';
import type { BodySystemId, Gender } from '../features/anatomy/types/anatomy.types';

const AnatomyCanvas = lazy(() =>
  import('../features/anatomy/components/AnatomyCanvas').then((m) => ({
    default: m.AnatomyCanvas,
  }))
);

export function ExplorePage() {
  const [searchParams] = useSearchParams();
  const [mobileLeftOpen, setMobileLeftOpen] = useState(false);
  const [mobileRightOpen, setMobileRightOpen] = useState(false);
  const [autoRotate, setAutoRotate] = useState(false);

  const leftTriggerRef = useRef<HTMLButtonElement>(null);
  const rightTriggerRef = useRef<HTMLButtonElement>(null);
  const leftDialogRef = useRef<HTMLDivElement>(null);
  const rightDialogRef = useRef<HTMLDivElement>(null);
  const closeLeft = useCallback(() => setMobileLeftOpen(false), []);
  const closeRight = useCallback(() => setMobileRightOpen(false), []);

  useDialogA11y(mobileLeftOpen, closeLeft, leftDialogRef, leftTriggerRef);
  useDialogA11y(mobileRightOpen, closeRight, rightDialogRef, rightTriggerRef);

  const selectedOrganId = useAnatomyStore((s) => s.selectedOrgan);
  const selectOrgan = useAnatomyStore((s) => s.selectOrgan);
  const setSelectedSystem = useAnatomyStore((s) => s.setSelectedSystem);
  const setSelectedGender = useAnatomyStore((s) => s.setSelectedGender);

  const selectedOrgan = getOrganById(selectedOrganId);

  useEffect(() => {
    const genderParam = searchParams.get('gender');
    if (genderParam === 'male' || genderParam === 'female') {
      setSelectedGender(genderParam as Gender);
    }

    const systemParam = searchParams.get('system');
    if (systemParam) {
      const validSys = BODY_SYSTEMS_DATA.find(
        (s) => s.id === systemParam && s.has3DPoCModels
      );
      if (validSys) {
        setSelectedSystem(validSys.id as BodySystemId);
      }
    }

    const organParam = searchParams.get('organ');
    if (organParam) {
      const target = getOrganById(organParam) ?? getOrganBySlug(organParam);
      if (target && (target.models.male || target.models.female)) {
        selectOrgan(target.id, null, true);
      }
    }
  }, [searchParams, selectOrgan, setSelectedGender, setSelectedSystem]);

  return (
    <div className="relative flex h-[calc(100dvh-3.5rem)] w-full flex-col overflow-hidden bg-surface">
      {/* Flush 3-column precision workstation locked by 1px architectural hairlines */}
      <div className="relative flex min-h-0 flex-1">
        {/* LEFT INSPECTOR RAIL (Desktop) */}
        <aside
          aria-label="Kontrol tubuh, lapisan, dan daftar organ"
          className="hidden w-64 shrink-0 overflow-hidden border-r border-line bg-surface lg:block xl:w-[272px]"
        >
          <OrganSelector />
        </aside>

        {/* CENTER 3D SPECIMEN STAGE + DOCKED INSTRUMENT BAR */}
        <div className="relative flex min-w-0 flex-1 flex-col">
          <div className="relative min-h-0 flex-1 overflow-hidden">
            <Suspense
              fallback={
                <div className="stage-medical flex h-full w-full items-center justify-center text-xs font-medium text-muted">
                  Memuat viewport anatomi 3D…
                </div>
              }
            >
              <AnatomyCanvas autoRotate={autoRotate} />
            </Suspense>

            {/* Mobile drawer triggers */}
            <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2 lg:hidden">
              <button
                ref={leftTriggerRef}
                type="button"
                onClick={() => {
                  setMobileRightOpen(false);
                  setMobileLeftOpen(true);
                }}
                aria-haspopup="dialog"
                className="pointer-events-auto inline-flex min-h-10 items-center gap-1.5 border border-line-strong bg-surface/96 px-3.5 py-2 text-xs font-medium text-ink"
              >
                <IconPanelToggle className="h-4 w-4 text-primary" />
                Lapisan &amp; organ
              </button>

              <button
                ref={rightTriggerRef}
                type="button"
                onClick={() => {
                  setMobileLeftOpen(false);
                  setMobileRightOpen(true);
                }}
                aria-haspopup="dialog"
                className="pointer-events-auto inline-flex min-h-10 items-center gap-1.5 bg-ink px-3.5 py-2 text-xs font-medium text-white"
              >
                <IconInfoNote className="h-4 w-4" />
                {selectedOrgan ? selectedOrgan.name : 'Detail organ'}
              </button>
            </div>
          </div>

          <AnimationControls
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
          />
        </div>

        {/* RIGHT ANATOMICAL DOSSIER RAIL (Desktop) */}
        <aside
          aria-label="Panel informasi organ terpilih"
          className="hidden w-80 shrink-0 overflow-hidden border-l border-line bg-surface lg:block xl:w-[340px]"
        >
          <OrganInfoPanel />
        </aside>
      </div>

      {/* MOBILE LEFT DRAWER */}
      {mobileLeftOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-ink/45"
            aria-hidden="true"
            onClick={closeLeft}
          />
          <div
            ref={leftDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Kontrol tubuh dan daftar organ"
            className="relative z-10 flex h-full w-80 max-w-[88vw] flex-col border-r border-line bg-surface"
          >
            <div className="flex h-12 items-center justify-between border-b border-line px-4">
              <span className="text-xs font-semibold text-ink">Lapisan &amp; organ</span>
              <button
                type="button"
                onClick={closeLeft}
                aria-label="Tutup panel kontrol"
                className="inline-flex h-8 w-8 items-center justify-center text-muted hover:bg-tile hover:text-ink"
              >
                <IconCross className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <OrganSelector />
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM SHEET FOR ORGAN DOSSIER */}
      {mobileRightOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-ink/45"
            aria-hidden="true"
            onClick={closeRight}
          />
          <div
            ref={rightDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Informasi anatomi organ"
            className="relative z-10 flex max-h-[82vh] w-full flex-col border-t border-line bg-surface"
          >
            <div className="flex h-12 items-center justify-between border-b border-line px-4">
              <span className="text-xs font-semibold text-ink">Catatan anatomi</span>
              <button
                type="button"
                onClick={closeRight}
                aria-label="Tutup panel informasi organ"
                className="inline-flex h-8 w-8 items-center justify-center text-muted hover:bg-tile hover:text-ink"
              >
                <IconCross className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto">
              <OrganInfoPanel />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
