import type { LearningModule, QuizQuestion } from '../features/anatomy/types/anatomy.types';

export const LEARNING_MODULES: LearningModule[] = [
  {
    id: 'mod-cardiopulmonary',
    title: 'Sirkulasi Kardiopulmonal: Kerja Sama Jantung dan Paru-paru',
    category: 'function',
    categoryLabel: 'Mekanisme & Fungsi Organ',
    systemId: 'cardiovascular',
    estimatedMinutes: 8,
    level: 'Dasar',
    summary:
      'Memahami bagaimana bilik kanan dan kiri jantung bekerja serentak dengan alveolus paru-paru dalam siklus detak jantung dan ventilasi napas.',
    keyPoints: [
      'Jantung kanan memompa darah miskin O2 ke paru-paru (sirkulasi pulmonal), sedangkan jantung kiri memompa darah kaya O2 ke seluruh tubuh (sirkulasi sistemik).',
      'Arteri pulmonalis adalah satu-satunya arteri dewasa yang membawa darah miskin oksigen, sebaliknya vena pulmonalis membawa darah kaya oksigen.',
      'Ventrikel kiri memiliki dinding miokardium paling tebal untuk menghasilkan tekanan sistemik.',
    ],
    contentSections: [
      {
        heading: '1. Alur Perjalanan Darah Melintasi Empat Ruang Jantung',
        body: 'Darah sistemik yang telah menyerahkan oksigen ke jaringan tubuh kembali ke Atrium Kanan melalui vena kava superior dan inferior. Melalui katup trikuspid, darah turun ke Ventrikel Kanan lalu dipompa melewati katup pulmonal menuju trunkus pulmonalis ke paru-paru kanan dan kiri.',
      },
      {
        heading: '2. Pertukaran Gas di Alveolus Paru-paru',
        body: 'Saat inspirasi, ekspansi rongga toraks menarik udara segar masuk melalui trakea dan bronkus hingga mencapai alveolus. Oksigen berdifusi menembus membran alveolokapiler tipis ke sel darah merah, sementara karbon dioksida dilepaskan untuk diembuskan saat ekspirasi.',
      },
      {
        heading: '3. Distribusi Sistemik Tekanan Tinggi',
        body: 'Darah segar kembali melalui empat vena pulmonalis ke Atrium Kiri, melewati katup mitral ke Ventrikel Kiri, lalu disemburkan melalui Aorta ke otak, hati, ginjal, saluran cerna, dan seluruh jaringan tubuh.',
      },
    ],
    relatedOrganSlugs: ['jantung', 'paru-paru'],
  },
  {
    id: 'mod-neuroanatomy',
    title: 'Arsitektur Otak Manusia: Serebrum, Serebelum, dan Batang Otak',
    category: 'identify',
    categoryLabel: 'Identifikasi Struktur Anatomi',
    systemId: 'nervous',
    estimatedMinutes: 7,
    level: 'Dasar',
    summary:
      'Mengenali pembagian anatomi tiga komponen utama ensefalon beserta peran spesifiknya dalam kognisi, koordinasi motorik, dan kendali vital.',
    keyPoints: [
      'Serebrum (otak besar) memiliki hemisfer kanan dan kiri dengan lipatan girus dan sulkus untuk memperluas permukaan korteks.',
      'Serebelum (otak kecil) berada di bagian posterior-inferior dan menyempurnakan keseimbangan serta presisi gerakan.',
      'Batang otak (mesensefalon, pons, medula oblongata) menjaga ritme napas dan detak jantung secara otomatis.',
    ],
    contentSections: [
      {
        heading: '1. Korteks Serebri dan Girus-Sulkus',
        body: 'Permukaan luar serebrum berlekuk-lekuk membentuk tonjolan (girus) dan parit (sulkus). Fisura longitudinalis memisahkan hemisfer kiri dan kanan yang tetap terhubung oleh berkas serabut korpus kalosum.',
      },
      {
        heading: '2. Peran Serebelum dalam Presisi Gerak',
        body: 'Serebelum tidak memulai gerakan sadar, melainkan membandingkan rencana motorik dari korteks serebri dengan posisi tubuh aktual sehingga gerakan berjalan mulus dan seimbang.',
      },
      {
        heading: '3. Batang Otak sebagai Jembatan Vital',
        body: 'Seluruh jalur saraf motorik dan sensorik antara otak dan sumsum tulang belakang melewati batang otak. Di dalamnya terdapat pusat kardiovaskular dan pusat respirasi yang bekerja tanpa henti.',
      },
    ],
    relatedOrganSlugs: ['otak'],
  },
  {
    id: 'mod-digestive-pathway',
    title: 'Alur Saluran Pencernaan & Peran Hati-Pankreas',
    category: 'system',
    categoryLabel: 'Integrasi Sistem Organ',
    systemId: 'digestive',
    estimatedMinutes: 10,
    level: 'Menengah',
    summary:
      'Menelusuri perjalanan bolus makanan dari esofagus hingga kolon serta sinergi sekresi empedu hati dan enzim pankreas di duodenum.',
    keyPoints: [
      'Esofagus mendorong makanan ke lambung dengan peristaltik; lambung mengolahnya menjadi kimus asam menggunakan HCl dan pepsin.',
      'Duodenum (segmen awal usus halus) menjadi titik temu kimus lambung, cairan empedu dari hati, serta enzim dan bikarbonat dari pankreas.',
      'Usus halus menyerap ~90% nutrisi makanan, sedangkan usus besar menyerap sisa air-elektrolit dan memadatkan feses.',
    ],
    contentSections: [
      {
        heading: '1. Pencernaan Awal di Esofagus dan Lambung',
        body: 'Setelah menelan, kerongkongan menyalurkan makanan menembus diafragma ke lambung di kuadran kiri atas abdomen. Tiga lapis otot lambung mengaduk makanan bersama asam klorida.',
      },
      {
        heading: '2. Koordinasi Duodenum, Hati, dan Pankreas',
        body: 'Saat kimus masuk ke duodenum, pankreas mengeluarkan bikarbonat penetral asam beserta amilase, lipase, dan protease, sementara hati menyuplai garam empedu pengemulsi lemak.',
      },
      {
        heading: '3. Absorpsi Nutrisi dan Konservasi Air',
        body: 'Nutrisi yang diserap jejunum dan ileum dialirkan melalui vena porta ke hati untuk dimetabolisme. Residu kemudian melewati katup ileosekal ke usus besar untuk reabsorpsi air.',
      },
    ],
    relatedOrganSlugs: ['kerongkongan', 'lambung', 'hati', 'pankreas', 'usus-halus', 'usus-besar'],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-id-1',
    category: 'identify',
    categoryLabel: 'Identifikasi Organ',
    question:
      'Ruang jantung manakah yang memiliki dinding miokardium paling tebal karena bertugas memompa darah kaya oksigen ke aorta menuju seluruh tubuh?',
    anatomicalHint: 'Terletak di bagian anteroinferior kiri jantung hingga membentuk apeks jantung.',
    options: ['Atrium Kanan', 'Ventrikel Kanan', 'Atrium Kiri', 'Ventrikel Kiri'],
    correctIndex: 3,
    explanation:
      'Ventrikel kiri (Ventriculus cordis sinister) memompa darah melawan resistensi pembuluh sistemik seluruh tubuh sehingga dinding ototnya ~3 kali lebih tebal dibanding ventrikel kanan.',
    relatedOrganSlug: 'jantung',
  },
  {
    id: 'q-id-2',
    category: 'identify',
    categoryLabel: 'Identifikasi Organ',
    question:
      'Bagian otak yang terletak di sisi posterior-inferior di bawah lobus oksipital dan berfungsi mengoordinasikan keseimbangan serta presisi gerakan adalah...',
    anatomicalHint: 'Sering disebut sebagai otak kecil.',
    options: ['Serebrum (Cerebrum)', 'Serebelum (Cerebellum)', 'Medula Spinalis', 'Talamus'],
    correctIndex: 1,
    explanation:
      'Serebelum (otak kecil) terletak di fosa kranii posterior di belakang batang otak dan berperan menjaga postur, keseimbangan, serta akurasi gerak motorik.',
    relatedOrganSlug: 'otak',
  },
  {
    id: 'q-id-3',
    category: 'identify',
    categoryLabel: 'Identifikasi Organ',
    question:
      'Ciri anatomi manakah yang membedakan Paru-paru Kiri (Pulmo sinister) dari Paru-paru Kanan?',
    anatomicalHint: 'Perhatikan posisi apeks jantung di mediastinum.',
    options: [
      'Memiliki 3 lobus dan berukuran lebih lebar',
      'Memiliki 2 lobus dan takik jantung (incisura cardiaca)',
      'Terletak tepat di atas lobus kanan hati',
      'Tidak terhubung dengan bronkus utama',
    ],
    correctIndex: 1,
    explanation:
      'Paru-paru kiri terdiri atas 2 lobus (superior dan inferior) dan memiliki lekukan takik jantung (incisura cardiaca) karena jantung condong ke sisi kiri rongga dada.',
    relatedOrganSlug: 'paru-paru',
  },
  {
    id: 'q-fn-1',
    category: 'function',
    categoryLabel: 'Fungsi Organ',
    question:
      'Apa fungsi utama cairan empedu yang diproduksi oleh hepatosit di Hati (Hepar) dalam proses pencernaan?',
    options: [
      'Memecah ikatan peptida protein di dalam lambung',
      'Mengemulsikan lemak menjadi butiran halus agar mudah dicerna enzim lipase',
      'Menurunkan pH duodenum menjadi sangat asam',
      'Menyerap vitamin B12 secara langsung ke pembuluh limfa',
    ],
    correctIndex: 1,
    explanation:
      'Garam empedu bersifat amfipatik sehingga memecah globul lemak besar menjadi emulsi halus di duodenum, memperluas area kerja enzim lipase pankreas.',
    relatedOrganSlug: 'hati',
  },
  {
    id: 'q-fn-2',
    category: 'function',
    categoryLabel: 'Fungsi Organ',
    question:
      'Mengapa Pankreas diklasifikasikan sebagai kelenjar ganda (eksokrin sekaligus endokrin)?',
    options: [
      'Karena menyaring darah sekaligus menampung urine',
      'Karena menghasilkan enzim pencernaan ke duodenum sekaligus hormon insulin dan glukagon ke aliran darah',
      'Karena memompa darah sekaligus melakukan pertukaran gas oksigen',
      'Karena menyimpan makanan sekaligus menyerap sisa air feses',
    ],
    correctIndex: 1,
    explanation:
      'Sel asinar pankreas (eksokrin) menyalurkan enzim pencernaan dan bikarbonat melalui duktus ke duodenum, sedangkan Pulau Langerhans (endokrin) melepaskan insulin serta glukagon langsung ke kapiler darah.',
    relatedOrganSlug: 'pankreas',
  },
  {
    id: 'q-fn-3',
    category: 'function',
    categoryLabel: 'Fungsi Organ',
    question:
      'Di bagian saluran pencernaan manakah sekitar 90% penyerapan nutrisi hasil pencernaan berlangsung?',
    options: ['Kerongkongan (Oesophagus)', 'Lambung (Gaster)', 'Usus Halus (Intestinum tenue)', 'Usus Besar (Intestinum crassum)'],
    correctIndex: 2,
    explanation:
      'Usus halus (duodenum, jejunum, ileum) memiliki lipatan sirkular, vili, dan mikrovili yang sangat luas sehingga menjadi lokasi utama absorpsi nutrisi.',
    relatedOrganSlug: 'usus-halus',
  },
  {
    id: 'q-sys-1',
    category: 'system',
    categoryLabel: 'Sistem Organ',
    question:
      'Pembuluh darah manakah yang membawa darah KAYA oksigen dari Sistem Pernapasan kembali menuju Atrium Kiri pada Sistem Kardiovaskular?',
    options: ['Vena Kava Superior', 'Arteri Pulmonalis', 'Vena Pulmonalis', 'Vena Porta Hepatika'],
    correctIndex: 2,
    explanation:
      'Setelah darah dioksigenasi di kapiler alveolus paru-paru, empat Vena Pulmonalis mengalirkannya masuk ke Atrium Kiri jantung untuk dipompa ke seluruh tubuh.',
    relatedOrganSlug: 'jantung',
  },
  {
    id: 'q-sys-2',
    category: 'system',
    categoryLabel: 'Sistem Organ',
    question:
      'Urutan perjalanan makanan pada Sistem Pencernaan yang benar dari atas ke bawah adalah...',
    options: [
      'Kerongkongan → Lambung → Usus Halus → Usus Besar',
      'Kerongkongan → Hati → Lambung → Usus Besar',
      'Trakea → Lambung → Pankreas → Usus Halus',
      'Kerongkongan → Usus Halus → Lambung → Usus Besar',
    ],
    correctIndex: 0,
    explanation:
      'Bolus makanan melewati saluran cerna utama: Kerongkongan (esofagus) → Lambung → Usus Halus (duodenum, jejunum, ileum) → Usus Besar (sekum, kolon, rektum). Hati dan pankreas adalah kelenjar aksesori yang menyalurkan sekretnya ke duodenum.',
    relatedOrganSlug: 'lambung',
  },
  {
    id: 'q-sys-3',
    category: 'system',
    categoryLabel: 'Sistem Organ',
    question:
      'Bagian Sistem Saraf Pusat yang mengatur ritme pernapasan otomatis paru-paru dan laju detak jantung tanpa perlu disadari adalah...',
    options: ['Batang Otak (Pons & Medula Oblongata)', 'Saraf Sciaticus', 'Lobus Oksipitalis Serebrum', 'Kelenjar Tiroid'],
    correctIndex: 0,
    explanation:
      'Pusat kardiovaskular dan pusat pernapasan otonom berada di medula oblongata dan pons pada batang otak (truncus encephali).',
    relatedOrganSlug: 'otak',
  },
];
