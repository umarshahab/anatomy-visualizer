import { Link } from 'react-router-dom';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { to: '/explore', label: 'Explorer Anatomi 3D' },
  { to: '/organs', label: 'Pustaka Organ' },
  { to: '/systems', label: 'Sistem Organ Tubuh' },
  { to: '/learning', label: 'Materi & Kuis Evaluasi' },
  { to: '/about', label: 'Tentang & Referensi Ilmiah' },
];

export function Footer() {
  return (
    <footer className="cv-section border-t border-line bg-surface">
      <div className="wrap py-12">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-7 w-7" />
              <span className="font-serif text-lg font-medium tracking-[-0.015em] text-ink">
                Human Anatomy 3D
              </span>
            </div>
            <p className="latin mt-3 text-[15px] text-primary">
              Explore the Human Body. Understand How Life Works.
            </p>
            <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-muted">
              Atlas pembelajaran anatomi tubuh manusia berbasis 3D interaktif untuk pelajar,
              mahasiswa kesehatan, pengajar, serta pembaca umum.
            </p>
          </div>

          <nav aria-label="Navigasi footer" className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold text-ink">
              Indeks platform
            </h2>
            <ul className="mt-3 space-y-1.5 text-[13px] text-muted">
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
            <div className="border-l-2 border-primary pl-4">
              <h2 id="catatan-edukasi" className="font-sans text-xs font-semibold text-ink">
                Catatan edukasi medis
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                Model 3D, animasi fisiologis, dan penjelasan anatomi pada platform ini disusun
                untuk keperluan pendidikan dan literasi sains. Konten tidak menggantikan
                konsultasi, diagnosis, atau tindakan tenaga medis profesional.
              </p>
            </div>
          </aside>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-line pt-5 text-xs text-muted sm:flex-row">
          <p>© {new Date().getFullYear()} Human Anatomy 3D</p>
          <p>Terminologi Bahasa Indonesia dan Nomina Anatomica</p>
        </div>
      </div>
    </footer>
  );
}
