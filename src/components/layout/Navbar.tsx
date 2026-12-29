import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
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
  `relative inline-flex h-14 items-center px-3 text-[13px] transition-colors ${
    isActive
      ? 'font-semibold text-ink after:absolute after:right-3 after:bottom-0 after:left-3 after:h-[2px] after:bg-primary'
      : 'font-medium text-muted hover:text-ink'
  }`;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const location = useLocation();
  const isExplore = location.pathname.startsWith('/explore');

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
      <div
        className={`${
          isExplore ? 'wrap-wide' : 'wrap'
        } flex h-14 items-center justify-between gap-6`}
      >
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 text-ink"
          aria-label="Human Anatomy 3D, ke beranda"
        >
          <BrandMark className="h-7 w-7" />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-[17px] font-medium tracking-[-0.015em] text-ink">
              Human Anatomy 3D
            </span>
            <span className="mt-0.5 hidden text-[10px] font-medium text-muted sm:block">
              Atlas anatomi interaktif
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

        <div className="hidden items-center lg:flex">
          {!isExplore ? (
            <Link to="/explore" className="btn btn-primary btn-sm min-h-8.5 px-3.5 text-xs">
              <IconSpecimen3D className="h-3.5 w-3.5" />
              Buka Explorer 3D
            </Link>
          ) : (
            <span className="text-[11px] font-medium text-muted">
              Ruang inspeksi 3D
            </span>
          )}
        </div>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="navigasi-mobile"
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-line bg-surface text-ink lg:hidden"
        >
          {mobileOpen ? <IconCross className="h-4.5 w-4.5" /> : <IconMenuLines className="h-4.5 w-4.5" />}
        </button>
      </div>

      {mobileOpen && (
        <nav
          id="navigasi-mobile"
          aria-label="Navigasi mobile"
          className="border-t border-line bg-surface px-4 py-2 lg:hidden"
        >
          <ul className="divide-y divide-line">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex min-h-11 items-center justify-between px-1 text-sm transition-colors ${
                      isActive
                        ? 'font-semibold text-primary'
                        : 'font-medium text-ink hover:text-primary'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  {item.to === '/explore' && <IconSpecimen3D className="h-4 w-4 text-muted" />}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
