import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { HomePage } from './pages/HomePage';

const ExplorePage = lazy(() =>
  import('./pages/ExplorePage').then((m) => ({ default: m.ExplorePage }))
);
const OrganLibraryPage = lazy(() =>
  import('./pages/OrganLibraryPage').then((m) => ({ default: m.OrganLibraryPage }))
);
const OrganDetailPage = lazy(() =>
  import('./pages/OrganDetailPage').then((m) => ({ default: m.OrganDetailPage }))
);
const BodySystemsPage = lazy(() =>
  import('./pages/BodySystemsPage').then((m) => ({ default: m.BodySystemsPage }))
);
const LearningPage = lazy(() =>
  import('./pages/LearningPage').then((m) => ({ default: m.LearningPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);

function RouteFallback() {
  return (
    <div className="wrap py-12">
      <div className="card p-6 text-xs font-semibold text-muted">Memuat halaman…</div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/organs" element={<OrganLibraryPage />} />
            <Route path="/organs/:slug" element={<OrganDetailPage />} />
            <Route path="/systems" element={<BodySystemsPage />} />
            <Route path="/learning" element={<LearningPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
