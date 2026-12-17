import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';
import { IconMedicalNotice } from '../icons/AnatomyIcons';

const FOOTER_LINKS = [
  { to: '/explore', label: 'Anatomy Explorer 3D' },
  { to: '/organs', label: 'Pustaka Organ (Organ Library)' },
  { to: '/systems', label: '12 Sistem Organ Tubuh' },
  { to: '/learning', label: 'Materi Pembelajaran & Kuis' },
  { to: '/about', label: 'Tentang & Referensi Ilmiah' },
];

export function Footer() {
  return (
    <footer className="cv-section border-t border-line bg-surface">
      <div className="wrap py-10">
        <div className="grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-8 w-8" />
              <span className="text-base font-extrabold tracking-tight text-ink">
                Human Anatomy <span className="text-primary">3D</span>
              </span>
            </div>
            <p className="mt-2.5 text-xs font-bold text-primary">
              Explore the Human Body. Understand How Life Works.
            </p>
            <p className="mt-2 max-w-lg text-xs leading-relaxed text-muted">
              Platform pembelajaran anatomi tubuh manusia interaktif berbasis 3D untuk pelajar,
              mahasiswa kedokteran dan kesehatan, pengajar, serta masyarakat umum.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="md:col-span-3">
            <h2 className="text-xs font-bold tracking-wider text-ink uppercase">
              Navigasi Platform
            </h2>
            <ul className="mt-3 space-y-2 text-xs font-medium text-muted">
              {FOOTER_LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex min-h-7 items-center transition-colors hover:text-primary"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <aside className="md:col-span-4" aria-labelledby="catatan-edukasi">
            <div className="rounded-2xl border border-line bg-tile p-4">
              <div className="flex items-center gap-2 text-xs font-bold text-ink">
                <IconMedicalNotice className="h-4 w-4 text-primary" />
                <h2 id="catatan-edukasi">Disclaimer Edukasi Medis</h2>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-muted">
                Seluruh model 3D, animasi biologis, dan penjelasan anatomi pada Human Anatomy 3D
                disusun murni untuk tujuan pendidikan dan literasi sains. Konten ini tidak
                dimaksudkan sebagai pengganti konsultasi, diagnosis, atau tindakan medis
                profesional.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-line pt-6 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Human Anatomy 3D. Interactive Medical Education Platform.</p>
          <p>Terminologi: Bahasa Indonesia &amp; Nomina Anatomica (Latin)</p>
        </div>
      </div>
    </footer>
  );
}
