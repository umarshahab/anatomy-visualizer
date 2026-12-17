import { Link } from 'react-router-dom';
import { PageHeader } from '../components/layout/PageHeader';
import {
  IconClinicalBook,
  IconIsolateTarget,
  IconMedicalNotice,
  IconPulseWave,
  IconQuizCheck,
  IconSpecimen3D,
} from '../components/icons/AnatomyIcons';

const REFERENCES = [
  {
    title: "Gray's Anatomy for Students (5th Edition)",
    authors: 'Richard L. Drake, A. Wayne Vogl, Adam W. M. Mitchell — Elsevier',
  },
  {
    title: 'Atlas of Human Anatomy (8th Edition)',
    authors: 'Frank H. Netter, MD — Elsevier',
  },
  {
    title: 'Principles of Anatomy and Physiology (16th Edition)',
    authors: 'Gerard J. Tortora, Bryan H. Derrickson — Wiley',
  },
  {
    title: 'Guyton and Hall Textbook of Medical Physiology (14th Edition)',
    authors: 'John E. Hall, Michael E. Hall — Elsevier',
  },
  {
    title: 'Principles of Neural Science (6th Edition)',
    authors: 'Eric R. Kandel et al. — McGraw Hill',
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
  'Menggabungkan nomenklatur Bahasa Indonesia dengan istilah ilmiah medis/Latin (Terminologia Anatomica).',
];

export function AboutPage() {
  return (
    <div className="wrap space-y-5 py-6 lg:py-8">
      <PageHeader
        eyebrow="Tentang Platform"
        title="Human Anatomy 3D"
        lead={
          <>
            <span className="block font-semibold text-primary">
              Explore the Human Body. Understand How Life Works.
            </span>
            <span className="mt-3 block">
              Human Anatomy 3D adalah platform pembelajaran anatomi tubuh manusia berbasis web 3D
              interaktif yang menjembatani buku teks anatomi dua dimensi dengan pemahaman ruang
              tiga dimensi yang nyata. Pengguna dapat mengeksplorasi model tubuh laki-laki dan
              perempuan, memilih struktur organ secara langsung, mengamati animasi biologis, dan
              menguji pemahaman melalui modul kuis terarah.
            </span>
          </>
        }
      />

      <div className="grid gap-5 md:grid-cols-2">
        <section className="card-lg p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-wash text-primary">
            <IconIsolateTarget className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-ink">Tujuan Platform</h2>
          <ul className="mt-3 space-y-2 text-xs leading-relaxed text-muted">
            {GOALS.map((goal) => (
              <li key={goal}>• {goal}</li>
            ))}
          </ul>
        </section>

        <section className="card-lg p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-wash text-primary">
            <IconSpecimen3D className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-extrabold text-ink">
            Metodologi Pembelajaran &amp; Teknologi 3D
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-muted">
            Setiap aset anatomi diproduksi melalui pipeline terstruktur di{' '}
            <strong className="text-ink">Blender 3D</strong> dengan pemisahan sub-mesh anatomis
            (seperti keempat ruang jantung, pembuluh besar, lobus paru, trakea-bronkus,
            serebrum-serebelum-batang otak, serta saluran pencernaan), diekspor dalam standar{' '}
            <strong className="text-ink">glTF 2.0 / GLB</strong>, dan dirender secara real-time
            menggunakan <strong className="text-ink">Three.js &amp; React Three Fiber</strong>.
          </p>
          <div className="mini-tile mt-4 flex items-center gap-2 p-3 text-xs text-ink">
            <IconQuizCheck className="h-4 w-4 shrink-0 text-primary" />
            <span>
              Pendekatan: Eksplorasi Spasial → Observasi Fisiologis → Bacaan Terstruktur → Evaluasi
              Kuis.
            </span>
          </div>
        </section>
      </div>

      <section className="card-lg p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-bold tracking-wider text-primary uppercase">
          <IconClinicalBook className="h-4 w-4" />
          Sumber Referensi Ilmiah Utama
        </div>
        <h2 className="mt-1.5 text-lg font-extrabold text-ink">
          Literatur Anatomi &amp; Fisiologi Kedokteran
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {REFERENCES.map((ref) => (
            <div key={ref.title} className="mini-tile p-4">
              <p className="text-xs font-bold text-ink">{ref.title}</p>
              <p className="mt-1 text-[11px] text-muted">{ref.authors}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border border-warn/25 bg-warn-wash p-6">
        <div className="flex items-start gap-3">
          <IconMedicalNotice className="mt-0.5 h-5 w-5 shrink-0 text-warn" />
          <div>
            <h2 className="text-sm font-extrabold text-warn">
              Disclaimer Edukasi &amp; Batasan Penggunaan Medis
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-ink">
              Human Anatomy 3D dikembangkan khusus sebagai media pembelajaran anatomi dan fisiologi
              dasar-menengah. Representasi model 3D merupakan model edukatif terstandarisasi dan
              tidak merefleksikan variasi anatomi klinis individual pasien. Informasi pada situs ini
              tidak boleh digunakan untuk mendiagnosis keluhan kesehatan sendiri maupun
              menggantikan pemeriksaan dokter.
            </p>
          </div>
        </div>
      </section>

      <div className="flex justify-center pt-2">
        <Link to="/explore" className="btn btn-primary px-6 py-3 text-xs font-bold">
          <IconSpecimen3D className="h-4 w-4" />
          Mulai Eksplorasi Anatomi 3D
          <IconPulseWave className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}
