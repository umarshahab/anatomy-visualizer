import { Link } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import { IconArrowRight, IconSpecimen3D } from '../components/icons/AnatomyIcons';

const REFERENCES = [
  {
    title: "Gray's Anatomy for Students (5th Edition)",
    authors: 'Richard L. Drake, A. Wayne Vogl, Adam W. M. Mitchell (Elsevier)',
  },
  {
    title: 'Atlas of Human Anatomy (8th Edition)',
    authors: 'Frank H. Netter, MD (Elsevier)',
  },
  {
    title: 'Principles of Anatomy and Physiology (16th Edition)',
    authors: 'Gerard J. Tortora, Bryan H. Derrickson (Wiley)',
  },
  {
    title: 'Guyton and Hall Textbook of Medical Physiology (14th Edition)',
    authors: 'John E. Hall, Michael E. Hall (Elsevier)',
  },
  {
    title: 'Principles of Neural Science (6th Edition)',
    authors: 'Eric R. Kandel et al. (McGraw Hill)',
  },
  {
    title: 'Terminologia Anatomica (FIPAT)',
    authors: 'Federative International Programme for Anatomical Terminology',
  },
];

const GOALS = [
  'Menyediakan media pembelajaran anatomi 3D interaktif yang dapat diakses langsung melalui peramban modern.',
  'Memvisualisasikan perbandingan proporsi anatomi tubuh laki-laki dan perempuan secara akurat dan bermartabat.',
  'Membantu pelajar, mahasiswa kesehatan, dan pengajar memahami hubungan spasial antarorgan di rongga kranial, toraks, dan abdomen.',
  'Menggabungkan nomenklatur Bahasa Indonesia dengan istilah ilmiah medis Latin (Terminologia Anatomica).',
];

export function AboutPage() {
  return (
    <div className="wrap py-10 lg:py-14">
      <PageHeader
        eyebrow="Tentang platform"
        title="Human Anatomy 3D"
        lead={
          <>
            <span className="latin block text-lg text-primary">
              Explore the Human Body. Understand How Life Works.
            </span>
            <span className="mt-3 block max-w-[68ch]">
              Platform pembelajaran anatomi tubuh manusia berbasis web 3D interaktif yang
              menjembatani buku teks anatomi dua dimensi dengan pemahaman ruang tiga dimensi.
              Pengguna dapat mengamati model laki-laki dan perempuan, memilih struktur organ
              secara langsung, memutar simulasi fisiologis, serta mengevaluasi pemahaman lewat
              kuis terarah.
            </span>
          </>
        }
      />

      <div className="mt-10 grid gap-12 border-b border-line pb-12 md:grid-cols-2">
        <section>
          <h2 className="font-serif text-2xl font-medium text-ink">Tujuan pengembangan</h2>
          <ul className="mt-4 space-y-3">
            {GOALS.map((goal) => (
              <li
                key={goal}
                className="flex items-start gap-3 text-[14px] leading-relaxed text-ink-soft"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-primary" />
                <span>{goal}</span>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="font-serif text-2xl font-medium text-ink">
            Metodologi dan alur aset 3D
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-ink-soft">
            Setiap aset anatomi dibangun melalui alur terstruktur di{' '}
            <strong className="font-semibold text-ink">Blender 3D</strong> dengan pemisahan
            sub-mesh anatomis (ruang jantung, pembuluh besar, lobus paru, trakea-bronkus,
            serebrum, serebelum, batang otak, rangka, serta otot wajah dan tubuh), diekspor
            dalam format <strong className="font-semibold text-ink">glTF 2.0 / GLB</strong>, dan
            dirender secara real-time menggunakan{' '}
            <strong className="font-semibold text-ink">Three.js dan React Three Fiber</strong>.
          </p>
          <p className="mt-4 border-l-2 border-primary pl-4 text-[13px] leading-relaxed text-muted">
            Urutan belajar yang dianjurkan: eksplorasi spasial, observasi fisiologis, bacaan
            terstruktur, lalu evaluasi kuis.
          </p>
        </section>
      </div>

      <section className="py-12">
        <p className="text-xs font-medium text-primary">Kepustakaan</p>
        <h2 className="editorial-title mt-1.5 text-2xl font-medium text-ink sm:text-3xl">
          Sumber referensi ilmiah utama
        </h2>
        <div className="mt-6 grid gap-x-10 border-t border-line md:grid-cols-2">
          {REFERENCES.map((ref) => (
            <div key={ref.title} className="border-b border-line py-4">
              <p className="font-serif text-[17px] font-medium text-ink">{ref.title}</p>
              <p className="mt-0.5 text-xs text-muted">{ref.authors}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-l-2 border-warn bg-surface px-6 py-5">
        <h2 className="font-sans text-xs font-semibold text-warn">
          Batasan penggunaan medis
        </h2>
        <p className="mt-1.5 max-w-[72ch] text-[13px] leading-relaxed text-ink-soft">
          Human Anatomy 3D dikembangkan khusus sebagai media pembelajaran anatomi dan fisiologi.
          Model 3D merupakan representasi edukatif terstandarisasi dan tidak merefleksikan
          variasi anatomi klinis pasien secara individual. Konten pada situs ini tidak boleh
          digunakan untuk mendiagnosis keluhan kesehatan maupun menggantikan pemeriksaan dokter.
        </p>
      </section>

      <div className="mt-10 flex items-center gap-4">
        <Link to="/explore" className="btn btn-primary px-6">
          <IconSpecimen3D className="h-4 w-4" />
          Buka Explorer 3D
          <IconArrowRight className="h-4 w-4" />
        </Link>
        <Link to="/organs" className="btn btn-outline px-4">
          Telusuri pustaka organ
        </Link>
      </div>
    </div>
  );
}
