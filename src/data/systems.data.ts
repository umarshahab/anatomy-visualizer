import type { BodySystemData } from '../features/anatomy/types/anatomy.types';

export const BODY_SYSTEMS_DATA: BodySystemData[] = [
  {
    id: 'cardiovascular',
    number: 1,
    name: 'Sistem Kardiovaskular',
    scientificName: 'Systema Cardiovasculare',
    englishName: 'Cardiovascular System',
    shortDescription: 'Jaringan pemompa dan pengedar darah yang mengangkut oksigen, nutrisi, hormon, serta sisa metabolisme.',
    overview:
      'Sistem kardiovaskular terdiri atas jantung sebagai pompa sentral dan jaringan tertutup pembuluh darah (arteri, arteriol, kapiler, venula, serta vena). Sistem ini menjaga perfusi jaringan tanpa henti sepanjang hidup manusia.',
    mainFunctions: [
      'Mengedarkan oksigen dari paru-paru dan nutrisi dari saluran cerna ke seluruh sel tubuh.',
      'Mengangkut karbon dioksida menuju paru-paru dan limbah nitrogen menuju ginjal.',
      'Mendistribusikan hormon endokrin, sel imun, serta membantu termoregulasi suhu tubuh.',
    ],
    keyOrgans: [
      { name: 'Jantung', scientificName: 'Cor', organSlug: 'jantung', has3DModel: true },
      { name: 'Aorta & Arteri Sistemik', scientificName: 'Aorta et Arteriae', organSlug: 'jantung', has3DModel: true },
      { name: 'Vena Kava & Vena Pulmonalis', scientificName: 'Venae cavae et pulmonales', organSlug: 'jantung', has3DModel: true },
    ],
    interSystemRelationships:
      'Bekerja sebagai satu kesatuan kardiopulmonal dengan Sistem Pernapasan untuk oksigenasi darah, serta menerima darah kaya nutrisi dari Sistem Pencernaan melalui sirkulasi portal hati.',
    has3DPoCModels: true,
    accentColor: '#1976D2',
  },
  {
    id: 'respiratory',
    number: 2,
    name: 'Sistem Pernapasan',
    scientificName: 'Systema Respiratorium',
    englishName: 'Respiratory System',
    shortDescription: 'Saluran napas dan paru-paru yang memasok oksigen bagi respirasi seluler serta membuang karbon dioksida.',
    overview:
      'Sistem pernapasan mencakup saluran napas atas (rongga hidung, faring, laring) dan saluran napas bawah (trakea, pohon bronkial, serta alveolus paru-paru) yang bekerja bersama otot pernapasan seperti diafragma.',
    mainFunctions: [
      'Menyediakan pertukaran gas O2 dan CO2 antara udara atmosfer dan darah kapiler pulmonal.',
      'Mengatur keseimbangan pH asam-basa darah melalui pengendalian tekanan parsial CO2.',
      'Menyaring partikel udara, menghangatkan udara inspirasi, dan memungkinkan fonasi (suara) di laring.',
    ],
    keyOrgans: [
      { name: 'Paru-paru (Kanan & Kiri)', scientificName: 'Pulmones', organSlug: 'paru-paru', has3DModel: true },
      { name: 'Trakea & Bronkus Utama', scientificName: 'Trachea et Bronchi', organSlug: 'paru-paru', has3DModel: true },
      { name: 'Laring & Diafragma', scientificName: 'Larynx et Diaphragma', has3DModel: false },
    ],
    interSystemRelationships:
      'Dikendalikan secara ritmis oleh pusat pernapasan di batang otak (Sistem Saraf) dan terhubung langsung dengan ventrikel kanan serta atrium kiri jantung (Sistem Kardiovaskular).',
    has3DPoCModels: true,
    accentColor: '#0284C7',
  },
  {
    id: 'nervous',
    number: 3,
    name: 'Sistem Saraf',
    scientificName: 'Systema Nervosum',
    englishName: 'Nervous System',
    shortDescription: 'Jaringan komunikasi elektrokimia cepat yang mengendalikan pikiran, gerak, persepsi, dan fungsi otonom.',
    overview:
      'Terbagi menjadi Sistem Saraf Pusat (otak dan medula spinalis) serta Sistem Saraf Tepi (saraf kranial, saraf spinal, dan sistem saraf otonom simpatis-parasimpatis).',
    mainFunctions: [
      'Mendeteksi perubahan lingkungan internal dan eksternal melalui reseptor aferen.',
      'Mengintegrasikan informasi untuk kesadaran, memori, pembelajaran, dan pengambilan keputusan.',
      'Mengirim impuls motorik ke otot rangka serta mengatur kerja otomatis organ viseral.',
    ],
    keyOrgans: [
      { name: 'Otak (Serebrum, Serebelum, Batang Otak)', scientificName: 'Encephalon', organSlug: 'otak', has3DModel: true },
      { name: 'Sumsum Tulang Belakang', scientificName: 'Medulla spinalis', has3DModel: false },
      { name: 'Saraf Kranial & Tepi', scientificName: 'Nervi craniales et spinales', has3DModel: false },
    ],
    interSystemRelationships:
      'Mengatur detak jantung, laju pernapasan, gerak peristaltik pencernaan, kontraksi seluruh otot rangka, serta berkoordinasi erat dengan Sistem Endokrin melalui aksis hipotalamus-hipofisis.',
    has3DPoCModels: true,
    accentColor: '#2563EB',
  },
  {
    id: 'digestive',
    number: 4,
    name: 'Sistem Pencernaan',
    scientificName: 'Systema Digestorium',
    englishName: 'Digestive System',
    shortDescription: 'Saluran gastrointestinal dan organ aksesori yang memecah makanan menjadi molekul nutrisi siap serap.',
    overview:
      'Meliputi saluran pencernaan berkesinambungan dari rongga mulut, faring, kerongkongan, lambung, usus halus, hingga usus besar, didukung oleh organ kelenjar aksesori yakni hati, kantung empedu, dan pankreas.',
    mainFunctions: [
      'Mencerna makanan secara mekanis dan enzimatik menjadi monosakarida, asam amino, serta asam lemak.',
      'Menyerap nutrisi, vitamin, mineral, dan air ke dalam sirkulasi darah dan limfa.',
      'Memproses nutrisi di hati serta mengeliminasi residu makanan yang tidak tercerna.',
    ],
    keyOrgans: [
      { name: 'Kerongkongan', scientificName: 'Oesophagus', organSlug: 'kerongkongan', has3DModel: true },
      { name: 'Lambung', scientificName: 'Gaster', organSlug: 'lambung', has3DModel: true },
      { name: 'Hati', scientificName: 'Hepar', organSlug: 'hati', has3DModel: true },
      { name: 'Pankreas', scientificName: 'Pancreas', organSlug: 'pankreas', has3DModel: true },
      { name: 'Usus Halus', scientificName: 'Intestinum tenue', organSlug: 'usus-halus', has3DModel: true },
      { name: 'Usus Besar', scientificName: 'Intestinum crassum', organSlug: 'usus-besar', has3DModel: true },
    ],
    interSystemRelationships:
      'Menyuplai bahan bakar energi bagi seluruh sistem tubuh melalui pembuluh kapiler (Kardiovaskular) dan lakteal (Limfatik), serta berbagi organ Pankreas dengan Sistem Endokrin.',
    has3DPoCModels: true,
    accentColor: '#0D9488',
  },
  {
    id: 'endocrine',
    number: 5,
    name: 'Sistem Endokrin',
    scientificName: 'Systema Endocrinum',
    englishName: 'Endocrine System',
    shortDescription: 'Kelenjar penghasil hormon kimiawi pengatur metabolisme, pertumbuhan, homeostasis gula darah, dan reproduksi.',
    overview:
      'Berbeda dengan sistem saraf yang menggunakan impuls listrik cepat, sistem endokrin mengatur proses fisiologis jangka pendek maupun panjang melalui sekresi hormon langsung ke aliran darah.',
    mainFunctions: [
      'Mengatur laju metabolisme energi seluler dan keseimbangan glukosa darah (insulin & glukagon).',
      'Mengendalikan pertumbuhan jaringan, perkembangan tulang, serta pematangan fungsi reproduksi.',
      'Mengatur keseimbangan elektrolit, kalsium darah, dan respons stres fisiologis.',
    ],
    keyOrgans: [
      { name: 'Pankreas (Pulau Langerhans)', scientificName: 'Insulae pancreaticae', organSlug: 'pankreas', has3DModel: true },
      { name: 'Hipotalamus & Kelenjar Hipofisis', scientificName: 'Hypothalamus et Hypophysis', has3DModel: false },
      { name: 'Kelenjar Tiroid & Adrenal', scientificName: 'Glandula thyroidea et suprarenalis', has3DModel: false },
    ],
    interSystemRelationships:
      'Menggunakan Sistem Kardiovaskular sebagai jalur transportasi hormon; Pankreas menghubungkan langsung pengaturan hormon insulin dengan penyerapan glukosa dari Sistem Pencernaan.',
    has3DPoCModels: true,
    accentColor: '#0891B2',
  },
  {
    id: 'sensory',
    number: 6,
    name: 'Sistem Indra (Sensorik)',
    scientificName: 'Organa Sensuum',
    englishName: 'Sensory System',
    shortDescription: 'Organ reseptor khusus penglihatan, pendengaran, keseimbangan, penciuman, pengecapan, dan peraba.',
    overview:
      'Sistem sensorik mengubah rangsangan fisik dan kimiawi (cahaya, gelombang suara, molekul bau/rasa, tekanan, suhu) menjadi sinyal saraf yang ditafsirkan oleh korteks serebri dan serebelum di otak.',
    mainFunctions: [
      'Mentransduksi stimulus visual, auditorik, vestibular, olfaktorik, gustatorik, dan somatosensorik.',
      'Menjaga orientasi ruang, keseimbangan tubuh, serta refleks perlindungan diri.',
    ],
    keyOrgans: [
      { name: 'Pusat Korteks Sensorik Otak', scientificName: 'Cortex sensorius encephali', organSlug: 'otak', has3DModel: true },
      { name: 'Mata & Telinga Dalam', scientificName: 'Organum visus et vestibulocochleare', has3DModel: false },
      { name: 'Reseptor Olfaktori & Gustatori', scientificName: 'Organum olfactus et gustus', has3DModel: false },
    ],
    interSystemRelationships:
      'Merupakan pintu masuk informasi bagi Sistem Saraf Pusat (Otak) untuk memicu respons gerak pada Sistem Otot dan Rangka.',
    has3DPoCModels: true,
    accentColor: '#3B82F6',
  },
  {
    id: 'skeletal',
    number: 7,
    name: 'Sistem Rangka',
    scientificName: 'Systema Skeletale',
    englishName: 'Skeletal System',
    shortDescription: 'Kerangka 206 tulang dewasa, tulang rawan, dan ligamen yang menopang postur serta melindungi organ vital.',
    overview:
      'Terbagi atas rangka aksial (tengkorak, kolumna vertebralis, sangkar toraks) dan rangka apendikular (gelang bahu, gelang panggul, serta tulang ekstremitas atas dan bawah).',
    mainFunctions: [
      'Melindungi organ lunak vital seperti otak di dalam kranium serta jantung dan paru-paru di dalam sangkar rusuk.',
      'Menjadi kerangka tumpuan biomekanis tempat melekatnya tendon otot rangka.',
      'Memproduksi sel darah di sumsum tulang merah (hematopoiesis) dan menyimpan cadangan kalsium-fosfat.',
    ],
    keyOrgans: [
      { name: 'Tengkorak & Tulang Belakang', scientificName: 'Cranium et Columna vertebralis', has3DModel: false },
      { name: 'Sangkar Rusuk & Sternum', scientificName: 'ura thoracis (Costae et Sternum)', has3DModel: false },
      { name: 'Tulang Panggul & Ekstremitas', scientificName: 'Pelvis et Ossa membrorum', has3DModel: false },
    ],
    interSystemRelationships:
      'Bekerja bersama Sistem Otot sebagai sistem muskuloskeletal, serta menyediakan sumsum tulang penghasil sel darah bagi Sistem Kardiovaskular dan Imun.',
    has3DPoCModels: false,
    accentColor: '#475569',
  },
  {
    id: 'muscular',
    number: 8,
    name: 'Sistem Otot',
    scientificName: 'Systema Musculare',
    englishName: 'Muscular System',
    shortDescription: 'Jaringan kontraktil otot rangka, otot jantung, dan otot polos penggerak tubuh serta penjaga postur.',
    overview:
      'Meliputi lebih dari 600 otot rangka volunter yang menggerakkan sendi, serta berkaitan erat dengan otot jantung (miokardium) dan otot polos dinding pembuluh darah serta saluran cerna.',
    mainFunctions: [
      'Menghasilkan lokomosi, ekspresi wajah, proses menelan, serta ventilasi pernapasan (diafragma).',
      'Mempertahankan stabilitas sendi dan postur tubuh melawan gravitasi.',
      'Menghasilkan panas tubuh (termogenesis) melalui metabolisme kontraksi serat otot.',
    ],
    keyOrgans: [
      { name: 'Otot Rangka Aksial & Apendikular', scientificName: 'Musculi skeleti', has3DModel: false },
      { name: 'Otot Diafragma', scientificName: 'Diaphragma', has3DModel: false },
      { name: 'Tendon & Aponeurosis', scientificName: 'Tendines', has3DModel: false },
    ],
    interSystemRelationships:
      'Dikendalikan oleh neuron motorik Sistem Saraf dan membutuhkan suplai oksigen tinggi dari Sistem Kardiovaskular serta Pernapasan.',
    has3DPoCModels: false,
    accentColor: '#64748B',
  },
  {
    id: 'urinary',
    number: 9,
    name: 'Sistem Urinaria (Ekskresi)',
    scientificName: 'Systema Urinarium',
    englishName: 'Urinary System',
    shortDescription: 'Sistem penyaringan plasma darah pembentuk urine untuk menjaga homeostasis cairan, elektrolit, dan pH.',
    overview:
      'Terdiri dari sepasang ginjal sebagai organ filtrasi utama, sepasang ureter penyalur urine, kandung kemih (vesika urinaria) sebagai penampung, dan uretra.',
    mainFunctions: [
      'Menyaring limbah metabolik nitrogen (urea, asam urat, kreatinin) dari aliran darah.',
      'Mengatur volume air tubuh, konsentrasi ion elektrolit, tekanan darah, dan pH plasma.',
    ],
    keyOrgans: [
      { name: 'Ginjal', scientificName: 'Renes', organSlug: 'ginjal', has3DModel: false },
      { name: 'Ureter & Kandung Kemih', scientificName: 'Ureteres et Vesica urinaria', has3DModel: false },
      { name: 'Uretra', scientificName: 'Urethra', has3DModel: false },
    ],
    interSystemRelationships:
      'Mengatur volume darah yang secara langsung memengaruhi tekanan arteri pada Sistem Kardiovaskular, serta membuang urea hasil pengolahan Hati.',
    has3DPoCModels: false,
    accentColor: '#0369A1',
  },
  {
    id: 'lymphatic',
    number: 10,
    name: 'Sistem Limfatik dan Imun',
    scientificName: 'Systema Lymphoideum et Immunitatis',
    englishName: 'Lymphatic and Immune System',
    shortDescription: 'Jaringan pembuluh limfa, kelenjar getah bening, dan organ limfoid penjaga keseimbangan cairan serta pertahanan imun.',
    overview:
      'Mengembalikan kelebihan cairan interstisial jaringan kembali ke sirkulasi vena, menyerap lipid makanan melalui pembuluh lakteal usus, serta mengoordinasikan respons imun adaptif dan bawaan.',
    mainFunctions: [
      'Menyaring patogen, sel abnormal, dan partikel asing melalui kelenjar getah bening (nodus limfatikus) dan limpa.',
      'Mengembalikan cairan interstisial ke aliran darah agar tidak terjadi edema jaringan.',
      'Mematangkan dan mengerahkan limfosit T serta limfosit B untuk kekebalan spesifik.',
    ],
    keyOrgans: [
      { name: 'Limpa & Timus', scientificName: 'Splen et Thymus', has3DModel: false },
      { name: 'Nodus & Pembuluh Limfatikus', scientificName: 'Nodi et Vasa lymphatica', has3DModel: false },
      { name: 'Sumsum Tulang & Tonsil', scientificName: 'Medulla ossium et Tonsillae', has3DModel: false },
    ],
    interSystemRelationships:
      'Bermuara kembali ke vena besar dekat Jantung (Kardiovaskular) dan menyerap kilomikron lemak dari vili Usus Halus (Pencernaan).',
    has3DPoCModels: false,
    accentColor: '#0F766E',
  },
  {
    id: 'integumentary',
    number: 11,
    name: 'Sistem Integumen',
    scientificName: 'Integumentum Commune',
    englishName: 'Integumentary System',
    shortDescription: 'Pelindung terluar tubuh yang mencakup kulit, rambut, kuku, kelenjar keringat, dan reseptor kulit.',
    overview:
      'Merupakan sistem organ terluas yang membatasi lingkungan internal tubuh dari dunia luar, tersusun atas epidermis, dermis, dan lapisan subkutan (hipodermis). Model permukaan tubuh laki-laki dan perempuan merepresentasikan kontur integumen ini.',
    mainFunctions: [
      'Menjadi barier fisik, kimiawi, dan mikrobiologis terhadap trauma, radiasi UV, serta kehilangan cairan.',
      'Mengatur suhu tubuh melalui penguapan keringat dan vasodilatasi/vasokonstriksi pembuluh dermis.',
      'Menyintesis prekursor vitamin D dan menyediakan ujung saraf peraba, suhu, serta nyeri.',
    ],
    keyOrgans: [
      { name: 'Kulit (Epidermis & Dermis)', scientificName: 'Cutis', has3DModel: false },
      { name: 'Kelenjar Keringat & Sebasea', scientificName: 'Glandulae sudoriferae et sebaceae', has3DModel: false },
      { name: 'Rambut & Kuku', scientificName: 'Pili et Ungues', has3DModel: false },
    ],
    interSystemRelationships:
      'Berisi reseptor somatosensorik bagi Sistem Saraf dan mengatur pelepasan panas bersama aliran darah perifer Sistem Kardiovaskular.',
    has3DPoCModels: false,
    accentColor: '#4F46E5',
  },
  {
    id: 'reproductive',
    number: 12,
    name: 'Sistem Reproduksi',
    scientificName: 'Systema Genitale',
    englishName: 'Reproductive System',
    shortDescription: 'Organ gonad dan saluran reproduksi laki-laki serta perempuan untuk pembentukan gamet, hormon seks, dan kelangsungan keturunan.',
    overview:
      'Mencakup gonad primer (testis pada laki-laki dan ovarium pada perempuan), saluran reproduksi, serta kelenjar pendukung yang bekerja di bawah regulasi hormon hipofisis-gonad.',
    mainFunctions: [
      'Menghasilkan sel gamet haploid melalui meiosis (spermatozoa pada laki-laki dan oosit pada perempuan).',
      'Menyekresi hormon steroid seks (testosteron, estrogen, progesteron) yang memengaruhi karakteristik anatomi sekunder.',
      'Mendukung fertilisasi, perkembangan embrio-janin di uterus, serta laktasi pada perempuan.',
    ],
    keyOrgans: [
      { name: 'Ovarium, Tuba Uterina & Uterus', scientificName: 'Organa genitalia feminina interna', has3DModel: false },
      { name: 'Testis, Epididimis & Ductus Deferens', scientificName: 'Organa genitalia masculina', has3DModel: false },
    ],
    interSystemRelationships:
      'Diregulasi secara ketat oleh hormon FSH, LH, oksitosin, dan prolaktin dari Sistem Endokrin serta suplai vaskular pelvis.',
    has3DPoCModels: false,
    accentColor: '#6366F1',
  },
];

export function getSystemById(id: string): BodySystemData | undefined {
  return BODY_SYSTEMS_DATA.find((system) => system.id === id);
}
