import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function AppLayout() {
  const location = useLocation();
  const isExplorerFullscreen = location.pathname.startsWith('/explore');

  return (
    <div className="flex min-h-screen flex-col text-ink">
      <a
        href="#konten-utama"
        className="sr-only z-50 rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten-utama" tabIndex={-1} className="flex-1 focus:outline-none">
        <Outlet />
      </main>
      {!isExplorerFullscreen && <Footer />}
    </div>
  );
}
