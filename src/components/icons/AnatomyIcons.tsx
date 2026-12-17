import type { SVGProps } from 'react';
import type { BodySystemId } from '../../features/anatomy/types/anatomy.types';

export type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

/* ============================================================================
 * 1. IKON ANATOMI ORGAN SPESIFIK (Duotone klinis, 24x24)
 * ========================================================================== */

/** Jantung anatomis: ventrikel miring ke apeks + lengkung aorta & vena kava */
export function IconOrganHeart(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M9.5 6.5V3.5h2.5v2.5M14.5 7V4.2M8.2 9C5.8 9.2 4.5 11.4 4.8 14c.5 3.6 3.5 5.8 7.5 7.5 3.8-1.9 6.2-4.8 6.4-8.4.2-2.9-1.4-5.1-4.2-5.4-1.7-.2-3 .5-4 1.3H8.2z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M10 9.5c1.5 1.4 2.5 3.5 2.5 6.5M11.5 12.2c1.6-.6 3.2-.5 4.8.3" />
    </svg>
  );
}

/** Paru-paru bilateral dengan cincin trakea & cabang bronkus */
export function IconOrganLungs(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5v7.5M10.5 5.5h3M10.5 7.8h3" />
      <path
        d="M10 9.2c-2.6.3-5.2 3.2-5.8 7.2-.4 2.3.8 3.8 2.8 3.6 1.8-.2 3-.9 3-2.8V9.2zM14 9.2c2.6.3 5.2 3.2 5.8 7.2.4 2.3-.8 3.8-2.8 3.6-1.8-.2-3-.9-3-2.8V9.2z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12 11l-3.4 2.6M12 11l3.4 2.6" />
    </svg>
  );
}

/** Otak: hemisfer serebrum dengan sulkus, serebelum & batang otak */
export function IconOrganBrain(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M8.5 5C5.6 5 3.8 7.2 4 10c.1 1.3.7 2.2 1.6 2.8-.2 1.8.9 3.3 2.7 3.7 1.1.2 2.4.1 3.7-.3 1.4.4 2.6.3 3.7-.1 1.9-.6 3.8-2.2 4.1-4.8.4-3.3-1.8-6.3-5.5-6.3-1.5 0-2.6.4-3.4 1-.7-.6-1.4-1-2.4-1z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M11 6c-.4 2.2.4 4.1 2 5M7.2 9.5c1.1-.4 2.1 0 2.8.8M15 9c-.8.7-1.1 1.7-.7 2.7M12.5 16.4l.8 3.6h2.2l-.4-3.6" />
    </svg>
  );
}

/** Hati (Hepar): lobus kanan besar & lobus kiri meruncing dengan ligamen falsiformis */
export function IconOrganLiver(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M4.2 10.2C4.6 7.4 7.3 5.8 11.2 6c3.7.2 6.8 1.4 8.4 3.1.8.8.4 2.2-.8 2.8-2.8 1.3-5.2 2-8.2 4.2-2.2 1.6-4.5 2-5.7.9-1-1-.9-4-.7-6.8z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12.8 6.4c-.2 2.5-.6 4.7-1.3 6.8" />
    </svg>
  );
}

/** Lambung berbentuk J dengan fundus, korpus & pilorus */
export function IconOrganStomach(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M10.5 3.5v3.8" />
      <path
        d="M10.5 7.3C7.2 7.5 5 10.2 5.2 13.7c.2 3.8 3.3 6.4 7.2 6.3 3.4-.1 6.1-2.3 6.4-5.4.2-1.8-.9-2.8-2.3-2.6-1.3.2-2.2 1.4-3.5 1.4-1.3 0-2-.9-2-2.3V7.3h-.5z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M18.8 13.2h2.2" />
    </svg>
  );
}

/** Esofagus: saluran muskular vertikal dengan cincin sfingter */
export function IconOrganEsophagus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M9.5 3.5c.3 4.5-.5 8.5-.5 13 0 1.8.8 3.2 2 4l2.5-1.2c-.8-1-1-2.2-1-3.8 0-4.2.8-7.8.5-12h-3.5z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M8.5 7.5h5M8.3 12.2h5.2M8.7 16.5h4.8" />
    </svg>
  );
}

/** Pankreas: kepala-leher-ekor retroperitoneal dengan duktus pankreatikus */
export function IconOrganPancreas(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M4.5 15.2c0-2.1 1.6-3.7 3.7-3.6 2.9.2 6.5-1.8 9.8-3.8 1-.6 2.2-.1 2.2 1.1 0 1.5-1.2 3-3 4.2-3 2-6.1 3.3-8.6 4-2.3.6-4.1-.3-4.1-1.9z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M7.5 15c3.5-.6 7.1-2.1 10.5-4.3" />
    </svg>
  );
}

