import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { OrganSelector } from '../features/anatomy/components/OrganSelector';

const AnatomyCanvas = lazy(() =>
  import('../features/anatomy/components/AnatomyCanvas').then((m) => ({
    default: m.AnatomyCanvas,
  }))
);
import { OrganInfoPanel } from '../features/anatomy/components/OrganInfoPanel';
import { AnimationControls } from '../features/anatomy/components/AnimationControls';
import { useAnatomyStore } from '../features/anatomy/stores/anatomyStore';
import { getOrganById, getOrganBySlug } from '../data/organs.data';
import { BODY_SYSTEMS_DATA } from '../data/systems.data';
import { useDialogA11y } from '../hooks/useDialogA11y';
import { IconCross, IconInfoNote, IconPanelToggle } from '../components/icons/AnatomyIcons';
import type { BodySystemId, Gender } from '../features/anatomy/types/anatomy.types';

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
    <div className="relative flex h-[calc(100dvh-4rem)] w-full flex-col overflow-hidden p-2 sm:p-3">
      {/* Desktop 3-Column Floating Clinical Workstation */}
      <div className="relative flex min-h-0 flex-1 gap-2.5 sm:gap-3">
        {/* LEFT SIDEBAR (Desktop) */}
        <aside
          aria-label="Kontrol tubuh, lapisan, dan daftar organ"
          className="card hidden w-76 shrink-0 overflow-hidden lg:block xl:w-80"
        >
          <OrganSelector />
        </aside>

        {/* CENTER 3D VIEWPORT + BOTTOM FLOATING TOOLBAR */}
        <div className="relative flex min-w-0 flex-1 flex-col gap-2.5">
          <div className="relative min-h-0 flex-1 overflow-hidden rounded-2xl border border-white/85 shadow-[0_14px_34px_-16px_rgba(15,40,80,0.14)]">
            <Suspense
              fallback={
                <div className="stage-medical flex h-full w-full items-center justify-center text-xs font-semibold text-primary">
                  Memuat Viewport Anatomi 3D…
                </div>
              }
            >
              <AnatomyCanvas autoRotate={autoRotate} />
            </Suspense>

            {/* Mobile Floating Drawer Triggers */}
            <div className="pointer-events-none absolute right-3 bottom-3 left-3 z-20 flex items-center justify-between gap-2 lg:hidden">
              <button
                ref={leftTriggerRef}
                type="button"
                onClick={() => {
                  setMobileRightOpen(false);
                  setMobileLeftOpen(true);
                }}
                aria-haspopup="dialog"
                className="pointer-events-auto inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-line bg-white/95 px-3.5 py-2 text-xs font-bold text-ink shadow-md"
              >
                <IconPanelToggle className="h-4 w-4 text-primary" />
                Tubuh &amp; Organ
              </button>

              <button
                ref={rightTriggerRef}
                type="button"
                onClick={() => {
                  setMobileLeftOpen(false);
                  setMobileRightOpen(true);
                }}
                aria-haspopup="dialog"
                className="pointer-events-auto inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-bold text-white shadow-md"
              >
                <IconInfoNote className="h-4 w-4" />
                {selectedOrgan ? `Info: ${selectedOrgan.name}` : 'Detail Organ'}
              </button>
            </div>
          </div>

          <AnimationControls
            autoRotate={autoRotate}
            onToggleAutoRotate={() => setAutoRotate((prev) => !prev)}
          />
        </div>

        {/* RIGHT SIDEBAR (Desktop) */}
        <aside
          aria-label="Panel informasi organ terpilih"
          className="card hidden w-88 shrink-0 overflow-hidden lg:block xl:w-96"
        >
          <OrganInfoPanel />
        </aside>
      </div>

      {/* MOBILE LEFT DRAWER */}
      {mobileLeftOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/45"
            aria-hidden="true"
            onClick={closeLeft}
          />
          <div
            ref={leftDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Kontrol tubuh dan daftar organ"
            className="relative z-10 flex h-full w-84 max-w-[88vw] flex-col bg-surface shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <span className="text-sm font-bold text-ink">Kontrol Tubuh &amp; Organ</span>
              <button
                type="button"
                onClick={closeLeft}
                aria-label="Tutup panel kontrol"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-tile hover:text-ink"
              >
                <IconCross className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <OrganSelector />
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM SHEET FOR ORGAN INFO */}
      {mobileRightOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-end lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/45"
            aria-hidden="true"
            onClick={closeRight}
          />
          <div
            ref={rightDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Informasi anatomi organ"
            className="relative z-10 flex max-h-[82vh] w-full flex-col rounded-t-3xl bg-surface shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
              <span className="text-sm font-bold text-ink">Informasi Anatomi Organ</span>
              <button
                type="button"
                onClick={closeRight}
                aria-label="Tutup panel informasi organ"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-muted hover:bg-tile hover:text-ink"
              >
                <IconCross className="h-5 w-5" />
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
