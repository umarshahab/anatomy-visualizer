import type { OrganData } from '../features/anatomy/types/anatomy.types';

export const ORGANS_DATA: OrganData[] = [
  {
    id: 'heart',
    slug: 'jantung',
    name: 'Jantung',
    scientificName: 'Cor',
    englishName: 'Heart',
    systems: ['cardiovascular'],
    modelGroup: 'heart',
    glbPath: '/models/organs/heart.glb',
    meshNames: [
      'Heart',
      'Heart_Right_Atrium',
      'Heart_Left_Atrium',
      'Heart_Right_Ventricle',
      'Heart_Left_Ventricle',
      'Aorta',
      'Pulmonary_Artery',
      'Pulmonary_Veins',
      'Vena_Cava',
      'Heart_Valves',
    ],
    subStructures: [
      {
        meshName: 'Heart_Right_Atrium',
        name: 'Atrium Kanan',
        scientificName: 'Atrium cordis dextrum',
        summary: 'Menerima darah miskin oksigen dari seluruh tubuh melalui vena kava superior dan inferior.',
      },
      {
        meshName: 'Heart_Left_Atrium',
        name: 'Atrium Kiri',
        scientificName: 'Atrium cordis sinistrum',
        summary: 'Menerima darah kaya oksigen dari paru-paru melalui empat vena pulmonalis.',
      },
      {
        meshName: 'Heart_Right_Ventricle',
        name: 'Ventrikel Kanan',
        scientificName: 'Ventriculus cordis dexter',
        summary: 'Memompa darah deoksigenasi menuju paru-paru melalui trunkus pulmonalis.',
      },
      {
        meshName: 'Heart_Left_Ventricle',
        name: 'Ventrikel Kiri',
        scientificName: 'Ventriculus cordis sinister',
        summary: 'Bilik berdinding miokardium paling tebal yang memompa darah kaya oksigen ke aorta.',
      },
      {
        meshName: 'Aorta',
        name: 'Aorta',
        scientificName: 'Aorta',
        summary: 'Arteri utama terbesar yang mendistribusikan darah beroksigen dari ventrikel kiri ke sirkulasi sistemik.',
      },
      {
        meshName: 'Pulmonary_Artery',
        name: 'Arteri Pulmonalis',
        scientificName: 'Truncus pulmonalis',
        summary: 'Membawa darah miskin oksigen dari ventrikel kanan ke paru-paru kiri dan kanan.',
      },
      {
        meshName: 'Pulmonary_Veins',
        name: 'Vena Pulmonalis',
        scientificName: 'Venae pulmonales',
        summary: 'Mengalirkan darah kaya oksigen dari paru-paru menuju atrium kiri.',
      },
      {
        meshName: 'Vena_Cava',
        name: 'Vena Kava',
        scientificName: 'Vena cava superior et inferior',
        summary: 'Pembuluh balik besar yang membawa darah sistemik kembali ke atrium kanan.',
      },
      {
        meshName: 'Heart_Valves',
        name: 'Cincin & Katup Jantung',
        scientificName: 'Valvae cordis',
        summary: 'Struktur katup atrioventrikular dan semilunar yang menjaga aliran darah tetap satu arah.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: ['Heartbeat'],
    shortSummary: 'Organ otot berongga pemompa darah melalui sirkulasi pulmonal dan sistemik.',
    description:
      'Jantung adalah organ berotot berongga berukuran kurang lebih sebesar kepalan tangan yang bekerja sebagai pompa ganda bertekanan. Sisi kanan jantung memompa darah menuju paru-paru untuk pertukaran gas (sirkulasi pulmonal), sedangkan sisi kiri memompa darah kaya oksigen ke seluruh jaringan tubuh (sirkulasi sistemik).',
    location:
      'Terletak di mediastinum medius dalam rongga toraks, di antara kedua paru-paru, di belakang tulang dada (sternum), dan di atas diafragma dengan apeks mengarah ke anteroinferior kiri.',
    functions: [
      'Memompa darah beroksigen dan nutrisi ke seluruh sel serta jaringan tubuh melalui sirkulasi sistemik.',
      'Memompa darah terdeoksigenasi ke paru-paru untuk pelepasan karbon dioksida dan pengikatan oksigen.',
      'Mempertahankan tekanan darah arteri agar perfusi organ vital seperti otak dan ginjal tetap stabil.',
      'Menjaga aliran darah satu arah melalui mekanisme buka-tutup empat katup jantung.',
    ],
    structures: [
      {
        name: 'Empat Ruang Jantung',
        scientificName: 'Atria et Ventriculi',
        detail: 'Terdiri dari dua serambi (atrium kanan dan kiri) sebagai ruang penerima serta dua bilik (ventrikel kanan dan kiri) sebagai ruang pemompa.',
      },
      {
        name: 'Dinding Jantung Tiga Lapis',
        scientificName: 'Epicardium, Myocardium, Endocardium',
        detail: 'Miokardium merupakan lapisan otot jantung tebal yang berkontraksi secara ritmis dan involunter.',
      },
      {
        name: 'Empat Katup Utama',
        scientificName: 'Valva tricuspidalis, mitralis, pulmonalis, aortae',
        detail: 'Katup trikuspid dan mitral mencegah aliran balik ke atrium, sedangkan katup pulmonal dan aorta mencegah regurgitasi ke ventrikel.',
      },
      {
        name: 'Sistem Konduksi Listrik',
        scientificName: 'Systema conducens cordis',
        detail: 'Nodus sinoatrial (SA) bertindak sebagai pacu jantung alami yang meneruskan impuls ke nodus AV, berkas His, dan serabut Purkinje.',
      },
    ],
    workingMechanism: [
      'Fase Diastol: Otot jantung berelaksasi; darah dari vena kava mengisi atrium kanan dan darah dari vena pulmonalis mengisi atrium kiri, lalu mengalir ke ventrikel.',
      'Sistol Atrial: Impuls dari nodus SA memicu kontraksi kedua atrium untuk menyempurnakan pengisian darah ke dalam ventrikel.',
      'Sistol Ventrikular: Ventrikel berkontraksi kuat; katup trikuspid dan mitral menutup (bunyi jantung pertama/S1), sementara katup pulmonal dan aorta membuka untuk menyemburkan darah ke arteri pulmonalis dan aorta.',
      'Relaksasi Isovolumetrik: Tekanan ventrikel turun sehingga katup semilunar menutup (bunyi jantung kedua/S2), memulai siklus detak berikutnya.',
    ],
    organRelationships: [
      {
        organId: 'lungs',
        organName: 'Paru-paru',
        relation: 'Terhubung langsung melalui arteri dan vena pulmonalis dalam sirkulasi pulmonal untuk oksigenasi darah.',
      },
      {
        organId: 'brain',
        organName: 'Otak',
        relation: 'Menerima sekitar 15–20% curah jantung melalui arteri karotis dan vertebralis; batang otak mengatur laju detak jantung via saraf otonom.',
      },
      {
        organId: 'liver',
        organName: 'Hati',
        relation: 'Darah vena dari organ pencernaan disaring hati lalu dikembalikan ke atrium kanan melalui vena hepatika dan vena kava inferior.',
      },
    ],
    relatedOrgans: ['lungs', 'brain', 'liver'],
    clinicalOrEducationalFacts: [
      'Pada kondisi istirahat, jantung orang dewasa berdetak sekitar 60–100 kali per menit dan memompa sekitar 5 liter darah setiap menit.',
      'Dinding ventrikel kiri kurang lebih tiga kali lebih tebal dibanding ventrikel kanan karena harus melawan resistensi pembuluh darah seluruh tubuh.',
    ],
    cameraFocus: {
      target: [0.02, 1.27, 0.03],
      cameraOffset: [0.14, 0.06, 0.44],
    },
    references: [
      {
        title: "Gray's Anatomy for Students",
        authorsOrSource: 'Richard L. Drake, A. Wayne Vogl, Adam W. M. Mitchell',
        editionOrYear: '5th Edition, Elsevier',
      },
      {
        title: 'Principles of Anatomy and Physiology',
        authorsOrSource: 'Gerard J. Tortora, Bryan H. Derrickson',
        editionOrYear: '16th Edition, Wiley',
      },
    ],
  },
  {
    id: 'lungs',
    slug: 'paru-paru',
    name: 'Paru-paru',
    scientificName: 'Pulmones',
    englishName: 'Lungs',
    systems: ['respiratory'],
    modelGroup: 'lungs',
    glbPath: '/models/organs/lungs.glb',
    meshNames: ['Lung_Left', 'Lung_Right', 'Trachea', 'Bronchi'],
    subStructures: [
      {
        meshName: 'Lung_Right',
        name: 'Paru-paru Kanan',
        scientificName: 'Pulmo dexter',
        summary: 'Terdiri atas tiga lobus (superior, medius, inferior); sedikit lebih lebar dan pendek karena posisi hati di bawahnya.',
      },
      {
        meshName: 'Lung_Left',
        name: 'Paru-paru Kiri',
        scientificName: 'Pulmo sinister',
        summary: 'Terdiri atas dua lobus (superior dan inferior) serta memiliki takik jantung (incisura cardiaca) untuk ruang jantung.',
      },
      {
        meshName: 'Trachea',
        name: 'Trakea (Batang Tenggorok)',
        scientificName: 'Trachea',
        summary: 'Saluran napas utama yang diperkuat cincin tulang rawan hialin berbentuk huruf C agar tetap terbuka.',
      },
      {
        meshName: 'Bronchi',
        name: 'Bronkus Utama',
        scientificName: 'Bronchi principales',
        summary: 'Percabangan trakea di karina yang menyalurkan udara masuk ke hilus paru-paru kanan dan kiri.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: ['Breathing'],
    shortSummary: 'Sepasang organ respirasi utama tempat difusi oksigen ke darah dan pelepasan karbon dioksida.',
    description:
      'Paru-paru adalah organ respirasi bertekstur spons elastis yang memenuhi sebagian besar rongga toraks. Melalui jutaan kantung udara mikroskopis bernama alveolus, paru-paru menyediakan area permukaan sangat luas untuk pertukaran oksigen dari udara dengan karbon dioksida dari darah kapiler.',
    location:
      'Berada di kanan dan kiri rongga dada (cavitas thoracis), dilindungi tulang rusuk (costae), mengapit mediastinum tempat jantung berada, dan bertumpu di atas otot diafragma.',
    functions: [
      'Melakukan pertukaran gas eksternal: menyerap oksigen (O2) dari udara inspirasi ke kapiler darah dan melepaskan karbon dioksida (CO2).',
      'Membantu menjaga keseimbangan asam-basa (pH) darah melalui pengaturan eliminasi CO2.',
      'Menyaring, menghangatkan, dan melembapkan udara sepanjang percabangan trakeobronkial menggunakan mukus dan silia.',
    ],
    structures: [
      {
        name: 'Paru Kanan (3 Lobus) & Paru Kiri (2 Lobus)',
        scientificName: 'Lobi pulmonis',
        detail: 'Paru kanan terbagi oleh fisura oblik dan horizontal menjadi 3 lobus, sedangkan paru kiri terbagi oleh fisura oblik menjadi 2 lobus.',
      },
      {
        name: 'Trakea dan Pohon Bronkial',
        scientificName: 'Arbor bronchialis',
        detail: 'Saluran udara bercabang dari trakea ke bronkus primer, bronkus lobaris, bronkus segmentalis, hingga bronkiolus respiratorius.',
      },
      {
        name: 'Alveolus & Membran Respirasi',
        scientificName: 'Alveoli pulmonis',
        detail: 'Unit fungsional terkecil yang dikelilingi jaring kapiler padat tempat difusi gas berlangsung.',
      },
      {
        name: 'Pleura Viseralis dan Parietalis',
        scientificName: 'Pleura',
        detail: 'Membran serosa ganda berisi cairan pleura tipis yang mengurangi gesekan saat paru mengembang dan mengempis.',
      },
    ],
    workingMechanism: [
      'Inspirasi (Menarik Napas): Diafragma berkontraksi bergerak ke bawah dan otot interkostal eksternal mengangkat tulang rusuk; volume rongga dada membesar, tekanan intrapulmonal turun di bawah tekanan atmosfer, sehingga udara mengalir masuk.',
      'Difusi Alveolar: Di alveolus, oksigen berdifusi menembus membran alveolokapiler untuk berikatan dengan hemoglobin, sementara karbon dioksida berdifusi keluar menuju ruang alveolus.',
      'Ekspirasi (Mengembuskan Napas): Diafragma dan otot interkostal berelaksasi; sifat elastis jaringan paru mengecilkan volume toraks sehingga udara kaya CO2 terdorong keluar.',
    ],
    organRelationships: [
      {
        organId: 'heart',
        organName: 'Jantung',
        relation: 'Menerima seluruh curah ventrikel kanan melalui arteri pulmonalis dan mengembalikan darah beroksigen ke atrium kiri.',
      },
      {
        organId: 'brain',
        organName: 'Otak',
        relation: 'Pusat pernapasan di medula oblongata dan pons (batang otak) mengatur ritme serta kedalaman napas berdasarkan kadar CO2 darah.',
      },
    ],
    relatedOrgans: ['heart', 'brain'],
    clinicalOrEducationalFacts: [
      'Kedua paru-paru manusia dewasa memiliki sekitar 300–500 juta alveolus dengan total luas permukaan pertukaran gas mencapai 70 meter persegi.',
      'Bronkus utama kanan lebih vertikal, lebih pendek, dan lebih lebar dibandingkan bronkus utama kiri.',
    ],
    cameraFocus: {
      target: [0.0, 1.32, 0.01],
      cameraOffset: [0.0, 0.08, 0.65],
    },
    references: [
      {
        title: 'Atlas of Human Anatomy',
        authorsOrSource: 'Frank H. Netter, MD',
        editionOrYear: '8th Edition, Elsevier',
      },
      {
        title: 'Guyton and Hall Textbook of Medical Physiology',
        authorsOrSource: 'John E. Hall, Michael E. Hall',
        editionOrYear: '14th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'brain',
    slug: 'otak',
    name: 'Otak',
    scientificName: 'Encephalon',
    englishName: 'Brain',
    systems: ['nervous', 'sensory'],
    modelGroup: 'brain',
    glbPath: '/models/organs/brain.glb',
    meshNames: ['Brain', 'Cerebrum', 'Cerebellum', 'Brainstem'],
    subStructures: [
      {
        meshName: 'Cerebrum',
        name: 'Otak Besar (Serebrum)',
        scientificName: 'Cerebrum (Telencephalon)',
        summary: 'Terdiri dari hemisfer kiri dan kanan dengan lipatan girus dan sulkus; pusat kognisi, memori, bahasa, sensorik sadar, dan gerak volunter.',
      },
      {
        meshName: 'Cerebellum',
        name: 'Otak Kecil (Serebelum)',
        scientificName: 'Cerebellum',
        summary: 'Terletak di bagian posterior-inferior di bawah lobus oksipital; mengoordinasikan keseimbangan, postur, dan presisi gerakan motorik.',
      },
      {
        meshName: 'Brainstem',
        name: 'Batang Otak',
        scientificName: 'Truncus encephali',
        summary: 'Meliputi mesensefalon, pons, dan medula oblongata; menghubungkan otak dengan medula spinalis serta mengatur fungsi vital otonom.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Pusat kendali sistem saraf pusat yang mengatur kognisi, persepsi sensorik, koordinasi gerak, dan homeostasis vital.',
    description:
      'Otak adalah organ utama sistem saraf pusat yang tersusun atas miliaran neuron dan sel glia yang saling terhubung melalui sinapsis. Otak memproses informasi sensorik dari seluruh tubuh, menghasilkan pikiran, memori, dan emosi, serta mengendalikan gerakan otot sadar maupun fungsi vital otomatis seperti pernapasan dan detak jantung.',
    location:
      'Terletak di dalam rongga tengkorak (cavitas cranii), dilindungi oleh tulang kranium, tiga lapisan selaput meninges (dura mater, araknoid mater, pia mater), serta bantalan cairan serebrospinal.',
    functions: [
      'Mengintegrasikan dan menafsirkan sinyal sensorik (penglihatan, pendengaran, peraba, pengecap, penciuman, dan propriosepsi).',
      'Merencanakan, memulai, dan mengoordinasikan gerakan motorik sadar maupun keseimbangan postur tubuh.',
      'Menjalankan fungsi luhur kognitif: penalaran, bahasa, pembelajaran, memori, kesadaran, dan emosi.',
      'Mengatur homeostasis otonom meliputi frekuensi napas, laju jantung, tekanan darah, suhu tubuh, dan siklus tidur.',
    ],
    structures: [
      {
        name: 'Serebrum (Otak Besar)',
        scientificName: 'Cerebrum',
        detail: 'Bagian terbesar otak dengan korteks berlipat (gyri dan sulci) yang terbagi menjadi lobus frontalis, parietalis, temporalis, dan oksipitalis.',
      },
      {
        name: 'Diensefalon (Talamus & Hipotalamus)',
        scientificName: 'Diencephalon',
        detail: 'Stasiun relai sinyal sensorik menuju korteks serta penghubung sistem saraf dengan sistem endokrin melalui kelenjar hipofisis.',
      },
      {
        name: 'Serebelum (Otak Kecil)',
        scientificName: 'Cerebellum',
        detail: 'Memiliki korteks berlipat halus (folia) yang menyempurnakan koordinasi otot dan pembelajaran motorik.',
      },
      {
        name: 'Batang Otak',
        scientificName: 'Truncus encephali',
        detail: 'Terdiri dari otak tengah (mesencephalon), pons, dan medula oblongata tempat asal sebagian besar saraf kranial.',
      },
    ],
    workingMechanism: [
      'Penerimaan Aferen: Reseptor sensorik di seluruh tubuh mengirim potensial aksi listrik melalui saraf tepi dan medula spinalis menuju talamus serta area korteks sensorik.',
      'Integrasi Sinaptik: Jaringan neuron kortikal dan subkortikal memproses sinyal menggunakan neurotransmiter kimiawi untuk mengenali pola, mengambil keputusan, dan menyimpan memori.',
      'Keluaran Eferen: Korteks motorik mengirim perintah turun melewati batang otak (dengan koreksi presisi dari serebelum) menuju otot rangka, sementara pusat otonom mengatur organ viseral.',
    ],
    organRelationships: [
      {
        organId: 'heart',
        organName: 'Jantung',
        relation: 'Sangat bergantung pada suplai oksigen dan glukosa kontinu dari darah yang dipompa jantung; batang otak mengatur laju jantung melalui saraf vagus dan simpatis.',
      },
      {
        organId: 'lungs',
        organName: 'Paru-paru',
        relation: 'Medula oblongata dan pons mengirim sinyal ritmis ke otot diafragma untuk mempertahankan ventilasi paru-paru.',
      },
    ],
    relatedOrgans: ['heart', 'lungs'],
    clinicalOrEducationalFacts: [
      'Meskipun berat otak hanya sekitar 2% dari total massa tubuh (~1,3–1,4 kg), otak mengonsumsi sekitar 20% oksigen dan energi glukosa tubuh.',
      'Lipatan girus dan sulkus memungkinkan korteks serebri yang luasnya sekitar 2.500 cm2 muat di dalam rongga tengkorak.',
    ],
    cameraFocus: {
      target: [0.0, 1.64, 0.0],
      cameraOffset: [0.22, 0.08, 0.42],
    },
    references: [
      {
        title: 'Principles of Neural Science',
        authorsOrSource: 'Eric R. Kandel, John D. Koester, Sarah H. Mack, Steven A. Siegelbaum',
        editionOrYear: '6th Edition, McGraw Hill',
      },
      {
        title: "Gray's Anatomy for Students",
        authorsOrSource: 'Richard L. Drake, A. Wayne Vogl, Adam W. M. Mitchell',
        editionOrYear: '5th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'esophagus',
    slug: 'kerongkongan',
    name: 'Kerongkongan',
    scientificName: 'Oesophagus',
    englishName: 'Esophagus',
    systems: ['digestive'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Esophagus'],
    subStructures: [
      {
        meshName: 'Esophagus',
        name: 'Saluran Esofagus',
        scientificName: 'Oesophagus (Pars cervicalis, thoracica, abdominalis)',
        summary: 'Tabung fibromuskular sepanjang ~25 cm yang mendorong bolus makanan dari faring ke lambung melalui gerak peristaltik.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Saluran berotot penghubung faring dengan lambung melalui gerakan peristaltik terkoordinasi.',
    description:
      'Kerongkongan atau esofagus adalah tabung muskular sepanjang kurang lebih 25 sentimeter yang berjalan di belakang trakea dan jantung, menembus diafragma melalui hiatus esofagus, lalu bermuara ke kardia lambung.',
    location:
      'Memanjang dari batas bawah faring di leher (setinggi vertebra servikal C6), turun melewati mediastinum posterior di rongga dada, menembus diafragma (setinggi T10), hingga menyatu dengan lambung di abdomen atas.',
    functions: [
      'Menyalurkan bolus makanan dan cairan dari faring menuju lambung melalui kontraksi peristaltik.',
      'Mencegah refluks asam lambung naik kembali ke esofagus melalui tonus sfingter esofagus bawah (LES).',
      'Melindungi dinding saluran dengan sekresi mukus pelumas saat makanan lewat.',
    ],
    structures: [
      {
        name: 'Mukosa Epitel Skuamosa Berlapis',
        scientificName: 'Tunica mucosa',
        detail: 'Lapisan epitel tebal tanpa keratin yang tahan terhadap gesekan mekanis makanan.',
      },
      {
        name: 'Lapisan Otot Sirkular & Longitudinal',
        scientificName: 'Tunica muscularis',
        detail: 'Sepertiga atas terdiri dari otot lurik, sepertiga tengah campuran, dan sepertiga bawah otot polos.',
      },
      {
        name: 'Sfingter Esofagus Atas & Bawah',
        scientificName: 'Sphincter oesophagi',
        detail: 'Katup fungsional di kedua ujung esofagus yang mengatur masuknya makanan dan mencegah aliran balik isi lambung.',
      },
    ],
    workingMechanism: [
      'Fase Esofageal Menelan: Setelah bolus melewati faring, sfingter esofagus atas membuka sesaat lalu menutup kembali.',
      'Gelombang Peristaltik: Otot sirkular di belakang bolus berkontraksi sementara otot di depannya berelaksasi, mendorong makanan turun dalam waktu sekitar 4–8 detik.',
      'Pembukaan Kardia: Sfingter esofagus bawah berelaksasi tepat sebelum bolus tiba agar makanan masuk ke lambung, kemudian menutup rapat kembali.',
    ],
    organRelationships: [
      {
        organId: 'stomach',
        organName: 'Lambung',
        relation: 'Bermuara langsung pada bagian kardia lambung melalui perbatasan gastroesofageal.',
      },
      {
        organId: 'lungs',
        organName: 'Paru-paru',
        relation: 'Berjalan tepat di sebelah posterior batang trakea dan bronkus utama kiri di mediastinum.',
      },
    ],
    relatedOrgans: ['stomach', 'lungs'],
    clinicalOrEducationalFacts: [
      'Gerak peristaltik esofagus tetap mampu mendorong makanan ke lambung bahkan ketika seseorang menelan dalam posisi berbaring.',
    ],
    cameraFocus: {
      target: [0.0, 1.31, -0.01],
      cameraOffset: [0.28, 0.06, 0.48],
    },
    references: [
      {
        title: "Gray's Anatomy for Students",
        authorsOrSource: 'Richard L. Drake et al.',
        editionOrYear: '5th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'stomach',
    slug: 'lambung',
    name: 'Lambung',
    scientificName: 'Gaster (Ventriculus)',
    englishName: 'Stomach',
    systems: ['digestive'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Stomach'],
    subStructures: [
      {
        meshName: 'Stomach',
        name: 'Lambung (Kardia, Fundus, Korpus, Pilorus)',
        scientificName: 'Gaster',
        summary: 'Organ pencernaan berbentuk huruf J yang mencampur makanan dengan asam klorida (HCl) dan enzim pepsin menjadi kimus.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Kantung muskular berbentuk J yang mencerna makanan secara mekanis dan kimiawi dengan asam lambung serta enzim.',
    description:
      'Lambung adalah bagian saluran pencernaan yang melebar menyerupai huruf J di antara esofagus dan usus dua belas jari (duodenum). Lambung berfungsi sebagai penampung sementara makanan, pengaduk mekanis yang kuat, serta ruang pencernaan kimiawi terutama untuk pemecahan awal protein.',
    location:
      'Terletak di kuadran kiri atas abdomen (regio epigastrika dan hipokondriaka kiri), tepat di bawah kubah kiri diafragma, di sebelah kiri hati, dan di depan pankreas.',
    functions: [
      'Menyimpan makanan sementara dan mengatur kecepatan pengosongan kimus ke usus halus.',
      'Mengaduk dan menghancurkan bolus makanan secara mekanis melalui tiga lapisan otot polos menjadi bubur kimus (chyme).',
      'Memulai pencernaan kimiawi protein menggunakan enzim pepsin dan asam klorida (HCl).',
      'Menghasilkan faktor intrinsik (intrinsic factor) yang esensial untuk penyerapan vitamin B12 di ileum.',
    ],
    structures: [
      {
        name: 'Empat Regio Anatomis',
        scientificName: 'Cardia, Fundus, Corpus, Pars pylorica',
        detail: 'Meliputi pintu masuk kardia, kubah fundus di atas, badan utama korpus, serta antrum dan kanal pilorus yang bermuara ke sfingter pilorus.',
      },
      {
        name: 'Tiga Lapisan Otot Polos',
        scientificName: 'Stratum longitudinale, circulare, fibrae obliquae',
        detail: 'Tambahan lapisan otot oblik di bagian terdalam memungkinkan lambung memeras dan mengaduk makanan secara efektif.',
      },
      {
        name: 'Kelenjar Gastrik & Lipatan Rugae',
        scientificName: 'Glandulae gastricae & Plicae gastricae',
        detail: 'Sel parietal menyekresi HCl dan faktor intrinsik, sel chief menyekresi pepsinogen, dan sel mukus melindungi dinding lambung.',
      },
    ],
    workingMechanism: [
      'Relaksasi Reseptif: Saat makanan masuk dari esofagus, lipatan mukosa (rugae) merentang sehingga volume lambung meningkat tanpa lonjakan tekanan.',
      'Sekresi Getah Lambung: Asam klorida menurunkan pH menjadi sekitar 1,5–3,5 untuk membunuh mikroba dan mengaktifkan pepsinogen menjadi pepsin.',
      'Pencampuran & Pengosongan Pilorus: Gelombang peristaltik mendorong kimus menuju antrum; sfingter pilorus melepaskan kimus sedikit demi sedikit ke duodenum.',
    ],
    organRelationships: [
      {
        organId: 'esophagus',
        organName: 'Kerongkongan',
        relation: 'Menerima bolus makanan dari esofagus melalui ostium kardia.',
      },
      {
        organId: 'small-intestine',
        organName: 'Usus Halus',
        relation: 'Menyalurkan kimus asam melalui sfingter pilorus langsung ke segmen pertama usus halus (duodenum).',
      },
      {
        organId: 'pancreas',
        organName: 'Pankreas',
        relation: 'Pankreas terletak tepat di belakang lambung dan menyekresi bikarbonat ke duodenum untuk menetralkan kimus asam dari lambung.',
      },
    ],
    relatedOrgans: ['esophagus', 'small-intestine', 'pancreas', 'liver'],
    clinicalOrEducationalFacts: [
      'Lapisan mukus bikarbonat di permukaan epitel lambung mencegah asam klorida mencerna dinding lambung itu sendiri.',
      'Kapasitas lambung kosong hanya sekitar 50–100 mL, namun dapat mengembang hingga menampung sekitar 1,5–2 liter makanan dan cairan.',
    ],
    cameraFocus: {
      target: [0.055, 1.115, 0.03],
      cameraOffset: [0.16, 0.05, 0.45],
    },
    references: [
      {
        title: 'Principles of Anatomy and Physiology',
        authorsOrSource: 'Gerard J. Tortora, Bryan H. Derrickson',
        editionOrYear: '16th Edition, Wiley',
      },
    ],
  },
  {
    id: 'liver',
    slug: 'hati',
    name: 'Hati',
    scientificName: 'Hepar',
    englishName: 'Liver',
    systems: ['digestive'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Liver'],
    subStructures: [
      {
        meshName: 'Liver',
        name: 'Hati (Lobus Kanan & Lobus Kiri)',
        scientificName: 'Hepar (Lobus hepatis dexter et sinister)',
        summary: 'Kelenjar internal terbesar dalam tubuh yang mengatur metabolisme nutrisi, detoksifikasi darah portal, dan produksi cairan empedu.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Kelenjar metabolik terbesar tubuh yang memproduksi empedu, memproses nutrisi darah portal, dan mendetoksifikasi zat asing.',
    description:
      'Hati adalah organ kelenjar terbesar di dalam tubuh manusia dengan berat sekitar 1,4–1,6 kg pada orang dewasa. Hati menerima suplai darah ganda dari arteri hepatika (kaya oksigen) dan vena porta hepatika (kaya nutrisi hasil serapan saluran cerna) untuk diproses oleh sel-sel hepatosit.',
    location:
      'Terletak di kuadran kanan atas rongga abdomen (regio hipokondriaka kanan dan epigastrika), tepat di bawah diafragma dan terlindung oleh lengkung tulang rusuk kanan bawah.',
    functions: [
      'Memproduksi cairan empedu (bile) untuk mengemulsikan lemak di dalam usus halus agar mudah dicerna enzim lipase.',
      'Mengatur metabolisme karbohidrat (menyimpan glikogen dan menjaga kadar glukosa darah), lipid, dan protein.',
      'Mendetoksifikasi obat-obatan, hormon, alkohol, serta mengubah amonia toksik menjadi urea untuk dibuang oleh ginjal.',
      'Menyintesis protein plasma darah penting seperti albumin dan faktor-faktor pembekuan darah.',
    ],
    structures: [
      {
        name: 'Lobus Hepatis (Kanan, Kiri, Kaudatus, Kuadratus)',
        scientificName: 'Lobi hepatis',
        detail: 'Lobus kanan berukuran jauh lebih besar daripada lobus kiri yang meruncing menyeberangi garis tengah.',
      },
      {
        name: 'Lobulus Hati & Hepatosit',
        scientificName: 'Lobuli hepatis',
        detail: 'Unit mikroskopis berbentuk heksagonal tempat darah sinusoid mengalir melewati lempeng hepatosit menuju vena sentralis.',
      },
      {
        name: 'Porta Hepatis & Saluran Empedu',
        scientificName: 'Porta hepatis & Ductus hepaticus',
        detail: 'Gerbang keluar-masuknya vena porta, arteri hepatika, dan duktus hepatikus yang mengalirkan empedu.',
      },
    ],
    workingMechanism: [
      'Filtrasi Vena Porta: Darah yang baru menyerap glukosa, asam amino, dan zat lain dari lambung serta usus mengalir ke sinusoid hati melalui vena porta.',
      'Pemrosesan Metabolik: Hepatosit menyerap kelebihan glukosa menjadi glikogen, menetralkan racun melalui enzim sitokrom P450, dan merombak bilirubin.',
      'Sekresi Empedu: Hepatosit terus memproduksi empedu ke kanalikuli biliaris yang dialirkan menuju kantung empedu dan duodenum saat makanan berlemak tiba.',
    ],
    organRelationships: [
      {
        organId: 'small-intestine',
        organName: 'Usus Halus',
        relation: 'Menyalurkan empedu ke duodenum melalui duktus koledokus serta menerima darah kaya nutrisi dari usus melalui vena porta.',
      },
      {
        organId: 'stomach',
        organName: 'Lambung',
        relation: 'Lobus kiri hati menutupi sebagian permukaan anterior kecil lambung dan terhubung melalui omentum minus.',
      },
      {
        organId: 'heart',
        organName: 'Jantung',
        relation: 'Mengalirkan darah yang telah diproses melalui vena hepatika langsung ke vena kava inferior menuju atrium kanan jantung.',
      },
    ],
    relatedOrgans: ['small-intestine', 'stomach', 'pancreas', 'heart'],
    clinicalOrEducationalFacts: [
      'Hati menjalankan lebih dari 500 fungsi biokimia vital dan memiliki daya regenerasi jaringan paling tinggi di antara organ dalam manusia.',
    ],
    cameraFocus: {
      target: [-0.06, 1.145, 0.03],
      cameraOffset: [-0.14, 0.06, 0.46],
    },
    references: [
      {
        title: "Gray's Anatomy for Students",
        authorsOrSource: 'Richard L. Drake et al.',
        editionOrYear: '5th Edition, Elsevier',
      },
      {
        title: 'Guyton and Hall Textbook of Medical Physiology',
        authorsOrSource: 'John E. Hall, Michael E. Hall',
        editionOrYear: '14th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'pancreas',
    slug: 'pankreas',
    name: 'Pankreas',
    scientificName: 'Pancreas',
    englishName: 'Pancreas',
    systems: ['digestive', 'endocrine'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Pancreas'],
    subStructures: [
      {
        meshName: 'Pancreas',
        name: 'Pankreas (Kaput, Korpus, Kauda)',
        scientificName: 'Pancreas (Caput, Corpus, Cauda)',
        summary: 'Kelenjar ganda eksokrin dan endokrin yang menghasilkan enzim pencernaan lengkap serta hormon insulin dan glukagon.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Kelenjar campuran eksokrin-endokrin penghasil enzim pencernaan ke duodenum serta hormon insulin dan glukagon ke darah.',
    description:
      'Pankreas adalah organ kelenjar memanjang yang unik karena berperan dalam dua sistem tubuh sekaligus: sebagai kelenjar eksokrin pada sistem pencernaan yang menyekresi getah pankreas kaya enzim dan bikarbonat, serta sebagai kelenjar endokrin yang menyekresi hormon pengatur gula darah langsung ke aliran darah.',
    location:
      'Terletak secara retroperitoneal melintang di dinding posterior abdomen atas, tepat di belakang lambung; bagian kepalanya (caput) dipeluk oleh lengkung huruf C duodenum dan ekornya (cauda) mengarah ke kiri menuju limpa.',
    functions: [
      'Fungsi Eksokrin: Menghasilkan enzim amilase pankreas (pencerna karbohidrat), lipase (pencerna lemak), serta tripsinogen/kimotripsinogen (pencerna protein).',
      'Menyekresi ion bikarbonat (HCO3-) untuk menetralkan kimus asam yang masuk dari lambung ke duodenum.',
      'Fungsi Endokrin: Sel beta menghasilkan insulin untuk menurunkan glukosa darah, sedangkan sel alfa menghasilkan glukagon untuk menaikkan glukosa darah.',
    ],
    structures: [
      {
        name: 'Kaput, Kolum, Korpus, dan Kauda',
        scientificName: 'Caput, Collum, Corpus, Cauda pancreatis',
        detail: 'Struktur makroskopis memanjang dari lengkung duodenum di sisi kanan-tengah hingga ke hilus limpa di sisi kiri.',
      },
      {
        name: 'Asinus Eksokrin & Duktus Pankreatikus',
        scientificName: 'Acini pancreatici & Ductus pancreaticus',
        detail: 'Sekitar 98% massa pankreas berupa sel asinar penghasil getah pencernaan yang bermuara ke papila duodeni mayor.',
      },
      {
        name: 'Pulau Langerhans',
        scientificName: 'Insulae pancreaticae',
        detail: 'Kelompok sel endokrin mikroskopis (sel alfa, beta, delta, PP) yang kaya kapiler darah.',
      },
    ],
    workingMechanism: [
      'Respons Pencernaan: Saat kimus asam memasuki duodenum, hormon sekretin dan kolesistokinin (CCK) memicu pankreas mengalirkan bikarbonat dan enzim pencernaan melalui duktus pankreatikus.',
      'Aktivasi Aman di Usus: Enzim pemecah protein disekresikan dalam bentuk tidak aktif (zimogen) dan baru diaktifkan di lumen duodenum agar tidak mencerna jaringan pankreas sendiri.',
      'Regulasi Glikemik: Ketika gula darah naik setelah makan, pulau Langerhans melepaskan insulin ke kapiler darah agar sel tubuh menyerap glukosa.',
    ],
    organRelationships: [
      {
        organId: 'small-intestine',
        organName: 'Usus Halus',
        relation: 'Kaput pankreas menyatu erat dengan duodenum dan menyalurkan getah pankreas langsung ke lumen duodenum.',
      },
      {
        organId: 'stomach',
        organName: 'Lambung',
        relation: 'Berada tepat di sebelah posterior lambung, dipisahkan oleh bursa omentalis.',
      },
      {
        organId: 'liver',
        organName: 'Hati',
        relation: 'Duktus pankreatikus bergabung dengan duktus koledokus dari hati sebelum bermuara ke duodenum; hormon insulin dan glukagon pankreas langsung mengatur penyimpanan glikogen di hati.',
      },
    ],
    relatedOrgans: ['small-intestine', 'stomach', 'liver'],
    clinicalOrEducationalFacts: [
      'Pankreas memproduksi sekitar 1,2 hingga 1,5 liter getah pencernaan kaya enzim setiap harinya.',
    ],
    cameraFocus: {
      target: [0.015, 1.075, 0.0],
      cameraOffset: [0.14, 0.05, 0.44],
    },
    references: [
      {
        title: 'Principles of Anatomy and Physiology',
        authorsOrSource: 'Gerard J. Tortora, Bryan H. Derrickson',
        editionOrYear: '16th Edition, Wiley',
      },
    ],
  },
  {
    id: 'small-intestine',
    slug: 'usus-halus',
    name: 'Usus Halus',
    scientificName: 'Intestinum tenue',
    englishName: 'Small Intestine',
    systems: ['digestive'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Small_Intestine'],
    subStructures: [
      {
        meshName: 'Small_Intestine',
        name: 'Usus Halus (Duodenum, Jejunum, Ileum)',
        scientificName: 'Intestinum tenue',
        summary: 'Saluran berliku tempat berlangsungnya sebagian besar pencernaan kimiawi akhir dan penyerapan sekitar 90% nutrisi makanan.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Lokasi utama penyelesaian pencernaan kimiawi dan penyerapan nutrisi ke aliran darah serta pembuluh limfa.',
    description:
      'Usus halus adalah saluran pencernaan berliku yang memanjang dari sfingter pilorus lambung hingga katup ileosekal usus besar. Dengan bantuan lipatan sirkular, vili, dan mikrovili, usus halus menjadi lokasi utama penyerapan karbohidrat, asam amino, asam lemak, vitamin, dan mineral.',
    location:
      'Menempati bagian tengah dan bawah rongga abdomen, dibingkai di sisi kanan, atas, dan kirinya oleh lengkung usus besar.',
    functions: [
      'Menyelesaikan pencernaan kimiawi karbohidrat, protein, dan lemak dengan bantuan getah pankreas, empedu hati, serta enzim brush-border.',
      'Menyerap sekitar 90% nutrisi hasil pencernaan, elektrolit, dan sebagian besar air ke kapiler darah dan lakteal limfa.',
      'Menggerakkan serta mencampur kimus melalui kontraksi segmentasi dan gelombang peristaltik.',
    ],
    structures: [
      {
        name: 'Duodenum (Usus Dua Belas Jari)',
        scientificName: 'Duodenum',
        detail: 'Segmen pertama terpendek (~25 cm) berbentuk huruf C yang menerima kimus dari lambung serta muara empedu dan getah pankreas.',
      },
      {
        name: 'Jejunum (Usus Kosong)',
        scientificName: 'Jejunum',
        detail: 'Segmen tengah berdinding tebal dan kaya vaskularisasi tempat penyerapan gula sederhana, asam amino, dan asam lemak paling aktif.',
      },
      {
        name: 'Ileum (Usus Penyerapan)',
        scientificName: 'Ileum',
        detail: 'Segmen terpanjang yang menyerap garam empedu serta vitamin B12, dilengkapi jaringan limfoid plak Peyer sebelum bermuara ke sekum.',
      },
    ],
    workingMechanism: [
      'Netralisasi & Emulsifikasi: Di duodenum, bikarbonat pankreas menetralkan asam lambung sementara garam empedu memecah butiran lemak besar.',
      'Hidrolisis Enzimatik: Enzim lumen dan mikrovili memecah polimer nutrisi menjadi monosakarida, asam amino, serta asam lemak bebas.',
      'Absorpsi Trans-epitel: Monosakarida dan asam amino masuk ke kapiler vena porta menuju hati, sedangkan kilomikron lemak diserap melalui pembuluh lakteal limfa.',
    ],
    organRelationships: [
      {
        organId: 'stomach',
        organName: 'Lambung',
        relation: 'Menerima kimus secara bertahap dari pilorus lambung ke duodenum.',
      },
      {
        organId: 'liver',
        organName: 'Hati',
        relation: 'Menerima empedu dari hati dan mengirimkan seluruh darah kaya nutrisi yang baru diserap ke hati melalui vena porta.',
      },
      {
        organId: 'pancreas',
        organName: 'Pankreas',
        relation: 'Menerima enzim pencernaan dan bikarbonat dari duktus pankreatikus di duodenum.',
      },
      {
        organId: 'large-intestine',
        organName: 'Usus Besar',
        relation: 'Menyalurkan sisa kimus yang tidak terserap melalui katup ileosekal menuju sekum usus besar.',
      },
    ],
    relatedOrgans: ['stomach', 'liver', 'pancreas', 'large-intestine'],
    clinicalOrEducationalFacts: [
      'Panjang usus halus pada manusia hidup adalah sekitar 3–5 meter (dan memanjang hingga ~6 meter saat tonus otot hilang), dengan vili dan mikrovili yang melipatgandakan luas penyerapan ratusan kali lipat.',
    ],
    cameraFocus: {
      target: [0.0, 0.985, 0.03],
      cameraOffset: [0.0, 0.04, 0.52],
    },
    references: [
      {
        title: 'Atlas of Human Anatomy',
        authorsOrSource: 'Frank H. Netter, MD',
        editionOrYear: '8th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'large-intestine',
    slug: 'usus-besar',
    name: 'Usus Besar',
    scientificName: 'Intestinum crassum',
    englishName: 'Large Intestine',
    systems: ['digestive'],
    modelGroup: 'digestive',
    glbPath: '/models/organs/digestive-system.glb',
    meshNames: ['Large_Intestine'],
    subStructures: [
      {
        meshName: 'Large_Intestine',
        name: 'Usus Besar (Sekum, Kolon, Rektum)',
        scientificName: 'Intestinum crassum (Caecum, Colon, Rectum)',
        summary: 'Segmen akhir saluran cerna yang menyerap kembali air dan elektrolit, menampung mikrobiota komensal, serta membentuk feses.',
      },
    ],
    models: {
      male: true,
      female: true,
    },
    animations: [],
    shortSummary: 'Bagian akhir saluran pencernaan yang mengabsorpsi sisa air dan elektrolit serta memadatkan sisa makanan untuk eliminasi.',
    description:
      'Usus besar adalah saluran pencernaan berdiameter lebih lebar (~6,5 cm) sepanjang kurang lebih 1,5 meter yang membingkai gulungan usus halus di rongga abdomen. Organ ini berperan penting dalam menjaga keseimbangan cairan tubuh dengan menyerap kembali sisa air dan mineral dari residu pencernaan.',
    location:
      'Dimulai dari sekum di kuadran kanan bawah abdomen, naik sebagai kolon asendens, melintang di bawah hati dan lambung sebagai kolon transversum, turun di sisi kiri sebagai kolon desendens, berbelok sebagai kolon sigmoid, dan berakhir di rektum pada rongga pelvis.',
    functions: [
      'Menyerap kembali sisa air dan elektrolit (seperti natrium dan klorida) sehingga mengubah kimus cair menjadi feses padat-lunak.',
      'Menjadi habitat mikrobiota usus yang memfermentasi serat tak tercerna dan menyintesis vitamin K serta beberapa vitamin B.',
      'Menyimpan dan mendorong feses menuju rektum untuk dikeluarkan melalui proses defekasi.',
    ],
    structures: [
      {
        name: 'Sekum dan Apendiks Vermiformis',
        scientificName: 'Caecum et Appendix vermiformis',
        detail: 'Kantung awal usus besar di bawah katup ileosekal yang dilengkapi umbai cacing kaya jaringan limfoid.',
      },
      {
        name: 'Empat Segmen Kolon',
        scientificName: 'Colon ascendens, transversum, descendens, sigmoideum',
        detail: 'Memiliki ciri khas tiga pita otot memanjang (taeniae coli) yang membentuk kantung-kantung berlekuk (haustra).',
      },
      {
        name: 'Rektum dan Kanal Anal',
        scientificName: 'Rectum et Canalis analis',
        detail: 'Bagian terminal lurus di pelvis yang dikendalikan oleh sfingter ani internus (otot polos) dan eksternus (otot rangka sadar).',
      },
    ],
    workingMechanism: [
      'Pengisian Sekum: Katup ileosekal membuka secara periodik setelah makan (refleks gastroileal) untuk mengalirkan residu dari ileum ke sekum.',
      'Kontraksi Haustral & Absorpsi: Gerakan mengaduk lambat antar-haustra memaparkan residu ke mukosa kolon agar air, elektrolit, dan vitamin hasil bakteri diserap.',
      'Peristaltik Massa: Beberapa kali sehari, gelombang kontraksi kuat mendorong feses menuju kolon sigmoid dan rektum hingga memicu refleks defekasi.',
    ],
    organRelationships: [
      {
        organId: 'small-intestine',
        organName: 'Usus Halus',
        relation: 'Terhubung langsung dengan ujung ileum melalui katup ileosekal di kuadran kanan bawah.',
      },
      {
        organId: 'liver',
        organName: 'Hati',
        relation: 'Kolon asendens membelok menjadi kolon transversum tepat di bawah permukaan inferior lobus kanan hati (fleksura hepatika).',
      },
    ],
    relatedOrgans: ['small-intestine', 'liver', 'stomach'],
    clinicalOrEducationalFacts: [
      'Tidak seperti usus halus, mukosa usus besar tidak memiliki vili, melainkan kaya akan sel goblet penghasil mukus pelumas.',
    ],
    cameraFocus: {
      target: [0.0, 0.99, 0.02],
      cameraOffset: [0.0, 0.04, 0.58],
    },
    references: [
      {
        title: "Gray's Anatomy for Students",
        authorsOrSource: 'Richard L. Drake et al.',
        editionOrYear: '5th Edition, Elsevier',
      },
    ],
  },
  {
    id: 'kidneys',
    slug: 'ginjal',
    name: 'Ginjal',
    scientificName: 'Renes',
    englishName: 'Kidneys',
    systems: ['urinary', 'endocrine'],
    modelGroup: null,
    glbPath: null,
    meshNames: [],
    subStructures: [],
    models: {
      male: false,
      female: false,
    },
    animations: [],
    shortSummary: 'Sepasang organ retroperitoneal penyaring darah untuk membentuk urine, menjaga keseimbangan cairan-elektrolit, dan mengatur tekanan darah.',
    description:
      'Ginjal adalah sepasang organ berbentuk kacang merah yang menyaring plasma darah melalui jutaan unit fungsional bernama nefron. Selain membuang limbah metabolisme nitrogen seperti urea dan kreatinin melalui urine, ginjal mengatur keseimbangan air, elektrolit, pH darah, serta menghasilkan hormon eritropoietin dan enzim renin.',
    location:
      'Terletak secara retroperitoneal di dinding posterior abdomen kanan dan kiri tulang belakang setinggi vertebra T12–L3; ginjal kanan sedikit lebih rendah karena posisi hati di atasnya.',
    functions: [
      'Menyaring sekitar 180 liter filtrat plasma darah per hari dan menyerap kembali air serta zat berguna melalui nefron.',
      'Mengatur volume cairan ekstraseluler, osmolaritas, keseimbangan elektrolit, dan keseimbangan asam-basa darah.',
      'Menghasilkan eritropoietin (merangsang produksi sel darah merah) dan renin (mengatur tekanan darah melalui sistem RAA).',
    ],
    structures: [
      {
        name: 'Korteks dan Medula Renalis',
        scientificName: 'Cortex et Medulla renalis',
        detail: 'Lapisan luar korteks dan piramida medula tempat korpuskulus renalis serta tubulus nefron berada.',
      },
      {
        name: 'Pelvis Renalis',
        scientificName: 'Pelvis renalis',
        detail: 'Ruang pengumpul berbentuk corong di hilus ginjal yang mengalirkan urine menuju ureter.',
      },
    ],
    workingMechanism: [
      'Filtrasi Glomerulus: Tekanan darah di kapiler glomerulus menyaring air dan molekul kecil masuk ke kapsula Bowman.',
      'Reabsorpsi & Sekresi Tubulus: Tubulus ginjal menyerap kembali glukosa, asam amino, dan ~99% air, sembari menyekresikan ion hidrogen dan sisa obat.',
      'Ekskresi Urine: Filtrat akhir terkumpul di duktus kolektivus menuju pelvis renalis dan ureter.',
    ],
    organRelationships: [
      {
        organId: 'heart',
        organName: 'Jantung',
        relation: 'Menerima sekitar 20–25% curah jantung melalui arteri renalis dan mengatur tekanan darah yang memengaruhi beban kerja jantung.',
      },
      {
        organId: 'liver',
        organName: 'Hati',
        relation: 'Mengekskresikan urea yang disintesis oleh hati dari hasil metabolisme amonia protein.',
      },
    ],
    relatedOrgans: ['heart', 'liver'],
    clinicalOrEducationalFacts: [
      'Setiap satu ginjal manusia sehat mengandung sekitar 1 juta unit penyaring mikroskopis yang disebut nefron.',
      'Catatan Platform: Materi referensi pustaka tersedia lengkap; model 3D interaktif Sistem Urinaria dijadwalkan pada Fase 6.',
    ],
    references: [
      {
        title: 'Guyton and Hall Textbook of Medical Physiology',
        authorsOrSource: 'John E. Hall, Michael E. Hall',
        editionOrYear: '14th Edition, Elsevier',
      },
    ],
  },
];

export const INTERACTIVE_3D_ORGANS = ORGANS_DATA.filter(
  (organ) => organ.models.male || organ.models.female
);

export function getOrganById(id: string | null | undefined): OrganData | undefined {
  if (!id) return undefined;
  return ORGANS_DATA.find((organ) => organ.id === id);
}

export function getOrganBySlug(slug: string | undefined): OrganData | undefined {
  if (!slug) return undefined;
  return ORGANS_DATA.find((organ) => organ.slug === slug);
}
