import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { IconCross, IconMenuLines, IconSpecimen3D } from '../icons/AnatomyIcons';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda', end: true },
  { to: '/explore', label: 'Explorer 3D' },
  { to: '/organs', label: 'Pustaka Organ' },
  { to: '/systems', label: 'Sistem Tubuh' },
  { to: '/learning', label: 'Belajar & Kuis' },
  { to: '/about', label: 'Tentang' },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `inline-flex min-h-9 items-center rounded-xl px-3.5 text-xs font-semibold transition-colors ${
    isActive
      ? 'bg-primary text-white shadow-xs'
      : 'text-muted hover:bg-tile hover:text-ink'
  }`;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
        toggleBtnRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-ink"
          aria-label="Human Anatomy 3D — ke beranda"
        >
          <BrandMark className="h-9 w-9" />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-ink sm:text-base">
              Human Anatomy <span className="text-primary">3D</span>
            </span>
            <span className="hidden text-[11px] font-medium text-muted sm:block">
              Interactive Medical Learning
            </span>
          </div>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/explore" className="btn btn-soft btn-sm min-h-9 rounded-xl px-3.5">
            <IconSpecimen3D className="h-4 w-4" />
            Buka 3D
          </Link>
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="navigasi-mobile"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface text-ink lg:hidden"
        >
          {mobileOpen ? <IconCross className="h-5 w-5" /> : <IconMenuLines className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="navigasi-mobile"
          aria-label="Navigasi mobile"
          className="border-t border-line bg-surface px-4 py-3 lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                      isActive ? 'bg-primary text-white' : 'text-ink hover:bg-tile'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