/** Usus halus: lipatan berliku pada rongga abdomen */
export function IconOrganSmallIntestine(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect
        x="4.5"
        y="5.5"
        width="15"
        height="13"
        rx="4"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="none"
      />
      <path d="M6.5 7.5h9a2 2 0 0 1 0 4h-7a2 2 0 0 0 0 4h8.5a1.8 1.8 0 0 1 0 3.6H9" />
    </svg>
  );
}

/** Usus besar: bingkai kolon asendens, transversum, desendens & rektum */
export function IconOrganLargeIntestine(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M6.2 17.5V8.8c0-1.9 1.5-3.3 3.4-3.3h4.8c1.9 0 3.4 1.4 3.4 3.3v7.5c0 1.5-1.1 2.7-2.6 2.7h-2.4v2"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="M4.8 11.5h2.8M4.8 14.5h2.8M16.4 11.5h2.8M16.4 14.5h2.8M10.5 4.2v2.6M13.5 4.2v2.6" />
    </svg>
  );
}

/** Ginjal (Ren): sepasang organ retroperitoneal dengan hilum & ureter */
export function IconOrganKidneys(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M7.8 5.2C5.2 5.2 3.8 7.5 3.8 10.5s1.4 5.3 4 5.3c1.3 0 2-.7 2-1.7 0-.8-.7-1.3-.7-2.2 0-.9.7-1.4.7-2.2 0-1-.7-1.5-2-4.5zM16.2 5.2c2.6 0 4 2.3 4 5.3s-1.4 5.3-4 5.3c-1.3 0-2-.7-2-1.7 0-.8.7-1.3.7-2.2 0-.9-.7-1.4-.7-2.2 0-1 .7-1.5 2-4.5z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M9.6 12.2v7.3M14.4 12.2v7.3" />
    </svg>
  );
}

/* ============================================================================
 * 2. IKON SISTEM ORGAN TAMBAHAN
 * ========================================================================== */

export function IconSystemEndocrine(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M12 4.5v5.2M9.5 11.5c-2.8-1.4-5 .3-5 3.2 0 2.6 2 4.1 4.5 3.3 1.4-.5 2.4-1.5 3-2.6.6 1.1 1.6 2.1 3 2.6 2.5.8 4.5-.7 4.5-3.3 0-2.9-2.2-4.6-5-3.2-1 .5-1.8 1.2-2.5 2-.7-.8-1.5-1.5-2.5-2z"
        fill="currentColor"
        fillOpacity="0.12"
      />
    </svg>
  );
}

export function IconSystemSensory(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M2.8 12s3.4-5.5 9.2-5.5S21.2 12 21.2 12s-3.4 5.5-9.2 5.5S2.8 12 2.8 12z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <circle cx="12" cy="12" r="2.8" />
      <circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSystemSkeletal(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M8.5 5.2a2.2 2.2 0 0 1 3.5.8 2.2 2.2 0 1 1 2.5 3.3l-5 5.4a2.2 2.2 0 1 1-3.5-.8 2.2 2.2 0 1 1-1.5-3.3l4-5.4z"
        fill="currentColor"
        fillOpacity="0.12"
      />
    </svg>
  );
}

export function IconSystemMuscular(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M5 17.5l2.5-2.5c1.2-3.4 4.1-6.3 7.5-7.5L17.5 5M19 6.5l-2.5 2.5c-1.2 3.4-4.1 6.3-7.5 7.5L6.5 19"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M9.8 11.4l2.8 2.8M11.6 9.6l2.8 2.8" />
    </svg>
  );
}

export function IconSystemLymphatic(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4v16M12 8.5l5.5-2.5M12 13l-5.5-2.2M12 16l4.8 2.5" />
      <circle cx="12" cy="8.5" r="1.8" fill="currentColor" fillOpacity="0.25" />
      <circle cx="6.5" cy="10.8" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="17.5" cy="6" r="1.5" fill="currentColor" fillOpacity="0.25" />
      <circle cx="16.8" cy="18.5" r="1.5" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

export function IconSystemIntegumentary(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="4" y="6" width="16" height="12" rx="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M4 10h16M4 14h16M14.5 3.5c0 2.5-.8 4.8-.8 7.5" />
    </svg>
  );
}

export function IconSystemReproductive(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="6.5" fill="currentColor" fillOpacity="0.1" />
      <circle cx="12" cy="12" r="2.2" />
      <path d="M12 5.5V3M12 21v-2.5M5.5 12H3M21 12h-2.5" />
    </svg>
  );
}

/** Pilih ikon organ anatomis berdasarkan ID organ */
export function OrganGlyph({ id, ...props }: { id: string } & IconProps) {
  switch (id) {
    case 'heart':
      return <IconOrganHeart {...props} />;
    case 'lungs':
      return <IconOrganLungs {...props} />;
    case 'brain':
      return <IconOrganBrain {...props} />;
    case 'liver':
      return <IconOrganLiver {...props} />;
    case 'stomach':
      return <IconOrganStomach {...props} />;
    case 'esophagus':
      return <IconOrganEsophagus {...props} />;
    case 'pancreas':
      return <IconOrganPancreas {...props} />;
    case 'small-intestine':
      return <IconOrganSmallIntestine {...props} />;
    case 'large-intestine':
      return <IconOrganLargeIntestine {...props} />;
    case 'kidneys':
      return <IconOrganKidneys {...props} />;
    default:
      return <IconSpecimen3D {...props} />;
  }
}

/** Pilih ikon sistem tubuh berdasarkan ID sistem */
export function SystemGlyph({ id, ...props }: { id: BodySystemId } & IconProps) {
  switch (id) {
    case 'cardiovascular':
      return <IconOrganHeart {...props} />;
    case 'respiratory':
      return <IconOrganLungs {...props} />;
    case 'nervous':
      return <IconOrganBrain {...props} />;
    case 'digestive':
      return <IconOrganStomach {...props} />;
    case 'endocrine':
      return <IconSystemEndocrine {...props} />;
    case 'sensory':
      return <IconSystemSensory {...props} />;
    case 'skeletal':
      return <IconSystemSkeletal {...props} />;
    case 'muscular':
      return <IconSystemMuscular {...props} />;
    case 'urinary':
      return <IconOrganKidneys {...props} />;
    case 'lymphatic':
      return <IconSystemLymphatic {...props} />;
    case 'integumentary':
      return <IconSystemIntegumentary {...props} />;
    case 'reproductive':
      return <IconSystemReproductive {...props} />;
  }
}

/* ============================================================================
 * 3. IKON KONTROL KLINIS & NAVIGASI KUSTOM (Presisi 24x24)
 * ========================================================================== */

/** Siluet tubuh anatomis untuk pemilih model laki-laki / perempuan */
export function IconAnatomyBody(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="5.2" r="2.1" fill="currentColor" fillOpacity="0.14" />
      <path d="M8.5 9.2h7l1.2 5.2h-2.1l-.4 6.1h-4.4l-.4-6.1H7.3l1.2-5.2z" fill="currentColor" fillOpacity="0.12" />
    </svg>
  );
}

/** Bidang irisan sagital/koronal bertumpuk untuk kontrol lapisan */
export function IconLayerSlice(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.8L3.8 8 12 12.2 20.2 8 12 3.8z" fill="currentColor" fillOpacity="0.16" />
      <path d="M4.2 12.2L12 16.2l7.8-4M4.2 16.2L12 20.2l7.8-4" />
    </svg>
  );
}

/** Garis EKG fisiologis untuk animasi detak & pernapasan */
export function IconPulseWave(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.8 12.5h3.8l2-5.5 3.1 10 2.6-6.5 1.8 2h5.1" />
    </svg>
  );
}

/** Lensa pembidik isolasi / fokus organ */
export function IconIsolateTarget(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="6.2" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" stroke="none" />
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3" />
    </svg>
  );
}

/** Kubus spesimen 3D isometrik */
export function IconSpecimen3D(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5l7.5 4.2v8.6L12 20.5l-7.5-4.2V7.7L12 3.5z" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 12l7.5-4.3M12 12v8.5M12 12L4.5 7.7" />
    </svg>
  );
}

/** Rotasi orbit 360 derajat */
export function IconOrbit360(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19.2 10.2A7.5 7.5 0 1 0 17.8 17" />
      <path d="M19.6 6.2v4.1h-4.1" />
      <ellipse cx="12" cy="12" rx="7.5" ry="2.6" opacity="0.45" />
    </svg>
  );
}

/** Tombol perbesar/perkecil kaca pembesar */
export function IconZoomPlus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.2 4.2M11 8.5v5M8.5 11h5" />
    </svg>
  );
}

export function IconZoomMinus(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="11" cy="11" r="6.5" />
      <path d="M16 16l4.2 4.2M8.5 11h5" />
    </svg>
  );
}

/** Sudut layar penuh (gaya MedEx expand) */
export function IconExpandStage(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14.5 4.5h5v5M9.5 19.5h-5v-5M19.5 4.5l-5.8 5.8M4.5 19.5l5.8-5.8" />
    </svg>
  );
}

/** Mata terlihat & tersembunyi */
export function IconVisibilityOn(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M2.8 12s3.5-5.5 9.2-5.5S21.2 12 21.2 12s-3.5 5.5-9.2 5.5S2.8 12 2.8 12z" />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" fillOpacity="0.2" />
    </svg>
  );
}

export function IconVisibilityOff(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M3.5 3.5l17 17M10 6.8a9 9 0 0 1 2-.3c5.7 0 9.2 5.5 9.2 5.5a15.3 15.3 0 0 1-3.1 3.5M6.3 8.1A15.7 15.7 0 0 0 2.8 12s3.5 5.5 9.2 5.5c1.5 0 2.9-.3 4.1-.9" />
    </svg>
  );
}

/** Kontrol putar, jeda, dan reset */
export function IconPlayPulse(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7.5 5.5l10.5 6.5-10.5 6.5V5.5z" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

export function IconPauseBars(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="6.5" y="5.5" width="3.5" height="13" rx="1" fill="currentColor" fillOpacity="0.25" />
      <rect x="14" y="5.5" width="3.5" height="13" rx="1" fill="currentColor" fillOpacity="0.25" />
    </svg>
  );
}

export function IconResetCycle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.8 12a7.2 7.2 0 1 0 2-5l-2 2M4.8 4.8v4.3h4.3" />
    </svg>
  );
}

/** Pencarian & Filter */
export function IconSearchLens(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="10.8" cy="10.8" r="6.5" />
      <path d="M15.8 15.8l4.4 4.4" />
    </svg>
  );
}

export function IconFilterLines(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 6.5h16M7 12h10M10 17.5h4" />
    </svg>
  );
}

/** Literatur medis, kuis, lokasi, relasi, dan peringatan klinis */
export function IconClinicalBook(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M12 6.2c-2-1.3-4.8-1.8-7.5-1.4v13.4c2.7-.4 5.5.1 7.5 1.4 2-1.3 4.8-1.8 7.5-1.4V4.8c-2.7-.4-5.5.1-7.5 1.4z"
        fill="currentColor"
        fillOpacity="0.1"
      />
      <path d="M12 6.2v13.4" />
    </svg>
  );
}

export function IconQuizCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="5" y="4" width="14" height="16" rx="2.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M8.8 12.2l2.1 2.1 4.3-4.5M9 7.8h6" />
    </svg>
  );
}

export function IconPinLocation(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M12 20.2s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <circle cx="12" cy="10.2" r="2" />
    </svg>
  );
}

export function IconRelationLink(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="6.5" cy="6.5" r="2.2" fill="currentColor" fillOpacity="0.2" />
      <circle cx="17.5" cy="12" r="2.2" fill="currentColor" fillOpacity="0.2" />
      <circle cx="6.5" cy="17.5" r="2.2" fill="currentColor" fillOpacity="0.2" />
      <path d="M8.6 7.4l6.8 3.6M8.6 16.6l6.8-3.6" />
    </svg>
  );
}

export function IconInfoNote(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.1" />
      <path d="M12 11.2v5M12 8.2h.01" />
    </svg>
  );
}

export function IconMedicalNotice(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path
        d="M12 3.8l8.2 14.4a1.2 1.2 0 0 1-1 1.8H4.8a1.2 1.2 0 0 1-1-1.8L12 3.8z"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path d="M12 9.5v4.5M12 16.8h.01" />
    </svg>
  );
}

export function IconClockTimer(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.2" />
      <path d="M12 7.8v4.5l3 1.8" />
    </svg>
  );
}

export function IconSpinner(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5" />
    </svg>
  );
}

/** Arah, tutup, centang, dan menu */
export function IconArrowRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14M13.5 6.5L19 12l-5.5 5.5" />
    </svg>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M19 12H5M10.5 6.5L5 12l5.5 5.5" />
    </svg>
  );
}

export function IconArrowUpRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M9.5 6.5L15 12l-5.5 5.5" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.12" />
      <path d="M8.5 12.2l2.3 2.3 4.7-4.8" />
    </svg>
  );
}

export function IconCross(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}

export function IconMenuLines(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 7h15M4.5 12h15M4.5 17h15" />
    </svg>
  );
}

export function IconPanelToggle(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="4.5" width="17" height="15" rx="2.5" />
      <path d="M9.5 4.5v15" />
    </svg>
  );
}
