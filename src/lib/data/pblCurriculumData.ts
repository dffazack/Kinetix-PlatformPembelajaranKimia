import { Lesson, Question, StudentResult, User } from '../types';

export const SEED_USERS: User[] = [
  {
    id: 'teacher-1',
    email: 'friska.farah@kinetix.id',
    name: 'Friska Farah Faridah',
    role: 'TEACHER',
    school: 'S1 Pendidikan Kimia (NIM: 240331605527)',
    avatar: '👩‍🏫',
  },
  {
    id: 'student-1',
    email: 'budi@siswa.kinetix.id',
    name: 'Budi Pratama',
    role: 'STUDENT',
    school: 'SMA Negeri 1 Sains Kimia - XI MIPA 1',
    avatar: '👨‍🎓',
  },
  {
    id: 'student-2',
    email: 'aulia@siswa.kinetix.id',
    name: 'Aulia Zahra',
    role: 'STUDENT',
    school: 'SMA Negeri 1 Sains Kimia - XI MIPA 1',
    avatar: '👩‍🎓',
  },
  {
    id: 'student-3',
    email: 'dimas@siswa.kinetix.id',
    name: 'Dimas Wahyu',
    role: 'STUDENT',
    school: 'SMA Negeri 1 Sains Kimia - XI MIPA 2',
    avatar: '🧑‍🎓',
  },
];

// ============================================================================
// KONTEN KEGIATAN BELAJAR (KB 1 - KB 5 DENGAN 9 TAB PER KB + ASESMEN SUMATIF)
// ============================================================================

const KB1_MATERIAL_BLOCKS = [
  {
    id: 'kb1-mat-h1',
    type: 'heading' as const,
    content: '1. Reaksi Cepat dan Reaksi Lambat',
  },
  {
    id: 'kb1-mat-t1',
    type: 'text' as const,
    content:
      'Dalam kehidupan sehari-hari kita menemui reaksi kimia dengan kecepatan yang berbeda-beda:\n\n' +
      '• **Sangat cepat (sepersekian detik):** Ledakan kembang api, pembakaran bensin.\n' +
      '• **Cepat (detik sampai menit):** Tablet effervescent larut dalam air, kertas terbakar.\n' +
      '• **Lambat (jam sampai hari):** Susu menjadi asam, buah membusuk.\n' +
      '• **Sangat lambat (bulan sampai ribuan tahun):** Perkaratan besi, pelapukan batuan, pembentukan fosil.',
  },
  {
    id: 'kb1-mat-h2',
    type: 'heading' as const,
    content: '2. Pengertian Laju Reaksi',
  },
  {
    id: 'kb1-mat-t2',
    type: 'text' as const,
    content:
      'Pada saat reaksi berlangsung, pereaksi (reaktan) berkurang dan hasil reaksi (produk) bertambah. Karena itu, laju reaksi dapat dinyatakan sebagai:\n' +
      '1. Berkurangnya konsentrasi pereaksi per satuan waktu, atau\n' +
      '2. Bertambahnya konsentrasi produk per satuan waktu.\n\n' +
      'Keterangan: v = laju reaksi; Δ[A] = perubahan konsentrasi A (nilai akhir dikurangi nilai awal); Δt = selang waktu. Tanda negatif dipakai pada pereaksi karena Δ[A] bernilai negatif (konsentrasi turun), sedangkan laju selalu bernilai positif.\n' +
      'Satuan laju reaksi: mol/L per detik, ditulis M s⁻¹ atau mol L⁻¹ s⁻¹ (jika memakai menit: M menit⁻¹).',
  },
  {
    id: 'kb1-mat-eq1',
    type: 'equation' as const,
    content: 'v = − Δ[A] / Δt = + Δ[B] / Δt   (Satuan: M s⁻¹ atau mol L⁻¹ s⁻¹)',
    metadata: {
      caption: 'Persamaan laju reaksi umum untuk reaksi A → B',
    },
  },
  {
    id: 'kb1-mat-h3',
    type: 'heading' as const,
    content: '3. Laju Reaksi dan Koefisien Reaksi',
  },
  {
    id: 'kb1-mat-eq2',
    type: 'equation' as const,
    content: 'v = − (1/a) Δ[A]/Δt = − (1/b) Δ[B]/Δt = + (1/c) Δ[C]/Δt = + (1/d) Δ[D]/Δt',
    metadata: {
      caption: 'Perbandingan laju zat berbanding lurus dengan koefisien pada reaksi aA + bB → cC + dD',
    },
  },
  {
    id: 'kb1-mat-ex1',
    type: 'callout' as const,
    content:
      'Contoh 1: Pada reaksi N₂ + 3H₂ → 2NH₃, konsentrasi H₂ turun dari 0,90 M menjadi 0,60 M dalam 10 detik.\n' +
      '• Laju berkurangnya H₂ = (0,90 − 0,60) ÷ 10 = 0,03 M s⁻¹\n' +
      '• Perbandingan koefisien NH₃ : H₂ = 2 : 3 → Laju terbentuknya NH₃ = (2/3) × 0,03 = 0,02 M s⁻¹\n' +
      '• Laju reaksi = laju H₂ ÷ koefisien H₂ = 0,03 ÷ 3 = 0,01 M s⁻¹',
    metadata: { variant: 'formula' as const },
  },
  {
    id: 'kb1-mat-h4',
    type: 'heading' as const,
    content: '4. Laju Reaksi Rata-rata & Laju Sesaat',
  },
  {
    id: 'kb1-mat-t4',
    type: 'text' as const,
    content:
      '**Laju Rata-rata** dihitung dalam selang waktu tertentu. Contoh data pereaksi A:\n' +
      '• t = 0 s ([A] = 1,00 M) → t = 10 s ([A] = 0,80 M): v = (1,00 − 0,80) ÷ 10 = 0,020 M s⁻¹\n' +
      '• t = 10 s ([A] = 0,80 M) → t = 20 s ([A] = 0,64 M): v = (0,80 − 0,64) ÷ 10 = 0,016 M s⁻¹\n' +
      '• t = 20 s ([A] = 0,64 M) → t = 30 s ([A] = 0,52 M): v = (0,64 − 0,52) ÷ 10 = 0,012 M s⁻¹\n' +
      'Laju makin kecil seiring waktu karena konsentrasi pereaksi berkurang sehingga peluang partikel bertemu makin kecil.\n\n' +
      '**Laju Sesaat** adalah laju pada satu waktu tertentu, sama dengan kemiringan (gradien) garis singgung kurva konsentrasi terhadap waktu pada titik tersebut. Laju sesaat pada t = 0 disebut laju awal.',
  },
  {
    id: 'kb1-mat-h5',
    type: 'heading' as const,
    content: '5. Cara Mengukur Laju Reaksi di Laboratorium',
  },
  {
    id: 'kb1-mat-t5',
    type: 'text' as const,
    content:
      '• **Volume gas yang terbentuk:** Logam Mg + HCl atau tablet effervescent (diukur dengan gelas ukur terbalik / spuit gas).\n' +
      '• **Massa yang berkurang:** Marmer (CaCO₃) + HCl yang melepas gas CO₂ (diukur dengan neraca).\n' +
      '• **Perubahan warna atau kekeruhan:** Natrium tiosulfat dengan asam (diukur dengan stopwatch / kolorimeter).\n' +
      '• **Perubahan pH:** Reaksi asam dengan basa tertentu (diukur dengan pH meter).',
  },
  {
    id: 'kb1-mat-fill',
    type: 'fill_blank' as const,
    content:
      'Latihan Cepat: Pada reaksi N₂ + 3H₂ → 2NH₃, jika laju berkurangnya H₂ adalah 0,03 M s⁻¹, maka laju terbentuknya gas NH₃ adalah [blank] M s⁻¹.',
    metadata: {
      blankId: 'kb1-fill-nh3',
      correctAnswer: '0,02',
      acceptableAnswers: ['0,02', '0.02', '0,02 M/s', '0.02 M/s'],
      hint: 'Gunakan perbandingan koefisien NH₃ : H₂ = 2 : 3 dikalikan 0,03.',
    },
  },
];

const KB2_MATERIAL_BLOCKS = [
  {
    id: 'kb2-mat-h1',
    type: 'heading' as const,
    content: '1. Teori Tumbukan & Syarat Tumbukan Efektif',
  },
  {
    id: 'kb2-mat-t1',
    type: 'text' as const,
    content:
      'Reaksi kimia terjadi karena partikel-partikel pereaksi (atom, ion, atau molekul) saling bertumbukan sehingga ikatan lama putus dan ikatan baru terbentuk. Tumbukan yang menghasilkan reaksi disebut **tumbukan efektif**.\n\n' +
      '**Dua syarat tumbukan efektif:**\n' +
      '1. **Energi cukup:** Energi kinetik partikel yang bertumbukan ≥ energi minimum yang diperlukan (energi aktivasi / Ea).\n' +
      '2. **Orientasi tepat:** Posisi dan arah partikel saat bertumbukan memungkinkan bagian yang bereaksi saling bertemu.\n\n' +
      'Analogi: Dua orang berpapasan di lorong sempit. Jika bersenggolan pelan (energi kecil) atau saling memunggungi (orientasi salah), tidak terjadi reaksi.',
  },
  {
    id: 'kb2-mat-h2',
    type: 'heading' as const,
    content: '2. Energi Aktivasi (Ea) dan Diagram Energi',
  },
  {
    id: 'kb2-mat-t2',
    type: 'text' as const,
    content:
      '**Energi aktivasi (Ea)** adalah energi minimum yang harus dimiliki partikel agar tumbukan menghasilkan reaksi—diibaratkan sebagai "bukit" energi yang harus didaki pereaksi sebelum berubah menjadi produk:\n\n' +
      '• **Tingkat energi pereaksi:** Posisi awal energi potensial pereaksi.\n' +
      '• **Puncak kurva:** Keadaan transisi (kompleks teraktivasi).\n' +
      '• **Selisih puncak dengan pereaksi:** Energi aktivasi (Ea).\n' +
      '• **Tingkat energi produk:** Posisi akhir energi potensial produk.\n\n' +
      'Semakin besar Ea, semakin sedikit tumbukan yang berenergi cukup sehingga reaksi berlangsung makin lambat.',
  },
  {
    id: 'kb2-mat-h3',
    type: 'heading' as const,
    content: '3. Pengaruh Konsentrasi terhadap Laju Reaksi',
  },
  {
    id: 'kb2-mat-t3',
    type: 'text' as const,
    content:
      'Pada konsentrasi lebih tinggi, jumlah partikel per satuan volume lebih banyak sehingga jarak antarpartikel lebih dekat dan **frekuensi tumbukan meningkat**. Akibatnya, tumbukan efektif lebih sering terjadi dan laju reaksi naik.\n\n' +
      'Contoh nyata: Bara arang menyala lebih terang saat dikipas (konsentrasi O₂ naik); larutan pembersih kerak pekat bekerja lebih cepat daripada yang encer; tabung oksigen dijauhkan dari api.',
  },
  {
    id: 'kb2-mat-h4',
    type: 'heading' as const,
    content: '4. Pengaruh Luas Permukaan Bidang Sentuh',
  },
  {
    id: 'kb2-mat-t4',
    type: 'text' as const,
    content:
      'Memperkecil ukuran zat padat (mengubah gumpalan menjadi serbuk) memperbesar luas permukaan bidang sentuh sehingga lebih banyak partikel terpapar dan tumbukan efektif lebih sering terjadi.\n\n' +
      '• **Perhitungan kubus:** Kubus bersisi 4 cm memiliki luas 6 × 4² = 96 cm². Jika dipotong menjadi 64 kubus kecil bersisi 1 cm, luas total menjadi 64 × (6 × 1²) = 384 cm² (4 kali luas semula).\n' +
      '• **Contoh nyata:** Debu tepung/batu bara mudah meledak; obat serbuk (puyer) lebih cepat diserap tubuh daripada tablet besar.',
  },
  {
    id: 'kb2-mat-call',
    type: 'callout' as const,
    content:
      'Variabel Percobaan Terkendali:\n' +
      '• Variabel Bebas: Yang sengaja diubah (misal bentuk logam pita vs serbuk).\n' +
      '• Variabel Terikat: Yang diamati/diukur (waktu reaksi habis atau volume gas H₂).\n' +
      '• Variabel Kontrol: Yang dijaga tetap (massa logam, konsentrasi & volume HCl, suhu).',
    metadata: { variant: 'tip' as const },
  },
];

const KB3_MATERIAL_BLOCKS = [
  {
    id: 'kb3-mat-h1',
    type: 'heading' as const,
    content: '1. Pengaruh Suhu & Aturan Kuantitatif Kenaikan Suhu',
  },
  {
    id: 'kb3-mat-t1',
    type: 'text' as const,
    content:
      'Ketika suhu dinaikkan, partikel mendapat tambahan energi kinetik sehingga bergerak lebih cepat. Akibat utamanya adalah **jumlah partikel yang memiliki energi ≥ Ea meningkat tajam** (sementara nilai Ea sendiri tetap).',
  },
  {
    id: 'kb3-mat-eq',
    type: 'equation' as const,
    content: 'v₂ = v₁ × a^((T₂ − T₁)/b)   dan   t₂ = t₁ × (1/a)^((T₂ − T₁)/b)',
    metadata: {
      caption: 'Jika setiap kenaikan suhu b °C laju menjadi a kali lipat (umumnya a = 2 setiap b = 10 °C)',
    },
  },
  {
    id: 'kb3-mat-ex',
    type: 'callout' as const,
    content:
      'Contoh Perhitungan Suhu:\n' +
      '1. Laju pada 30 °C adalah 0,02 M s⁻¹ (naik 2× setiap 10 °C). Pada 60 °C: v₂ = 0,02 × 2^((60−30)/10) = 0,02 × 2³ = 0,16 M s⁻¹.\n' +
      '2. Reaksi selesai dalam 40 detik pada 25 °C (naik 2× setiap 10 °C). Pada 55 °C: t₂ = 40 × (1/2)³ = 40 ÷ 8 = 5 detik.',
    metadata: { variant: 'formula' as const },
  },
  {
    id: 'kb3-mat-h2',
    type: 'heading' as const,
    content: '2. Katalis, Jenis Katalis, & Enzim',
  },
  {
    id: 'kb3-mat-t2',
    type: 'text' as const,
    content:
      '**Katalis** adalah zat yang mempercepat laju reaksi tanpa ikut habis bereaksi dengan cara **menyediakan jalur reaksi alternatif yang memiliki Energi Aktivasi (Ea) lebih rendah**. Katalis tidak mengubah jumlah produk akhir maupun entalpi reaksi (ΔH).\n\n' +
      '**Jenis-jenis Katalis:**\n' +
      '• **Katalis Homogen (fase sama dengan pereaksi):** Asam sulfat pada esterifikasi; ion Fe³⁺ pada penguraian H₂O₂.\n' +
      '• **Katalis Heterogen (fase berbeda dengan pereaksi):** Padatan MnO₂ pada H₂O₂ cair; logam Pt, Pd, Rh pada catalytic converter kendaraan.\n' +
      '• **Biokatalis (Enzim):** Protein katalis dalam makhluk hidup (amilase di air liur, pepsin di lambung, katalase di hati). Enzim bekerja optimal pada **suhu optimum** (~37 °C pada manusia) dan mengalami kerusakan struktur (**denaturasi**) jika suhu terlalu tinggi.\n' +
      '• **Inhibitor:** Zat yang memperlambat reaksi, misalnya pengawet makanan natrium benzoat.',
  },
];

const KB4_MATERIAL_BLOCKS = [
  {
    id: 'kb4-mat-h1',
    type: 'heading' as const,
    content: '1. Bentuk Umum Persamaan Laju Reaksi & Makna Orde',
  },
  {
    id: 'kb4-mat-eq',
    type: 'equation' as const,
    content: 'v = k [A]ᵐ [B]ⁿ   (Orde total = m + n)',
    metadata: {
      caption: 'Nilai m dan n ditentukan melalui eksperimen, bukan langsung dari koefisien persamaan reaksi.',
    },
  },
  {
    id: 'kb4-mat-t1',
    type: 'text' as const,
    content:
      '**Makna Orde Reaksi (jika konsentrasi dilipatduakan):**\n' +
      '• **Orde 0:** Laju tetap (×1). Laju tidak bergantung pada konsentrasi zat tersebut (grafik v vs [A] berupa garis mendatar).\n' +
      '• **Orde 1:** Laju menjadi 2 kali. Laju berbanding lurus dengan konsentrasi (grafik garis lurus miring melalui titik asal).\n' +
      '• **Orde 2:** Laju menjadi 4 kali. Laju berbanding kuadrat dengan konsentrasi (grafik parabola melengkung naik).\n\n' +
      'Secara umum: jika konsentrasi dikalikan p pada orde x, maka laju dikalikan pˣ.',
  },
  {
    id: 'kb4-mat-h2',
    type: 'heading' as const,
    content: '2. Menentukan Orde & Tetapan Laju (k) dari Data Laju Awal',
  },
  {
    id: 'kb4-mat-ex',
    type: 'callout' as const,
    content:
      'Contoh Data Reaksi 2NO + O₂ → 2NO₂:\n' +
      '• Percobaan 1: [NO] = 0,010 M; [O₂] = 0,010 M → v = 2,5 × 10⁻⁶ M s⁻¹\n' +
      '• Percobaan 2: [NO] = 0,020 M; [O₂] = 0,010 M → v = 1,0 × 10⁻⁵ M s⁻¹\n' +
      '• Percobaan 3: [NO] = 0,010 M; [O₂] = 0,020 M → v = 5,0 × 10⁻⁶ M s⁻¹\n\n' +
      'Penyelesaian:\n' +
      '• Orde NO (Percobaan 1 & 2, [O₂] tetap): [NO] naik 2×, laju naik 4× → 2ˣ = 4 → x = 2.\n' +
      '• Orde O₂ (Percobaan 1 & 3, [NO] tetap): [O₂] naik 2×, laju naik 2× → 2ʸ = 2 → y = 1.\n' +
      '• Persamaan laju: v = k [NO]² [O₂] (orde total = 3).\n' +
      '• Tetapan laju k: 2,5×10⁻⁶ = k (0,010)² (0,010) → k = 2,5 M⁻² s⁻¹.',
    metadata: { variant: 'formula' as const },
  },
  {
    id: 'kb4-mat-t2',
    type: 'text' as const,
    content:
      '**Aturan Satuan Tetapan Laju (k):**\n' +
      'Untuk orde total i, satuan k = **M¹⁻ⁱ s⁻¹**:\n' +
      '• Orde total 0 → M s⁻¹\n' +
      '• Orde total 1 → s⁻¹\n' +
      '• Orde total 2 → M⁻¹ s⁻¹\n' +
      '• Orde total 3 → M⁻² s⁻¹\n\n' +
      'Catatan: Nilai k hanya berubah jika **suhu berubah** atau **ditambahkan katalis** (tidak dipengaruhi perubahan konsentrasi).',
  },
];

const KB5_MATERIAL_BLOCKS = [
  {
    id: 'kb5-mat-h1',
    type: 'heading' as const,
    content: '1. Rangkuman Pengaruh Semua Faktor terhadap Laju Reaksi',
  },
  {
    id: 'kb5-mat-t1',
    type: 'text' as const,
    content:
      '• **Konsentrasi naik:** Laju naik (partikel lebih rapat, tumbukan lebih sering) | Ea tetap | k tetap.\n' +
      '• **Luas permukaan naik:** Laju naik (bidang sentuh lebih luas, tumbukan lebih sering) | Ea tetap | k tetap.\n' +
      '• **Suhu naik:** Laju naik (lebih banyak partikel berenergi ≥ Ea) | Ea tetap | k naik.\n' +
      '• **Katalis ditambahkan:** Laju naik (jalur reaksi baru dengan Ea lebih rendah) | Ea turun | k naik.\n' +
      '• **Inhibitor ditambahkan:** Laju turun (menghambat jalur reaksi / tumbukan efektif) | Ea efektif naik | k turun.',
  },
  {
    id: 'kb5-mat-h2',
    type: 'heading' as const,
    content: '2. Mekanisme Reaksi & Tahap Penentu Laju',
  },
  {
    id: 'kb5-mat-t2',
    type: 'text' as const,
    content:
      'Banyak reaksi berlangsung melalui beberapa tahap sederhana yang disebut **mekanisme reaksi**. Tahap yang berlangsung paling lambat disebut **tahap penentu laju**.\n\n' +
      'Contoh reaksi 2NO₂ + F₂ → 2NO₂F:\n' +
      '• Tahap 1 (lambat): NO₂ + F₂ → NO₂F + F\n' +
      '• Tahap 2 (cepat): NO₂ + F → NO₂F\n' +
      'Persamaan laju mengikuti tahap lambat: **v = k [NO₂][F₂]** (orde NO₂ adalah 1, bukan 2 seperti koefisiennya).',
  },
  {
    id: 'kb5-mat-h3',
    type: 'heading' as const,
    content: '3. Penerapan dalam Industri & Kehidupan (Kerangka IDEAL)',
  },
  {
    id: 'kb5-mat-t3',
    type: 'text' as const,
    content:
      '• **Industri Amonia (Proses Haber):** Katalis besi (Fe), suhu kompromi 400–500 °C, dan tekanan tinggi 150–300 atm untuk mempercepat pembentukan NH₃ tanpa merusak rendemen.\n' +
      '• **Asam Sulfat (Proses Kontak):** Katalis V₂O₅ pada suhu sedang untuk oksidasi SO₂ menjadi SO₃.\n' +
      '• **Kendaraan Bermotor:** Katalis Pt, Pd, Rh pada catalytic converter mengubah gas CO dan NO beracun menjadi CO₂, N₂, dan H₂O.\n' +
      '• **Pangan & Kesehatan:** Penyimpanan suhu rendah (lemari es/freezer), pengeringan, penggaraman, dan pengawet (inhibitor) memperlambat pembusukan makanan dan penguraian obat.\n' +
      '• **Keselamatan & Korosi:** Kontrol debu/oksigen mencegah ledakan debu; pelapisan cat/galvanisasi melindungi besi dari kontak dengan O₂ dan air.\n\n' +
      '**Kerangka Pemecahan Masalah IDEAL:** Identifikasi tujuan → Daftar faktor → Evaluasi untung-rugi (biaya, keamanan, lingkungan) → Ambil keputusan berbasis teori tumbukan → Lakukan uji/simulasi.',
  },
];

export const PBL_LESSONS: Lesson[] = [
  // ==========================================================================
  // KB 1: MENGUKUR CEPAT LAMBATNYA REAKSI (9 TAB)
  // ==========================================================================
  {
    id: 'kb-1',
    orderNumber: 1,
    slug: 'kb-1',
    title: 'KB 1: Mengukur Cepat Lambatnya Reaksi',
    subtitle: 'Pengertian Laju Reaksi, Satuan, Laju Rata-rata, Laju Sesaat, & Koefisien Reaksi',
    description:
      'Memahami pengertian laju reaksi sebagai perubahan konsentrasi per satuan waktu, menghitung laju rata-rata, menghubungkan laju dengan koefisien reaksi, serta menafsirkan grafik konsentrasi terhadap waktu.',
    duration: '90 Menit',
    videoUrl: 'https://youtu.be/vTD0h6d_H-Y?si=bVyD1eZUoyrY9A8K',
    pblProblem:
      'Misteri Tablet Vitamin: Bima membandingkan tablet effervescent Merek P (berhenti bergelembung dalam 90 detik) dan Merek Q (150 detik) dalam 200 mL air bersuhu sama. Merek mana yang bereaksi lebih cepat dan bagaimana menyatakannya secara kuantitatif?',
    simulationType: 'COLLISION_THEORY',
    hasSimulation: true,
    objectives: [
      'Menjelaskan pengertian laju reaksi sebagai perubahan konsentrasi per satuan waktu.',
      'Mengelompokkan peristiwa kimia sehari-hari ke dalam reaksi cepat dan reaksi lambat berdasarkan data pengamatan.',
      'Menghitung laju reaksi rata-rata dari data percobaan.',
      'Menghubungkan laju perubahan setiap zat dengan koefisien reaksi.',
      'Menafsirkan grafik konsentrasi terhadap waktu untuk menyimpulkan laju reaksi.',
    ],
    reflectionPrompts: [
      'Bagian mana dari materi KB 1 yang paling membuatmu penasaran? Mengapa?',
      'Strategi belajar apa yang paling membantumu memahami perhitungan laju (menggambar grafik, berdiskusi, mengulang contoh)?',
      'Selesaikan kalimat: "Setelah KB 1, saya sadar bahwa reaksi di sekitarku ...."',
      'Evaluasi diri: Beri tanda (Saya paham / Saya masih ragu / Saya perlu bantuan) pada kelima tujuan pembelajaran KB 1.',
    ],
    contentBlocks: KB1_MATERIAL_BLOCKS,
    tabs: [
      {
        id: 'kb1-tab-1',
        orderIndex: 1,
        title: 'Tujuan',
        subtitle: '1. Tujuan Pembelajaran KB 1',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-tuj-call',
            type: 'callout',
            content:
              'Setelah mempelajari Kegiatan Belajar 1 (Mengukur Cepat Lambatnya Reaksi), peserta didik diharapkan mampu menguasai 5 capaian berikut:',
            metadata: { variant: 'info', caption: 'Target Capaian Belajar' },
          },
          {
            id: 'kb1-tuj-list',
            type: 'text',
            content:
              '1. Menjelaskan pengertian laju reaksi sebagai perubahan konsentrasi per satuan waktu.\n' +
              '2. Mengelompokkan peristiwa kimia sehari-hari ke dalam reaksi cepat dan reaksi lambat berdasarkan data pengamatan.\n' +
              '3. Menghitung laju reaksi rata-rata dari data percobaan.\n' +
              '4. Menghubungkan laju perubahan setiap zat dengan koefisien reaksi.\n' +
              '5. Menafsirkan grafik konsentrasi terhadap waktu untuk menyimpulkan laju reaksi.',
          },
        ],
      },
      {
        id: 'kb1-tab-2',
        orderIndex: 2,
        title: 'Tes Awal',
        subtitle: '2. Tes Awal (Asesmen Diagnostik KB 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-diag-info',
            type: 'callout',
            content:
              'Petunjuk: Pilih satu jawaban yang paling tepat (5 soal). Skor tidak memengaruhi nilai akhir.\n' +
              '• Skor ≥ 80 (4–5 benar): Sangat baik, langsung lanjut ke Apersepsi dan Materi.\n' +
              '• Skor < 80 (0–3 benar): Disarankan mempelajari penguatan prasyarat (konsep mol, molaritas, dan koefisien reaksi) sebelum melanjutkan.',
            metadata: { variant: 'warning', caption: 'Aturan Diagnostik & Penguatan Prasyarat' },
          },
          {
            id: 'kb1-diag-quiz',
            type: 'diagnostic_test',
            content: 'Asesmen Diagnostik KB 1: Prasyarat Laju Reaksi',
          },
        ],
      },
      {
        id: 'kb1-tab-3',
        orderIndex: 3,
        title: 'Apersepsi',
        subtitle: '3. Apersepsi & Pertanyaan Pemantik',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-aper-text',
            type: 'text',
            content:
              'Bayangkan dua kejadian. Pertama, kamu menjatuhkan tablet vitamin effervescent ke dalam segelas air, lalu gelembung muncul dan tablet habis dalam beberapa menit. Kedua, sebuah paku yang tertinggal di halaman sekolah baru tampak berkarat setelah berminggu-minggu. Keduanya sama-sama reaksi kimia, tetapi kecepatannya sangat berbeda.',
          },
          {
            id: 'kb1-aper-q1',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik 1: Reaksi apa saja di sekitarmu yang terjadi sangat cepat? Reaksi apa yang sangat lambat?',
            metadata: { hint: 'Tuliskan minimal 2 contoh reaksi cepat dan 2 contoh reaksi lambat.' },
          },
          {
            id: 'kb1-aper-q2',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik 2: Bagaimana cara kamu membuktikan secara ilmiah bahwa suatu reaksi lebih cepat daripada reaksi lain, dan mengapa dokter/apoteker perlu mengetahuinya?',
            metadata: { hint: 'Hubungkan dengan besaran yang dapat diukur terhadap waktu.' },
          },
        ],
      },
      {
        id: 'kb1-tab-4',
        orderIndex: 4,
        title: 'Masalah',
        subtitle: '4. Masalah Kontekstual (PBL Fase 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-prob-box',
            type: 'callout',
            content:
              'Permasalahan Kontekstual: Misteri Tablet Vitamin\n' +
              'Bima ingin membandingkan dua merek tablet vitamin effervescent, Merek P dan Merek Q. Keduanya dimasukkan ke dalam gelas berisi 200 mL air dengan suhu yang sama. Bima melihat Merek P berhenti bergelembung setelah 90 detik, sedangkan Merek Q setelah 150 detik. Bima bertanya-tanya merek mana yang "bereaksi lebih cepat" dan bagaimana cara menyatakannya dengan angka, bukan hanya perasaan.',
            metadata: { variant: 'info', caption: 'Orientasi Masalah Kontekstual' },
          },
          {
            id: 'kb1-prob-rumusan',
            type: 'text',
            content:
              '**Rumusan Masalah untuk Kelompokmu:**\n' +
              '1. Apa yang dimaksud dengan "cepat" dan "lambat" dalam reaksi kimia?\n' +
              '2. Besaran apa yang bisa diukur untuk menyatakan laju reaksi?\n' +
              '3. Bagaimana menghitung dan menafsirkan laju reaksi dari data percobaan?',
          },
          {
            id: 'kb1-prob-hipotesis',
            type: 'paragraph_essay',
            content:
              'Tuliskan hipotesis awal kelompokmu untuk menjawab ketiga rumusan masalah Bima di atas:',
            metadata: { hint: 'Susun dugaan sementara sebelum melakukan penyelidikan.' },
          },
        ],
      },
      {
        id: 'kb1-tab-5',
        orderIndex: 5,
        title: 'Materi',
        subtitle: '5. Materi Inti: Mengukur Cepat Lambatnya Reaksi',
        type: 'MATERIAL',
        contentBlocks: KB1_MATERIAL_BLOCKS,
      },
      {
        id: 'kb1-tab-6',
        orderIndex: 6,
        title: 'Penyelidikan',
        subtitle: '6. Aktivitas Penyelidikan (PBL Fase 1–4) + Joyful',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-inv-1',
            type: 'text',
            content:
              '**Aktivitas 1 (Fase 1 PBL, 15 menit): Tonton dan Tanya**\n' +
              'Amati perbandingan kembang api, tablet effervescent, dan paku berkarat, lalu tulis tiga pertanyaan pada papan diskusi kelas.\n\n' +
              '**Aktivitas 2 (Fase 2 PBL, 10 menit): Hipotesis Kelompok**\n' +
              'Tentukan besaran yang paling akurat untuk mengukur cepat lambatnya reaksi tablet effervescent.\n\n' +
              '**Aktivitas 3 (Fase 3 PBL, 30 menit): Eksperimen Virtual Tablet Effervescent**\n' +
              'Pilih 200 mL air bersuhu 28 °C, masukkan 1 tablet utuh, dan catat volume gas CO₂ setiap 20 detik:\n' +
              '• t = 0 s → 0 mL | t = 20 s → 30 mL | t = 40 s → 52 mL | t = 60 s → 68 mL | t = 80 s → 78 mL | t = 100 s → 84 mL | t = 120 s → 86 mL.\n\n' +
              '**Aktivitas 4 (Fase 4 PBL, 20 menit): Infografis Digital**\n' +
              'Susun poster digital berjudul "Cara Mengukur dan Menghitung Laju Reaksi" memuat definisi, rumus, satuan, dan contoh sehari-hari.\n\n' +
              '**Aktivitas Joyful: Kuis Tebak Cepat atau Lambat**\n' +
              'Kelompokkan 8 peristiwa (petasan, buah matang, pelapukan batu, dll.) ke kategori Cepat, Lambat, atau Sangat Lambat.',
          },
          {
            id: 'kb1-inv-essay',
            type: 'paragraph_essay',
            content:
              'Analisis Data Percobaan: Hitung laju pembentukan CO₂ (mL/s) pada selang 0–20 s, 40–60 s, dan 100–120 s, lalu jelaskan mengapa laju gas makin kecil menjelang akhir reaksi!',
            metadata: { hint: 'Gunakan rumus ΔV / Δt untuk tiap selang waktu.' },
          },
          {
            id: 'kb1-inv-cta',
            type: 'experiment_cta',
            content:
              'Jalankan simulasi interaktif di Laboratorium Virtual Kinetix untuk mengamati tumbukan dan perubahan konsentrasi terhadap waktu secara langsung!',
            metadata: {
              experimentType: 'COLLISION_THEORY',
              buttonLabel: 'Buka Virtual Lab: Laju & Tumbukan',
            },
          },
        ],
      },
      {
        id: 'kb1-tab-7',
        orderIndex: 7,
        title: 'Diskusi',
        subtitle: '7. Forum Diskusi Kelompok & Kelas',
        type: 'DISCUSSION',
        contentBlocks: [
          {
            id: 'kb1-disc-prompt',
            type: 'callout',
            content:
              'Bahan Diskusi Kelas KB 1:\n' +
              '1. Bima menyimpulkan bahwa Merek P bereaksi lebih cepat karena selesai dalam 90 detik. Apa lagi yang perlu dipastikan agar kesimpulannya adil? (petunjuk: massa zat, volume air, suhu)\n' +
              '2. Mengapa laju reaksi tidak cukup dinyatakan dengan satuan waktu saja?\n' +
              '3. Mengapa laju reaksi pada awal percobaan hampir selalu paling besar?',
            metadata: { variant: 'tip', caption: 'Pertanyaan Pemandu Diskusi' },
          },
        ],
      },
      {
        id: 'kb1-tab-8',
        orderIndex: 8,
        title: 'Refleksi',
        subtitle: '8. Refleksi Pembelajaran (PBL Fase 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb1-ref-1',
            type: 'paragraph_essay',
            content:
              '1. Bagian mana dari materi KB 1 yang paling membuatmu penasaran, dan strategi belajar apa yang paling membantumu memahami perhitungan laju?',
          },
          {
            id: 'kb1-ref-2',
            type: 'paragraph_essay',
            content:
              '2. Selesaikan kalimat berikut dan evaluasi pencapaianmu: "Setelah KB 1, saya sadar bahwa reaksi di sekitarku ...." (Sertakan penilaian diri: Saya paham / Masih ragu / Perlu bantuan pada 5 tujuan KB 1).',
          },
        ],
      },
      {
        id: 'kb1-tab-9',
        orderIndex: 9,
        title: 'Tes Akhir',
        subtitle: '9. Tes Akhir (Asesmen Formatif KB 1)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'kb1-eval-rule',
            type: 'callout',
            content:
              'Kriteria Ketuntasan Asesmen Formatif KB 1:\n' +
              '• Skor 80–100: Sangat Baik — Lanjut ke KB 2.\n' +
              '• Skor 60–79: Baik — Lanjut ke KB 2.\n' +
              '• Skor < 60: Perlu Pengulangan — Silakan pelajari kembali Tab Materi KB 1 sebelum melanjutkan.',
            metadata: { variant: 'info', caption: 'Panduan Tindak Lanjut Skor Formatif' },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KB 2: TUMBUKAN ANTARPARTIKEL, KONSENTRASI, DAN LUAS PERMUKAAN (9 TAB)
  // ==========================================================================
  {
    id: 'kb-2',
    orderNumber: 2,
    slug: 'kb-2',
    title: 'KB 2: Tumbukan Antarpartikel, Konsentrasi, dan Luas Permukaan',
    subtitle: 'Teori Tumbukan, Energi Aktivasi, Pengaruh Konsentrasi & Luas Permukaan Bidang Sentuh',
    description:
      'Menjelaskan teori tumbukan dan syarat tumbukan efektif, energi aktivasi pada diagram energi, serta pengaruh konsentrasi dan luas permukaan bidang sentuh dengan variabel terkendali.',
    duration: '90 Menit',
    videoUrl: 'https://www.youtube.com/watch?v=jENpGlJ0dzA',
    pblProblem:
      'Debu Tepung yang Meledak: Awan debu tepung terigu di pabrik roti tersulut percikan api hingga meledak hebat, sedangkan tepung dalam karung tidak terbakar; dan nyala api las membesar di udara kaya oksigen.',
    simulationType: 'FACTORS_REACTION',
    hasSimulation: true,
    objectives: [
      'Menjelaskan teori tumbukan dan syarat terjadinya tumbukan efektif.',
      'Menjelaskan pengertian energi aktivasi menggunakan diagram energi sederhana.',
      'Menjelaskan pengaruh konsentrasi terhadap laju reaksi berdasarkan teori tumbukan.',
      'Menjelaskan pengaruh luas permukaan bidang sentuh terhadap laju reaksi.',
      'Merancang dan menafsirkan percobaan sederhana dengan mengendalikan variabel.',
    ],
    reflectionPrompts: [
      'Apa satu hal baru yang kamu pahami tentang apa yang terjadi di tingkat partikel?',
      'Bagian simulasi mana yang paling membantumu memahami tumbukan efektif? Mengapa?',
      'Di mana kamu bisa menerapkan pengetahuan ini untuk mencegah bahaya di rumah atau sekolah?',
      'Seberapa yakin kamu menjelaskan teori tumbukan kepada teman (skala 1–5)?',
    ],
    contentBlocks: KB2_MATERIAL_BLOCKS,
    tabs: [
      {
        id: 'kb2-tab-1',
        orderIndex: 1,
        title: 'Tujuan',
        subtitle: '1. Tujuan Pembelajaran KB 2',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-tuj-call',
            type: 'callout',
            content:
              'Setelah mempelajari Kegiatan Belajar 2 (Tumbukan Antarpartikel, Konsentrasi, dan Luas Permukaan), peserta didik mampu:',
            metadata: { variant: 'info', caption: 'Target Capaian Belajar' },
          },
          {
            id: 'kb2-tuj-list',
            type: 'text',
            content:
              '1. Menjelaskan teori tumbukan dan syarat terjadinya tumbukan efektif.\n' +
              '2. Menjelaskan pengertian energi aktivasi menggunakan diagram energi sederhana.\n' +
              '3. Menjelaskan pengaruh konsentrasi terhadap laju reaksi berdasarkan teori tumbukan.\n' +
              '4. Menjelaskan pengaruh luas permukaan bidang sentuh terhadap laju reaksi.\n' +
              '5. Merancang dan menafsirkan percobaan sederhana dengan mengendalikan variabel.',
          },
        ],
      },
      {
        id: 'kb2-tab-2',
        orderIndex: 2,
        title: 'Tes Awal',
        subtitle: '2. Tes Awal (Asesmen Diagnostik KB 2)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-diag-info',
            type: 'callout',
            content:
              'Petunjuk: Jawab 5 soal diagnostik berikut untuk memetakan pemahaman wujud zat, molaritas, luas permukaan kubus, pengenceran, dan energi kinetik.\n' +
              '• Skor ≥ 80: Lanjut ke Apersepsi & Materi.\n' +
              '• Skor < 80: Pelajari kembali penguatan prasyarat sebelum melanjutkan.',
            metadata: { variant: 'warning', caption: 'Aturan Diagnostik & Penguatan Prasyarat' },
          },
          {
            id: 'kb2-diag-quiz',
            type: 'diagnostic_test',
            content: 'Asesmen Diagnostik KB 2: Prasyarat Tumbukan & Konsentrasi',
          },
        ],
      },
      {
        id: 'kb2-tab-3',
        orderIndex: 3,
        title: 'Apersepsi',
        subtitle: '3. Apersepsi & Pertanyaan Pemantik',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-aper-text',
            type: 'text',
            content:
              'Pernahkah kamu mencoba membakar sepotong kayu balok dan membandingkannya dengan serbuk gergaji? Kayu balok sulit menyala, sedangkan serbuk gergaji mudah terbakar. Di dapur, kamu juga tahu bahwa gula pasir lebih cepat larut daripada gula batu.',
          },
          {
            id: 'kb2-aper-q1',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik: Mengapa serbuk lebih mudah bereaksi daripada bentuk gumpalan, apa yang terjadi di tingkat partikel ketika dua zat bereaksi, dan apakah setiap pertemuan antarpartikel pasti menghasilkan reaksi?',
          },
        ],
      },
      {
        id: 'kb2-tab-4',
        orderIndex: 4,
        title: 'Masalah',
        subtitle: '4. Masalah Kontekstual (PBL Fase 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-prob-box',
            type: 'callout',
            content:
              'Permasalahan Kontekstual: Debu Tepung yang Meledak\n' +
              'Sebuah pabrik roti kecil mengalami kebakaran hebat akibat awan debu tepung terigu yang tersebar di udara dan tersulut percikan api mesin, sementara karung tepung di gudang tidak terbakar. Di bengkel sebelah, tukang las selalu mencegah kebocoran tabung oksigen karena api menyala sangat hebat di udara kaya oksigen.',
            metadata: { variant: 'info', caption: 'Orientasi Masalah Kontekstual' },
          },
          {
            id: 'kb2-prob-rumusan',
            type: 'text',
            content:
              '**Rumusan Masalah untuk Kelompokmu:**\n' +
              '1. Mengapa tepung berupa debu halus lebih mudah terbakar daripada tepung dalam karung?\n' +
              '2. Mengapa nyala api membesar pada udara yang kaya oksigen (konsentrasi oksigen tinggi)?\n' +
              '3. Apa penjelasan di tingkat partikel untuk kedua gejala tersebut?',
          },
          {
            id: 'kb2-prob-hipotesis',
            type: 'paragraph_essay',
            content:
              'Tuliskan penjelasan dugaan sementara kelompokmu pada tingkat submikroskopik (partikel):',
          },
        ],
      },
      {
        id: 'kb2-tab-5',
        orderIndex: 5,
        title: 'Materi',
        subtitle: '5. Materi Inti: Teori Tumbukan, Konsentrasi & Luas Permukaan',
        type: 'MATERIAL',
        contentBlocks: KB2_MATERIAL_BLOCKS,
      },
      {
        id: 'kb2-tab-6',
        orderIndex: 6,
        title: 'Penyelidikan',
        subtitle: '6. Aktivitas Penyelidikan (PBL Fase 1–4) + Joyful',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-inv-text',
            type: 'text',
            content:
              '**Aktivitas 1 (Fase 1 PBL, 15 menit): Orientasi Masalah**\n' +
              'Amati fenomena ledakan debu tepung dan nyala arang yang dikipas, lalu catat pengamatan dan dugaan penyebabnya.\n\n' +
              '**Aktivitas 2 (Fase 3 PBL, 25 menit): Simulasi Tumbukan Partikel**\n' +
              'Uji tumbukan satu molekul (pelan vs cepat) serta banyak partikel (jumlah sedikit vs banyak). Amati tumbukan yang gagal bereaksi karena energi kurang atau orientasi salah.\n\n' +
              '**Aktivitas 3 (Fase 3 PBL, 30 menit): Eksperimen Virtual Dua Faktor**\n' +
              '• Percobaan A (Konsentrasi): Pita Mg 0,1 g + 50 mL HCl (0,5 M; 1,0 M; 2,0 M) → Data acuan waktu habis: 120 s; 60 s; 30 s.\n' +
              '• Percobaan B (Luas Permukaan): Mg 0,1 g bentuk pita vs serbuk + 50 mL HCl 1,0 M.\n\n' +
              '**Aktivitas 4 (Fase 4 PBL, 20 menit): Poster Rekomendasi Keselamatan**\n' +
              'Buat poster digital "5 Aturan Aman Mencegah Ledakan Debu di Pabrik Tepung" berbasis teori tumbukan.\n\n' +
              '**Aktivitas Joyful: Permainan "Tabrak Efektif"**\n' +
              'Tentukan apakah ilustrasi tumbukan dua partikel tergolong Efektif atau Tidak Efektif.',
          },
          {
            id: 'kb2-inv-essay',
            type: 'paragraph_essay',
            content:
              'Analisis Percobaan: Identifikasi variabel bebas, terikat, dan kontrol pada Percobaan A & B, serta jelaskan perbedaan laju reaksi Mg pita vs serbuk menggunakan teori tumbukan!',
          },
          {
            id: 'kb2-inv-cta',
            type: 'experiment_cta',
            content:
              'Buka Laboratorium Virtual untuk menguji simulasi Faktor Konsentrasi & Luas Permukaan secara langsung!',
            metadata: {
              experimentType: 'FACTORS_REACTION',
              buttonLabel: 'Buka Virtual Lab: Konsentrasi & Luas Permukaan',
            },
          },
        ],
      },
      {
        id: 'kb2-tab-7',
        orderIndex: 7,
        title: 'Diskusi',
        subtitle: '7. Forum Diskusi Kelompok & Kelas',
        type: 'DISCUSSION',
        contentBlocks: [
          {
            id: 'kb2-disc-prompt',
            type: 'callout',
            content:
              'Bahan Diskusi Kelas KB 2:\n' +
              '1. Mengapa karung tepung di gudang tidak terbakar, padahal bahannya sama dengan debu tepung yang meledak?\n' +
              '2. Jika dua partikel bertumbukan dengan energi cukup tetapi orientasinya salah, apakah terjadi reaksi? Jelaskan.\n' +
              '3. Mengapa hanya mengubah satu variabel dalam setiap percobaan itu penting? Beri contoh dari data kelompokmu.',
            metadata: { variant: 'tip', caption: 'Pertanyaan Pemandu Diskusi' },
          },
        ],
      },
      {
        id: 'kb2-tab-8',
        orderIndex: 8,
        title: 'Refleksi',
        subtitle: '8. Refleksi Pembelajaran (PBL Fase 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb2-ref-1',
            type: 'paragraph_essay',
            content:
              '1. Apa satu hal baru yang kamu pahami tentang apa yang terjadi di tingkat partikel, dan bagian simulasi mana yang paling membantumu memahami tumbukan efektif?',
          },
          {
            id: 'kb2-ref-2',
            type: 'paragraph_essay',
            content:
              '2. Di mana kamu bisa menerapkan pengetahuan ini untuk mencegah bahaya di rumah atau sekolah, dan seberapa yakin kamu menjelaskan teori tumbukan kepada teman (skala 1–5)?',
          },
        ],
      },
      {
        id: 'kb2-tab-9',
        orderIndex: 9,
        title: 'Tes Akhir',
        subtitle: '9. Tes Akhir (Asesmen Formatif KB 2)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'kb2-eval-rule',
            type: 'callout',
            content:
              'Kriteria Ketuntasan Asesmen Formatif KB 2:\n' +
              '• Skor 80–100: Sangat Baik — Lanjut ke KB 3.\n' +
              '• Skor 60–79: Baik — Lanjut ke KB 3.\n' +
              '• Skor < 60: Perlu Pengulangan — Silakan ulangi materi KB 2.',
            metadata: { variant: 'info', caption: 'Panduan Tindak Lanjut Skor Formatif' },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KB 3: SUHU DAN KATALIS SEBAGAI PENGENDALI LAJU REAKSI (9 TAB)
  // ==========================================================================
  {
    id: 'kb-3',
    orderNumber: 3,
    slug: 'kb-3',
    title: 'KB 3: Suhu dan Katalis sebagai Pengendali Laju Reaksi',
    subtitle: 'Pengaruh Suhu, Aturan Kenaikan Suhu, Katalis, Enzim, & Diagram Energi',
    description:
      'Menjelaskan pengaruh suhu terhadap energi kinetik partikel, menghitung perubahan laju/waktu akibat suhu, memahami mekanisme kerja katalis dan enzim, serta menafsirkan diagram energi.',
    duration: '135 Menit',
    videoUrl: 'https://www.youtube.com/watch?v=42vqeVHW3LM',
    pblProblem:
      'Dapur Bu Rina: Bagaimana mengawetkan bahan masakan lebih lama, mempercepat pengempukan daging dengan panci presto, memahami kerja enzim amilase pada nasi, serta cara kerja catalytic converter pada knalpot kendaraan?',
    simulationType: 'ACTIVATION_ENERGY',
    hasSimulation: true,
    objectives: [
      'Menjelaskan pengaruh suhu terhadap laju reaksi berdasarkan energi kinetik partikel dan energi aktivasi.',
      'Menghitung perubahan laju atau waktu reaksi akibat perubahan suhu.',
      'Menjelaskan pengertian, jenis, dan cara kerja katalis, termasuk enzim.',
      'Menafsirkan diagram energi reaksi tanpa dan dengan katalis.',
      'Menganalisis data percobaan untuk menyimpulkan pengaruh suhu dan katalis.',
    ],
    reflectionPrompts: [
      'Bagian mana dari KB 3 yang paling berkaitan dengan kehidupan di rumahmu?',
      'Apa kesalahan konsep yang sempat kamu miliki tentang suhu atau katalis, dan bagaimana kamu memperbaikinya?',
      'Bagaimana kerja kelompok membantu atau menghambat pemahamanmu?',
      'Tulis satu pertanyaan baru yang ingin kamu selidiki lebih lanjut.',
    ],
    contentBlocks: KB3_MATERIAL_BLOCKS,
    tabs: [
      {
        id: 'kb3-tab-1',
        orderIndex: 1,
        title: 'Tujuan',
        subtitle: '1. Tujuan Pembelajaran KB 3',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-tuj-call',
            type: 'callout',
            content:
              'Setelah mempelajari Kegiatan Belajar 3 (Suhu dan Katalis sebagai Pengendali Laju Reaksi), peserta didik mampu:',
            metadata: { variant: 'info', caption: 'Target Capaian Belajar' },
          },
          {
            id: 'kb3-tuj-list',
            type: 'text',
            content:
              '1. Menjelaskan pengaruh suhu terhadap laju reaksi berdasarkan energi kinetik partikel dan energi aktivasi.\n' +
              '2. Menghitung perubahan laju atau waktu reaksi akibat perubahan suhu.\n' +
              '3. Menjelaskan pengertian, jenis, dan cara kerja katalis, termasuk enzim.\n' +
              '4. Menafsirkan diagram energi reaksi tanpa dan dengan katalis.\n' +
              '5. Menganalisis data percobaan untuk menyimpulkan pengaruh suhu dan katalis.',
          },
        ],
      },
      {
        id: 'kb3-tab-2',
        orderIndex: 2,
        title: 'Tes Awal',
        subtitle: '2. Tes Awal (Asesmen Diagnostik KB 3)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-diag-info',
            type: 'callout',
            content:
              'Petunjuk: Kerjakan 5 soal diagnostik berikut untuk memetakan konsep dasar suhu, energi kinetik, diagram energi, enzim, dan perkalian eksponensial.\n' +
              '• Skor ≥ 80: Lanjut ke Apersepsi & Materi.\n' +
              '• Skor < 80: Pelajari penguatan prasyarat terlebih dahulu.',
            metadata: { variant: 'warning', caption: 'Aturan Diagnostik & Penguatan Prasyarat' },
          },
          {
            id: 'kb3-diag-quiz',
            type: 'diagnostic_test',
            content: 'Asesmen Diagnostik KB 3: Prasyarat Suhu & Katalis',
          },
        ],
      },
      {
        id: 'kb3-tab-3',
        orderIndex: 3,
        title: 'Apersepsi',
        subtitle: '3. Apersepsi & Pertanyaan Pemantik',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-aper-text',
            type: 'text',
            content:
              'Bayangkan kamu menaruh seplastik daging di meja dapur dan seplastik lagi di freezer. Dua hari kemudian, daging di meja mulai berbau, sedangkan yang di freezer masih segar. Di sisi lain, ibumu menggunakan panci presto (pressure cooker) untuk membuat daging empuk dalam 30 menit, padahal biasanya perlu 2 jam.',
          },
          {
            id: 'kb3-aper-q1',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik: Apa yang berubah pada daging di freezer vs panci presto, mengapa nasi yang dikunyah lama terasa manis, dan bagaimana cara mempercepat reaksi tanpa mengubah jumlah zat bereaksi?',
          },
        ],
      },
      {
        id: 'kb3-tab-4',
        orderIndex: 4,
        title: 'Masalah',
        subtitle: '4. Masalah Kontekstual (PBL Fase 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-prob-box',
            type: 'callout',
            content:
              'Permasalahan Kontekstual: Dapur Bu Rina\n' +
              'Bu Rina menjual olahan pangan. Ia ingin (1) mengawetkan bahan masakan lebih lama, (2) mempercepat proses pengempukan daging, dan (3) memahami mengapa nasi yang dikunyah terasa manis. Selain itu, mobil ayah Dina memiliki catalytic converter yang mengubah gas berbahaya knalpot menjadi gas aman.',
            metadata: { variant: 'info', caption: 'Orientasi Masalah Kontekstual' },
          },
          {
            id: 'kb3-prob-rumusan',
            type: 'text',
            content:
              '**Rumusan Masalah untuk Kelompokmu:**\n' +
              '1. Bagaimana suhu memengaruhi laju reaksi dan seberapa besar pengaruhnya?\n' +
              '2. Apa itu katalis dan bagaimana ia mempercepat reaksi tanpa habis?\n' +
              '3. Mengapa enzim hanya bekerja baik pada suhu tertentu?',
          },
          {
            id: 'kb3-prob-hipotesis',
            type: 'paragraph_essay',
            content: 'Tuliskan hipotesis kelompokmu terkait peran suhu, katalis, dan suhu optimum enzim:',
          },
        ],
      },
      {
        id: 'kb3-tab-5',
        orderIndex: 5,
        title: 'Materi',
        subtitle: '5. Materi Inti: Suhu, Katalis, & Diagram Energi',
        type: 'MATERIAL',
        contentBlocks: KB3_MATERIAL_BLOCKS,
      },
      {
        id: 'kb3-tab-6',
        orderIndex: 6,
        title: 'Penyelidikan',
        subtitle: '6. Aktivitas Penyelidikan (PBL Fase 1–4) + Joyful',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-inv-text',
            type: 'text',
            content:
              '**Aktivitas 1 (Fase 1 PBL, 15 menit): Tonton dan Amati**\n' +
              'Amati perbandingan daging di freezer vs suhu ruang, panci presto, dan penguraian H₂O₂ dengan/tanpa MnO₂ ("pasta gigi gajah").\n\n' +
              '**Aktivitas 2 (Fase 3 PBL, 30 menit): Eksperimen Virtual Pengaruh Suhu**\n' +
              'Reaksi 50 mL Na₂S₂O₃ 0,1 M + 5 mL HCl 1 M pada suhu 20 °C, 30 °C, 40 °C, dan 50 °C (Data acuan waktu keruh: 80 s, 40 s, 20 s, 10 s).\n\n' +
              '**Aktivitas 3 (Fase 3 PBL, 25 menit): Simulasi Diagram Energi dan Katalis**\n' +
              'Amati perubahan puncak kurva Ea saat katalis ditambahkan, sementara tingkat energi pereaksi, produk, dan ΔH tetap.\n\n' +
              '**Aktivitas 4 (Fase 4 PBL, 20 menit): Leaflet Saran untuk Bu Rina**\n' +
              'Buat leaflet digital berisi tiga rekomendasi kepada Bu Rina (pengawetan, pengempukan daging, pencernaan nasi).\n\n' +
              '**Aktivitas Joyful: Teka-teki Silang & Tebak Katalis**\n' +
              'Lengkapi istilah energi aktivasi, katalis, inhibitor, denaturasi, enzim serta jodohkan katalis dengan reaksinya.',
          },
          {
            id: 'kb3-inv-essay',
            type: 'paragraph_essay',
            content:
              'Analisis Data Suhu & Diagram Energi: Prediksi waktu keruh reaksi Na₂S₂O₃ + HCl pada suhu 60 °C dan jelaskan mengapa katalis menurunkan Ea tanpa mengubah ΔH!',
          },
          {
            id: 'kb3-inv-cta',
            type: 'experiment_cta',
            content:
              'Eksplorasi kurva distribusi energi kinetik dan profil diagram energi aktivasi dengan tombol Katalis di Laboratorium Virtual!',
            metadata: {
              experimentType: 'ACTIVATION_ENERGY',
              buttonLabel: 'Buka Virtual Lab: Energi Aktivasi & Katalis',
            },
          },
        ],
      },
      {
        id: 'kb3-tab-7',
        orderIndex: 7,
        title: 'Diskusi',
        subtitle: '7. Forum Diskusi Kelompok & Kelas',
        type: 'DISCUSSION',
        contentBlocks: [
          {
            id: 'kb3-disc-prompt',
            type: 'callout',
            content:
              'Bahan Diskusi Kelas KB 3:\n' +
              '1. Panci presto dan lemari es sama-sama mengatur reaksi lewat suhu. Bandingkan cara kerja keduanya.\n' +
              '2. Mengapa katalis tidak mengubah jumlah produk akhir, tetapi mengubah waktu pencapaiannya?\n' +
              '3. Jelaskan mengapa enzim amilase di air liur bekerja baik di mulut tetapi rusak jika dipanaskan hingga 80 °C.',
            metadata: { variant: 'tip', caption: 'Pertanyaan Pemandu Diskusi' },
          },
        ],
      },
      {
        id: 'kb3-tab-8',
        orderIndex: 8,
        title: 'Refleksi',
        subtitle: '8. Refleksi Pembelajaran (PBL Fase 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb3-ref-1',
            type: 'paragraph_essay',
            content:
              '1. Bagian mana dari KB 3 yang paling berkaitan dengan kehidupan di rumahmu, dan kesalahan konsep apa yang berhasil kamu perbaiki tentang suhu atau katalis?',
          },
          {
            id: 'kb3-ref-2',
            type: 'paragraph_essay',
            content:
              '2. Bagaimana kerja kelompok membantu pemahamanmu, dan tulis satu pertanyaan baru yang ingin kamu selidiki lebih lanjut:',
          },
        ],
      },
      {
        id: 'kb3-tab-9',
        orderIndex: 9,
        title: 'Tes Akhir',
        subtitle: '9. Tes Akhir (Asesmen Formatif KB 3)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'kb3-eval-rule',
            type: 'callout',
            content:
              'Kriteria Ketuntasan Asesmen Formatif KB 3:\n' +
              '• Skor 80–100: Sangat Baik — Lanjut ke KB 4.\n' +
              '• Skor 60–79: Baik — Lanjut ke KB 4.\n' +
              '• Skor < 60: Perlu Pengulangan — Silakan ulangi materi KB 3.',
            metadata: { variant: 'info', caption: 'Panduan Tindak Lanjut Skor Formatif' },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KB 4: PERSAMAAN LAJU DAN ORDE REAKSI (9 TAB)
  // ==========================================================================
  {
    id: 'kb-4',
    orderNumber: 4,
    slug: 'kb-4',
    title: 'KB 4: Persamaan Laju dan Orde Reaksi',
    subtitle: 'Persamaan Laju, Orde Reaksi, Tetapan Laju (k), & Penentuan Orde dari Data Percobaan',
    description:
      'Menuliskan bentuk umum persamaan laju, menentukan orde reaksi dari data percobaan laju awal, menentukan nilai serta satuan tetapan laju k, dan memprediksi laju reaksi.',
    duration: '135 Menit',
    videoUrl: 'https://www.youtube.com/watch?v=oC7W6qsBwZQ',
    pblProblem:
      'Memprediksi Pembentukan Gas Coklat (Smog): Tim peneliti kualitas udara mengukur laju awal reaksi 2NO + O₂ → 2NO₂ pada berbagai konsentrasi NO dan O₂ untuk menyusun rumus prediksi laju pembentukan NO₂.',
    simulationType: 'RATE_LAW',
    hasSimulation: true,
    objectives: [
      'Menuliskan bentuk umum persamaan laju reaksi dan menjelaskan arti setiap lambangnya.',
      'Menjelaskan pengertian orde reaksi dan menyatakan bahwa orde ditentukan dari eksperimen.',
      'Menentukan orde reaksi terhadap masing-masing pereaksi dari data percobaan laju awal.',
      'Menentukan nilai dan satuan tetapan laju (k).',
      'Menghitung laju reaksi pada konsentrasi tertentu menggunakan persamaan laju.',
    ],
    reflectionPrompts: [
      'Bagian mana dari analisis data yang terasa paling sulit dan bagaimana kamu mengatasinya?',
      'Apa perbedaan cara berpikirmu sebelum dan sesudah memahami orde reaksi?',
      'Bagaimana kemampuan membaca data ini berguna di luar pelajaran kimia?',
      'Beri skor 1–5 untuk pemahamanmu pada setiap tujuan pembelajaran KB 4.',
    ],
    contentBlocks: KB4_MATERIAL_BLOCKS,
    tabs: [
      {
        id: 'kb4-tab-1',
        orderIndex: 1,
        title: 'Tujuan',
        subtitle: '1. Tujuan Pembelajaran KB 4',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-tuj-call',
            type: 'callout',
            content:
              'Setelah mempelajari Kegiatan Belajar 4 (Persamaan Laju dan Orde Reaksi), peserta didik mampu:',
            metadata: { variant: 'info', caption: 'Target Capaian Belajar' },
          },
          {
            id: 'kb4-tuj-list',
            type: 'text',
            content:
              '1. Menuliskan bentuk umum persamaan laju reaksi dan menjelaskan arti setiap lambangnya.\n' +
              '2. Menjelaskan pengertian orde reaksi dan menyatakan bahwa orde ditentukan dari eksperimen.\n' +
              '3. Menentukan orde reaksi terhadap masing-masing pereaksi dari data percobaan laju awal.\n' +
              '4. Menentukan nilai dan satuan tetapan laju (k).\n' +
              '5. Menghitung laju reaksi pada konsentrasi tertentu menggunakan persamaan laju.',
          },
        ],
      },
      {
        id: 'kb4-tab-2',
        orderIndex: 2,
        title: 'Tes Awal',
        subtitle: '2. Tes Awal (Asesmen Diagnostik KB 4)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-diag-info',
            type: 'callout',
            content:
              'Petunjuk: Jawab 5 soal diagnostik berikut untuk memetakan kemampuan perpangkatan, perbandingan laju dengan waktu, dan satuan invers.\n' +
              '• Skor ≥ 80: Lanjut ke Apersepsi & Materi.\n' +
              '• Skor < 80: Pelajari kembali penguatan prasyarat matematika eksponen.',
            metadata: { variant: 'warning', caption: 'Aturan Diagnostik & Penguatan Prasyarat' },
          },
          {
            id: 'kb4-diag-quiz',
            type: 'diagnostic_test',
            content: 'Asesmen Diagnostik KB 4: Prasyarat Orde & Persamaan Laju',
          },
        ],
      },
      {
        id: 'kb4-tab-3',
        orderIndex: 3,
        title: 'Apersepsi',
        subtitle: '3. Apersepsi & Pertanyaan Pemantik',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-aper-text',
            type: 'text',
            content:
              'Di kota besar, asap kendaraan mengandung gas nitrogen monoksida (NO). Di udara, NO bereaksi dengan oksigen menjadi gas coklat NO₂ yang menyesakkan dan menjadi bahan pembentuk kabut asap (smog). Pada sore hari di jalan yang padat, asap lebih pekat sehingga warna kecoklatan lebih cepat terbentuk.',
          },
          {
            id: 'kb4-aper-q1',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik: Jika kepadatan kendaraan (konsentrasi NO) dua kali lipat, apakah laju pembentukan NO₂ juga pasti dua kali lipat? Mengapa ilmuwan perlu rumus matematis untuk memprediksi laju?',
          },
        ],
      },
      {
        id: 'kb4-tab-4',
        orderIndex: 4,
        title: 'Masalah',
        subtitle: '4. Masalah Kontekstual (PBL Fase 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-prob-box',
            type: 'callout',
            content:
              'Permasalahan Kontekstual: Memprediksi Pembentukan Gas Coklat\n' +
              'Sebuah tim peneliti kualitas udara melakukan percobaan di laboratorium untuk reaksi 2NO + O₂ → 2NO₂. Mereka mengukur laju awal reaksi pada berbagai konsentrasi NO dan O₂, dan hasilnya dicatat dalam tabel. Tugas kelompokmu sebagai tim analis data adalah menyusun rumus yang dapat memprediksi laju pembentukan NO₂ pada kondisi udara berbeda-beda.',
            metadata: { variant: 'info', caption: 'Orientasi Masalah Kontekstual' },
          },
          {
            id: 'kb4-prob-rumusan',
            type: 'text',
            content:
              '**Rumusan Masalah untuk Kelompokmu:**\n' +
              '1. Bagaimana pengaruh perubahan konsentrasi NO dan O₂ masing-masing terhadap laju reaksi?\n' +
              '2. Bagaimana menyatakan hubungan tersebut dalam rumus (persamaan laju)?\n' +
              '3. Berapa laju reaksi jika konsentrasi kedua gas berubah?',
          },
          {
            id: 'kb4-prob-hipotesis',
            type: 'paragraph_essay',
            content: 'Tuliskan dugaan awalmu tentang pengaruh kenaikan konsentrasi NO dan O₂ terhadap laju reaksi:',
          },
        ],
      },
      {
        id: 'kb4-tab-5',
        orderIndex: 5,
        title: 'Materi',
        subtitle: '5. Materi Inti: Persamaan Laju & Orde Reaksi',
        type: 'MATERIAL',
        contentBlocks: KB4_MATERIAL_BLOCKS,
      },
      {
        id: 'kb4-tab-6',
        orderIndex: 6,
        title: 'Penyelidikan',
        subtitle: '6. Aktivitas Penyelidikan (PBL Fase 1–4) + Joyful',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-inv-text',
            type: 'text',
            content:
              '**Aktivitas 1 (Fase 1 PBL, 15 menit): Orientasi Masalah**\n' +
              'Amati pembentukan kabut asap kota dan catat dugaan perubahan laju jika [NO] dilipatduakan.\n\n' +
              '**Aktivitas 2 (Fase 3 PBL, 30 menit): Analisis Data sebagai Tim Analis**\n' +
              'Analisis tabel laju awal reaksi 2NO + O₂ → 2NO₂, tentukan orde NO dan O₂, hitung konstanta k beserta satuannya, dan hitung prediksi laju pada [NO] = 0,040 M dan [O₂] = 0,010 M.\n\n' +
              '**Aktivitas 3 (Fase 3 PBL, 25 menit): Kalkulator Orde Reaksi Interaktif**\n' +
              'Uji rasio perubahan konsentrasi dan laju pada Virtual Lab Hukum Laju.\n\n' +
              '**Aktivitas 4 (Fase 4 PBL, 20 menit): Laporan Tim Analis**\n' +
              'Susun laporan satu halaman dengan format "Klaim, Bukti, Alasan".\n\n' +
              '**Aktivitas Joyful: "Detektif Data"**\n' +
              'Pecahkan lima kasus misteri laju awal untuk mengumpulkan poin detektif.',
          },
          {
            id: 'kb4-inv-essay',
            type: 'paragraph_essay',
            content:
              'Prediksi Tim Analis: Dengan persamaan v = 2,5 [NO]² [O₂], hitung laju reaksi pada [NO] = 0,040 M dan [O₂] = 0,010 M, lalu bandingkan dengan dugaan awalmu!',
            metadata: { hint: '2,5 × (0,040)² × 0,010 = ...' },
          },
          {
            id: 'kb4-inv-cta',
            type: 'experiment_cta',
            content:
              'Gunakan Laboratorium Virtual Hukum Laju & Orde Reaksi untuk menguji data percobaan dan grafik orde 0, 1, dan 2!',
            metadata: {
              experimentType: 'RATE_LAW',
              buttonLabel: 'Buka Virtual Lab: Hukum & Orde Reaksi',
            },
          },
        ],
      },
      {
        id: 'kb4-tab-7',
        orderIndex: 7,
        title: 'Diskusi',
        subtitle: '7. Forum Diskusi Kelompok & Kelas',
        type: 'DISCUSSION',
        contentBlocks: [
          {
            id: 'kb4-disc-prompt',
            type: 'callout',
            content:
              'Bahan Diskusi Kelas KB 4:\n' +
              '1. Mengapa orde reaksi tidak boleh langsung diambil dari koefisien persamaan reaksi? Berikan contoh dari data kelompokmu.\n' +
              '2. Apa arti kimia dari orde nol terhadap suatu pereaksi?\n' +
              '3. Jika suhu naik, mana yang berubah: konsentrasi, orde reaksi, atau k? Jelaskan.\n' +
              '4. Apa manfaat persamaan laju bagi ilmuwan lingkungan atau industri?',
            metadata: { variant: 'tip', caption: 'Pertanyaan Pemandu Diskusi' },
          },
        ],
      },
      {
        id: 'kb4-tab-8',
        orderIndex: 8,
        title: 'Refleksi',
        subtitle: '8. Refleksi Pembelajaran (PBL Fase 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb4-ref-1',
            type: 'paragraph_essay',
            content:
              '1. Bagian mana dari analisis data yang terasa paling sulit dan bagaimana kamu mengatasinya, serta apa perbedaan cara berpikirmu setelah memahami orde reaksi?',
          },
          {
            id: 'kb4-ref-2',
            type: 'paragraph_essay',
            content:
              '2. Bagaimana kemampuan membaca data ini berguna di luar pelajaran kimia, dan berapa skor pemahamanmu (1–5) pada tujuan pembelajaran KB 4?',
          },
        ],
      },
      {
        id: 'kb4-tab-9',
        orderIndex: 9,
        title: 'Tes Akhir',
        subtitle: '9. Tes Akhir (Asesmen Formatif KB 4)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'kb4-eval-rule',
            type: 'callout',
            content:
              'Kriteria Ketuntasan Asesmen Formatif KB 4:\n' +
              '• Skor 80–100: Sangat Baik — Lanjut ke KB 5.\n' +
              '• Skor 60–79: Baik — Lanjut ke KB 5.\n' +
              '• Skor < 60: Perlu Pengulangan — Silakan ulangi materi KB 4.',
            metadata: { variant: 'info', caption: 'Panduan Tindak Lanjut Skor Formatif' },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // KB 5: PENERAPAN LAJU REAKSI DAN PEMECAHAN MASALAH TERPADU (9 TAB)
  // ==========================================================================
  {
    id: 'kb-5',
    orderNumber: 5,
    slug: 'kb-5',
    title: 'KB 5: Penerapan Laju Reaksi dan Pemecahan Masalah Terpadu',
    subtitle: 'Integrasi Semua Faktor, Tahap Penentu Laju, Penerapan Industri & Proyek Solusi',
    description:
      'Merangkum seluruh faktor laju reaksi pada tingkat submikroskopik, memahami tahap penentu laju pada mekanisme reaksi, dan merancang solusi terpadu pada kasus industri pupuk maupun pengawetan pangan.',
    duration: '90 Menit',
    videoUrl: 'https://www.youtube.com/watch?v=jEkgf-EGC9U',
    pblProblem:
      'Proyek Solusi Laju Reaksi: Pilih Kasus A (Optimasi produksi amonia N₂ + 3H₂ → 2NH₃ di Pabrik Pupuk PT Tani Makmur agar cepat, aman, dan hemat) atau Kasus B (Memperlambat pembusukan tahu Pak Amir di udara panas tanpa merusak rasa dan tetap aman dikonsumsi).',
    simulationType: 'INDUSTRIAL_KINETICS',
    hasSimulation: true,
    objectives: [
      'Merangkum pengaruh semua faktor terhadap laju reaksi dan membedakan faktor yang memengaruhi frekuensi tumbukan, energi tumbukan, dan nilai k.',
      'Menjelaskan konsep tahap penentu laju pada mekanisme reaksi sederhana.',
      'Menganalisis penerapan laju reaksi dalam industri, pangan, kesehatan, dan lingkungan.',
      'Menafsirkan grafik dan data gabungan untuk membandingkan laju reaksi pada kondisi berbeda.',
      'Merancang solusi kreatif dan bertanggung jawab untuk masalah nyata dengan mengatur kondisi reaksi.',
    ],
    reflectionPrompts: [
      'Konsep mana dari KB 1–5 yang paling mengubah caramu memandang peristiwa sehari-hari?',
      'Strategi belajar apa yang paling efektif bagimu selama pembelajaran ini?',
      'Apa kontribusimu pada kelompok dan apa yang bisa kamu tingkatkan?',
      'Tuliskan satu rencana nyata untuk menerapkan pengetahuan laju reaksi di rumah atau lingkungan sekitarmu.',
    ],
    contentBlocks: KB5_MATERIAL_BLOCKS,
    tabs: [
      {
        id: 'kb5-tab-1',
        orderIndex: 1,
        title: 'Tujuan',
        subtitle: '1. Tujuan Pembelajaran KB 5',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-tuj-call',
            type: 'callout',
            content:
              'Setelah mempelajari Kegiatan Belajar 5 (Penerapan Laju Reaksi dan Pemecahan Masalah Terpadu), peserta didik mampu:',
            metadata: { variant: 'info', caption: 'Target Capaian Belajar' },
          },
          {
            id: 'kb5-tuj-list',
            type: 'text',
            content:
              '1. Merangkum pengaruh semua faktor terhadap laju reaksi dan membedakan faktor yang memengaruhi frekuensi tumbukan, energi tumbukan, dan nilai k.\n' +
              '2. Menjelaskan konsep tahap penentu laju pada mekanisme reaksi sederhana.\n' +
              '3. Menganalisis penerapan laju reaksi dalam industri, pangan, kesehatan, dan lingkungan.\n' +
              '4. Menafsirkan grafik dan data gabungan untuk membandingkan laju reaksi pada kondisi berbeda.\n' +
              '5. Merancang solusi kreatif dan bertanggung jawab untuk masalah nyata dengan mengatur kondisi reaksi.',
          },
        ],
      },
      {
        id: 'kb5-tab-2',
        orderIndex: 2,
        title: 'Tes Awal',
        subtitle: '2. Tes Awal (Asesmen Diagnostik KB 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-diag-info',
            type: 'callout',
            content:
              'Petunjuk: Jawab 5 soal diagnostik berikut untuk memetakan kesiapan integrasi seluruh faktor laju reaksi dan konsep tahap penentu laju.\n' +
              '• Skor ≥ 80: Lanjut ke Apersepsi & Materi.\n' +
              '• Skor < 80: Pelajari kembali ringkasan faktor laju pada KB 2–4.',
            metadata: { variant: 'warning', caption: 'Aturan Diagnostik & Penguatan Prasyarat' },
          },
          {
            id: 'kb5-diag-quiz',
            type: 'diagnostic_test',
            content: 'Asesmen Diagnostik KB 5: Prasyarat Penerapan Terpadu',
          },
        ],
      },
      {
        id: 'kb5-tab-3',
        orderIndex: 3,
        title: 'Apersepsi',
        subtitle: '3. Apersepsi & Pertanyaan Pemantik',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-aper-text',
            type: 'text',
            content:
              'Di sekitarmu ada banyak keputusan yang memanfaatkan laju reaksi tanpa kita sadari: ibu menyimpan ikan di freezer, tukang las menjaga tabung gas, apoteker menulis "simpan di tempat sejuk", dan pemilik bengkel memasang knalpot dengan konverter katalitik. Semua keputusan itu diambil dengan mengatur kondisi reaksi: ada yang dipercepat, ada yang diperlambat.',
          },
          {
            id: 'kb5-aper-q1',
            type: 'paragraph_essay',
            content:
              'Pertanyaan Pemantik: Kapan kita ingin mempercepat reaksi dan kapan kita ingin memperlambatnya? Jika ada tiga cara mempercepat reaksi, bagaimana memilih cara terbaik dari segi biaya, keamanan, dan lingkungan?',
          },
        ],
      },
      {
        id: 'kb5-tab-4',
        orderIndex: 4,
        title: 'Masalah',
        subtitle: '4. Masalah Kontekstual (PBL Fase 1)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-prob-box',
            type: 'callout',
            content:
              'Permasalahan Kontekstual: Proyek Solusi Laju Reaksi (Pilih Kasus A atau Kasus B)\n' +
              '• Kasus A (Pabrik Pupuk): PT Tani Makmur memproduksi amonia (NH₃) dari reaksi N₂ + 3H₂ → 2NH₃. Pada suhu kamar tanpa katalis reaksi sangat lambat. Sarankan kondisi proses agar produksi cepat, aman, dan hemat.\n' +
              '• Kasus B (Usaha Tahu Pak Amir): Tahu buatan Pak Amir cepat basi (sehari saja) di udara panas. Rancang cara memperlambat pembusukan agar tahu tahan lama, tanpa merusak rasa dan tetap aman dikonsumsi.',
            metadata: { variant: 'info', caption: 'Orientasi Masalah Kontekstual' },
          },
          {
            id: 'kb5-prob-rumusan',
            type: 'text',
            content:
              '**Rumusan Masalah untuk Kelompokmu:**\n' +
              '1. Faktor apa yang perlu diatur pada kasus pilihanmu, dan mengapa?\n' +
              '2. Apa dampak setiap pilihan (biaya, keselamatan, lingkungan)?\n' +
              '3. Rancangan solusi apa yang paling masuk akal berdasarkan konsep laju reaksi?',
          },
          {
            id: 'kb5-prob-hipotesis',
            type: 'paragraph_essay',
            content: 'Tuliskan pilihan kasus (A atau B) dan rancangan solusi awal kelompokmu:',
          },
        ],
      },
      {
        id: 'kb5-tab-5',
        orderIndex: 5,
        title: 'Materi',
        subtitle: '5. Materi Inti: Integrasi Faktor & Penerapan Industri',
        type: 'MATERIAL',
        contentBlocks: KB5_MATERIAL_BLOCKS,
      },
      {
        id: 'kb5-tab-6',
        orderIndex: 6,
        title: 'Penyelidikan',
        subtitle: '6. Aktivitas Penyelidikan (PBL Fase 1–4) + Joyful',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-inv-text',
            type: 'text',
            content:
              '**Aktivitas 1 (Fase 1 PBL, 15 menit): Orientasi dan Pemilihan Kasus**\n' +
              'Tentukan tujuan solusi pada Kasus A (industri amonia) atau Kasus B (pengawetan tahu).\n\n' +
              '**Aktivitas 2 (Fase 2 PBL, 15 menit): Peta Faktor**\n' +
              'Petakan cara mengatur konsentrasi, luas permukaan, suhu, dan katalis/inhibitor beserta dampak pada laju serta risiko/biayanya.\n\n' +
              '**Aktivitas 3 (Fase 3 PBL, 30 menit): Analisis Data Grafik & Simulasi Pabrik**\n' +
              'Bandingkan laju rata-rata 20–40 s reaksi dengan katalis vs tanpa katalis, serta uji kombinasi suhu, katalis, dan konsentrasi pada simulator industri.\n\n' +
              '**Aktivitas 4 (Fase 4 PBL, 30 menit): Produk Proyek Solusi**\n' +
              'Buat poster digital atau video 2 menit berjudul "Solusi Laju Reaksi untuk Kasus A/B" mencakup masalah, faktor terpilih, alasan teori tumbukan, analisis data, dan dampak lingkungan.\n\n' +
              '**Aktivitas Joyful: Escape Room Kimia**\n' +
              'Pecahkan lima teka-teki bertahap (tumbukan, suhu, katalis, orde, penerapan) untuk membuka ruang laboratorium virtual.',
          },
          {
            id: 'kb5-inv-essay',
            type: 'paragraph_essay',
            content:
              'Rancangan Solusi Terpadu (Kerangka IDEAL): Uraikan solusi akhir kelompokmu untuk Kasus A atau B beserta pertimbangan biaya, keamanan, dan prinsip kimia hijau!',
          },
          {
            id: 'kb5-inv-cta',
            type: 'experiment_cta',
            content:
              'Uji optimasi reaktor sintesis amonia (suhu, tekanan, dan katalis) pada Simulator Kinetika Industri!',
            metadata: {
              experimentType: 'INDUSTRIAL_KINETICS',
              buttonLabel: 'Buka Virtual Lab: Simulator Reaktor Industri',
            },
          },
        ],
      },
      {
        id: 'kb5-tab-7',
        orderIndex: 7,
        title: 'Diskusi',
        subtitle: '7. Forum Diskusi Kelompok & Kelas',
        type: 'DISCUSSION',
        contentBlocks: [
          {
            id: 'kb5-disc-prompt',
            type: 'callout',
            content:
              'Bahan Diskusi Kelas KB 5:\n' +
              '1. Apakah solusi terbaik selalu yang membuat reaksi paling cepat? Berikan contoh bahwa kadang reaksi justru harus diperlambat.\n' +
              '2. Mengapa industri memilih katalis, bukan hanya menaikkan suhu setinggi-tingginya?\n' +
              '3. Bagaimana prinsip kimia hijau (hemat energi, mengurangi limbah) berhubungan dengan pemilihan faktor laju?',
            metadata: { variant: 'tip', caption: 'Pertanyaan Pemandu Diskusi' },
          },
        ],
      },
      {
        id: 'kb5-tab-8',
        orderIndex: 8,
        title: 'Refleksi',
        subtitle: '8. Refleksi Akhir Pembelajaran (PBL Fase 5)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'kb5-ref-1',
            type: 'paragraph_essay',
            content:
              '1. Konsep mana dari KB 1–5 yang paling mengubah caramu memandang peristiwa sehari-hari, dan strategi belajar apa yang paling efektif bagimu?',
          },
          {
            id: 'kb5-ref-2',
            type: 'paragraph_essay',
            content:
              '2. Apa kontribusimu pada kelompok, apa yang bisa ditingkatkan, dan tuliskan satu rencana nyata menerapkan pengetahuan laju reaksi di lingkungan sekitarmu:',
          },
        ],
      },
      {
        id: 'kb5-tab-9',
        orderIndex: 9,
        title: 'Tes Akhir',
        subtitle: '9. Tes Akhir (Asesmen Formatif KB 5)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'kb5-eval-rule',
            type: 'callout',
            content:
              'Kriteria Ketuntasan Asesmen Formatif KB 5:\n' +
              '• Skor 80–100: Sangat Baik — Lanjut ke Asesmen Sumatif Akhir (45 Soal).\n' +
              '• Skor 60–79: Baik — Lanjut ke Asesmen Sumatif Akhir (45 Soal).\n' +
              '• Skor < 60: Perlu Pengulangan — Silakan ulangi materi KB 5.',
            metadata: { variant: 'info', caption: 'Panduan Tindak Lanjut Skor Formatif' },
          },
        ],
      },
    ],
  },

  // ==========================================================================
  // MODUL 6: ASESMEN SUMATIF AKHIR LAJU REAKSI (45 SOAL KOMPREHENSIF)
  // ==========================================================================
  {
    id: 'kb-6',
    orderNumber: 6,
    slug: 'asesmen-sumatif-laju-reaksi',
    title: 'Asesmen Sumatif: Evaluasi Komprehensif Laju Reaksi (45 Soal)',
    subtitle: 'Uji Penguasaan Terpadu KB 1–5 (9 Soal per KB · Ketuntasan Minimal 75)',
    description:
      'Asesmen sumatif akhir yang mencakup 45 butir soal pilihan ganda terstandar (9 soal KB 1, 9 soal KB 2, 9 soal KB 3, 9 soal KB 4, dan 9 soal KB 5) untuk mengukur pemahaman menyeluruh materi Laju Reaksi.',
    duration: '90 Menit',
    pblProblem:
      'Evaluasi Sumatif Komprehensif: Mengukur ketercapaian seluruh indikator pembelajaran Laju Reaksi dari KB 1 sampai KB 5.',
    simulationType: 'INDUSTRIAL_KINETICS',
    hasSimulation: false,
    objectives: [
      'Mengukur ketercapaian seluruh kompetensi Laju Reaksi dari KB 1 hingga KB 5 secara terpadu.',
      'Mencapai skor ketuntasan minimal 75 dari total 45 soal pilihan ganda.',
    ],
    reflectionPrompts: [
      'Materi bagian mana dari keseluruhan bab Laju Reaksi yang paling kamu kuasai?',
    ],
    contentBlocks: [
      {
        id: 'sumatif-info',
        type: 'callout',
        content:
          'Petunjuk Pengerjaan Asesmen Sumatif:\n' +
          '• Jumlah soal: 45 butir (Soal 1–9: KB 1 | Soal 10–18: KB 2 | Soal 19–27: KB 3 | Soal 28–36: KB 4 | Soal 37–45: KB 5).\n' +
          '• Rumus skor akhir: (Jumlah Benar ÷ 45) × 100.\n' +
          '• Ketuntasan minimal yang disarankan: 75.',
        metadata: { variant: 'info', caption: 'Informasi & Kisi-Kisi Asesmen Sumatif' },
      },
    ],
    tabs: [
      {
        id: 'sumatif-tab-1',
        orderIndex: 1,
        title: 'Tes Sumatif (45 Soal)',
        subtitle: 'Asesmen Sumatif Laju Reaksi (45 Soal Pilihan Ganda)',
        type: 'EVALUATION',
        contentBlocks: [
          {
            id: 'sumatif-guide',
            type: 'callout',
            content:
              'Petunjuk Pengerjaan: Pilih satu jawaban yang paling tepat (A–E). Estimasi waktu 90 menit. Soal terdiri atas 9 soal per KB (1–9 = KB 1; 10–18 = KB 2; 19–27 = KB 3; 28–36 = KB 4; 37–45 = KB 5). Ketuntasan minimal: 75.',
            metadata: { variant: 'warning', caption: 'Aturan Penilaian Sumatif' },
          },
        ],
      },
      {
        id: 'sumatif-tab-2',
        orderIndex: 2,
        title: 'Kisi-Kisi Soal',
        subtitle: 'Distribusi Indikator & Level Kognitif (45 Soal)',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: 'sumatif-kisi',
            type: 'text',
            content:
              '**Distribusi Kisi-Kisi Soal Sumatif (45 Soal):**\n\n' +
              '• **KB 1 (No. 1–9):** Pengelompokan kecepatan reaksi (C2), laju rata-rata & sesaat (C2–C3), hubungan koefisien reaksi (C3), pengukuran & penafsiran grafik (C2–C4).\n' +
              '• **KB 2 (No. 10–18):** Teori tumbukan & syarat efektif (C2), energi aktivasi (C4), pengaruh konsentrasi & luas permukaan (C2–C3), analisis variabel percobaan (C4).\n' +
              '• **KB 3 (No. 19–27):** Pengaruh suhu & katalis terhadap Ea (C2–C4), perhitungan laju/waktu akibat suhu (C3), jenis katalis, enzim & inhibitor (C2), analisis data katalis (C4).\n' +
              '• **KB 4 (No. 28–36):** Persamaan laju, orde & satuan k (C2), penentuan orde & nilai k dari data (C3–C4), perhitungan laju dari persamaan laju (C3).\n' +
              '• **KB 5 (No. 37–45):** Mekanisme reaksi & tahap penentu laju (C3–C4), penerapan industri & kehidupan (C4), analisis data gabungan faktor (C4), evaluasi strategi kondisi reaksi (C5).',
          },
        ],
      },
    ],
  },
];

// ============================================================================
// BANK SOAL LENGKAP: 25 DIAGNOSTIK + 25 FORMATIF + 45 SUMATIF = 95 SOAL
// ============================================================================
export const PBL_QUESTIONS: Question[] = [
  // ================= KB 1: ASESMEN DIAGNOSTIK (5 SOAL) =================
  {
    id: 'kb1-pre-1',
    lessonId: 'kb-1',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Peristiwa berikut yang merupakan reaksi kimia adalah ....',
    options: [
      'A. Es batu mencair',
      'B. Gula larut dalam teh',
      'C. Besi berkarat',
      'D. Air menguap saat dipanaskan',
      'E. Kapur barus menyublim',
    ],
    correctAnswer: 'C',
    explanation:
      'Perkaratan menghasilkan zat baru (besi oksida), sedangkan pilihan lain hanya perubahan wujud atau pelarutan (perubahan fisika).',
  },
  {
    id: 'kb1-pre-2',
    lessonId: 'kb-1',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText:
      'Sebanyak 4 gram NaOH (Mr = 40) dilarutkan dalam air hingga volume 500 mL. Molaritas larutan tersebut adalah ....',
    options: ['A. 0,02 M', 'B. 0,10 M', 'C. 0,20 M', 'D. 0,50 M', 'E. 2,00 M'],
    correctAnswer: 'C',
    explanation: 'mol = 4 ÷ 40 = 0,1 mol; M = 0,1 mol ÷ 0,5 L = 0,2 M.',
  },
  {
    id: 'kb1-pre-3',
    lessonId: 'kb-1',
    testType: 'PRE_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText: 'Pada reaksi 2H₂ + O₂ → 2H₂O, perbandingan mol H₂ : O₂ : H₂O adalah ....',
    options: ['A. 1 : 1 : 1', 'B. 2 : 1 : 2', 'C. 1 : 2 : 2', 'D. 2 : 2 : 1', 'E. 1 : 1 : 2'],
    correctAnswer: 'B',
    explanation: 'Perbandingan mol sama dengan perbandingan koefisien reaksi.',
  },
  {
    id: 'kb1-pre-4',
    lessonId: 'kb-1',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText: 'Satuan yang tepat untuk menyatakan konsentrasi larutan dalam molaritas adalah ....',
    options: ['A. gram/mol', 'B. mol/gram', 'C. mol/liter', 'D. gram/liter', 'E. liter/mol'],
    correctAnswer: 'C',
    explanation: 'Molaritas adalah jumlah mol zat terlarut dalam 1 liter larutan (mol/L atau M).',
  },
  {
    id: 'kb1-pre-5',
    lessonId: 'kb-1',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText: 'Peristiwa yang berlangsung paling cepat di antara berikut adalah ....',
    options: [
      'A. Perkaratan paku',
      'B. Pembusukan buah',
      'C. Pembakaran bensin dalam mesin',
      'D. Pelapukan batuan',
      'E. Fermentasi tape',
    ],
    correctAnswer: 'C',
    explanation:
      'Pembakaran bensin selesai dalam sepersekian detik, sedangkan pilihan lain berlangsung berjam-jam hingga bertahun-tahun.',
  },

  // ================= KB 1: ASESMEN FORMATIF (5 SOAL) =================
  {
    id: 'kb1-post-1',
    lessonId: 'kb-1',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Laju reaksi menyatakan ....',
    options: [
      'A. banyaknya zat yang bereaksi dalam satu reaksi',
      'B. perubahan konsentrasi pereaksi atau produk per satuan waktu',
      'C. waktu yang diperlukan agar semua zat habis',
      'D. suhu yang diperlukan agar reaksi berlangsung',
      'E. jumlah tumbukan antara molekul pelarut',
    ],
    correctAnswer: 'B',
    explanation:
      'Laju reaksi adalah perubahan konsentrasi (berkurangnya pereaksi atau bertambahnya produk) per satuan waktu.',
  },
  {
    id: 'kb1-post-2',
    lessonId: 'kb-1',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: 'Satuan laju reaksi yang benar adalah ....',
    options: [
      'A. mol L⁻¹',
      'B. s mol⁻¹',
      'C. mol L⁻¹ s⁻¹',
      'D. L mol⁻¹ s⁻¹',
      'E. g s⁻¹ L⁻¹',
    ],
    correctAnswer: 'C',
    explanation: 'Laju = konsentrasi (mol L⁻¹) dibagi waktu (s), sehingga satuannya mol L⁻¹ s⁻¹ atau M s⁻¹.',
  },
  {
    id: 'kb1-post-3',
    lessonId: 'kb-1',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Konsentrasi zat A berkurang dari 0,50 M menjadi 0,30 M dalam waktu 20 detik. Laju reaksi rata-rata terhadap A adalah ....',
    options: [
      'A. 0,005 M s⁻¹',
      'B. 0,010 M s⁻¹',
      'C. 0,020 M s⁻¹',
      'D. 0,040 M s⁻¹',
      'E. 0,100 M s⁻¹',
    ],
    correctAnswer: 'B',
    explanation: 'v = (0,50 − 0,30) ÷ 20 = 0,20 ÷ 20 = 0,010 M s⁻¹.',
  },
  {
    id: 'kb1-post-4',
    lessonId: 'kb-1',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Pada reaksi 2NO + O₂ → 2NO₂, laju pembentukan NO₂ adalah 0,06 M s⁻¹. Laju berkurangnya O₂ adalah ....',
    options: [
      'A. 0,015 M s⁻¹',
      'B. 0,030 M s⁻¹',
      'C. 0,060 M s⁻¹',
      'D. 0,090 M s⁻¹',
      'E. 0,120 M s⁻¹',
    ],
    correctAnswer: 'B',
    explanation: 'Perbandingan koefisien O₂ : NO₂ = 1 : 2, sehingga laju O₂ = 1/2 × 0,06 = 0,030 M s⁻¹.',
  },
  {
    id: 'kb1-post-5',
    lessonId: 'kb-1',
    testType: 'POST_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Pada grafik konsentrasi pereaksi terhadap waktu, kurva makin lama makin landai. Hal ini menunjukkan bahwa ....',
    options: [
      'A. laju reaksi makin besar karena pereaksi makin banyak',
      'B. laju reaksi tetap sepanjang reaksi',
      'C. laju reaksi makin kecil karena konsentrasi pereaksi makin berkurang',
      'D. reaksi berhenti sejak awal',
      'E. produk tidak terbentuk',
    ],
    correctAnswer: 'C',
    explanation:
      'Kemiringan kurva mewakili laju; kurva yang landai berarti laju kecil akibat pereaksi yang makin sedikit sehingga tumbukan efektif makin jarang.',
  },

  // ================= KB 2: ASESMEN DIAGNOSTIK (5 SOAL) =================
  {
    id: 'kb2-pre-1',
    lessonId: 'kb-2',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText:
      'Di antara tiga wujud zat, partikel yang paling bebas bergerak dan paling jarang bersentuhan terdapat pada ....',
    options: ['A. padatan', 'B. cairan', 'C. gas', 'D. kristal', 'E. lelehan'],
    correctAnswer: 'C',
    explanation:
      'Pada gas, jarak antarpartikel sangat jauh dan gaya tarik antarpartikel lemah sehingga partikel bergerak bebas.',
  },
  {
    id: 'kb2-pre-2',
    lessonId: 'kb-2',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText:
      'Dua larutan HCl, yaitu 2 M dan 0,5 M, dengan volume sama. Pernyataan yang benar adalah ....',
    options: [
      'A. HCl 0,5 M mengandung partikel lebih banyak',
      'B. kedua larutan mengandung jumlah partikel sama',
      'C. HCl 2 M mengandung partikel zat terlarut lebih banyak',
      'D. HCl 2 M mengandung lebih banyak pelarut',
      'E. HCl 0,5 M lebih pekat',
    ],
    correctAnswer: 'C',
    explanation:
      'Molaritas lebih besar berarti mol zat terlarut per liter lebih banyak, sehingga larutan lebih pekat.',
  },
  {
    id: 'kb2-pre-3',
    lessonId: 'kb-2',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Sebuah kubus bersisi 2 cm dipotong menjadi 8 kubus kecil bersisi 1 cm. Jumlah luas permukaan seluruh kubus kecil adalah ....',
    options: ['A. 24 cm²', 'B. 32 cm²', 'C. 36 cm²', 'D. 48 cm²', 'E. 96 cm²'],
    correctAnswer: 'D',
    explanation:
      'Luas kubus kecil = 6 × 1² = 6 cm²; 8 kubus = 48 cm² (lebih besar daripada kubus utuh 6 × 2² = 24 cm²).',
  },
  {
    id: 'kb2-pre-4',
    lessonId: 'kb-2',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Sebanyak 50 mL HCl 2 M diencerkan hingga volume 200 mL. Konsentrasi HCl setelah pengenceran adalah ....',
    options: ['A. 0,25 M', 'B. 0,50 M', 'C. 1,00 M', 'D. 4,00 M', 'E. 8,00 M'],
    correctAnswer: 'B',
    explanation: 'M₁V₁ = M₂V₂ → 2 × 50 = M₂ × 200 → M₂ = 0,5 M.',
  },
  {
    id: 'kb2-pre-5',
    lessonId: 'kb-2',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText: 'Benda yang bergerak memiliki energi yang disebut ....',
    options: [
      'A. energi potensial',
      'B. energi kinetik',
      'C. energi kimia',
      'D. energi kalor',
      'E. energi listrik',
    ],
    correctAnswer: 'B',
    explanation:
      'Energi yang dimiliki benda karena geraknya adalah energi kinetik; partikel zat yang bergerak juga memiliki energi kinetik.',
  },

  // ================= KB 2: ASESMEN FORMATIF (5 SOAL) =================
  {
    id: 'kb2-post-1',
    lessonId: 'kb-2',
    testType: 'POST_TEST',
    category: 'SUBMICROSCOPIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText:
      'Menurut teori tumbukan, suatu reaksi dapat berlangsung jika partikel pereaksi ....',
    options: [
      'A. bertumbukan dengan energi apa pun',
      'B. bertumbukan dengan energi sama atau lebih besar daripada energi aktivasi dan orientasi yang tepat',
      'C. berada pada wadah tertutup',
      'D. berjarak jauh satu sama lain',
      'E. bergerak lambat',
    ],
    correctAnswer: 'B',
    explanation: 'Tumbukan efektif memerlukan energi minimal sebesar Ea dan orientasi yang tepat.',
  },
  {
    id: 'kb2-post-2',
    lessonId: 'kb-2',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: 'Energi aktivasi adalah ....',
    options: [
      'A. energi total yang dilepaskan reaksi',
      'B. selisih energi produk dan pereaksi',
      'C. energi minimum agar tumbukan menghasilkan reaksi',
      'D. energi yang hilang sebagai kalor',
      'E. energi yang dimiliki katalis',
    ],
    correctAnswer: 'C',
    explanation:
      'Ea adalah energi minimum yang harus dicapai pereaksi agar dapat membentuk kompleks teraktivasi dan bereaksi.',
  },
  {
    id: 'kb2-post-3',
    lessonId: 'kb-2',
    testType: 'POST_TEST',
    category: 'SUBMICROSCOPIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText: 'Konsentrasi pereaksi yang dinaikkan mempercepat reaksi karena ....',
    options: [
      'A. energi aktivasi menjadi lebih kecil',
      'B. partikel bergerak lebih cepat',
      'C. jumlah partikel per satuan volume bertambah sehingga frekuensi tumbukan meningkat',
      'D. orientasi partikel berubah',
      'E. produk lebih cepat terbentuk dengan sendirinya',
    ],
    correctAnswer: 'C',
    explanation:
      'Konsentrasi naik berarti partikel lebih rapat, tumbukan lebih sering, tumbukan efektif lebih banyak. Ea dan kecepatan partikel tidak berubah oleh konsentrasi.',
  },
  {
    id: 'kb2-post-4',
    lessonId: 'kb-2',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Seng 5 gram direaksikan dengan HCl 1 M. Reaksi paling cepat terjadi jika seng berbentuk ....',
    options: [
      'A. keping besar',
      'B. lempeng',
      'C. granul (butiran kasar)',
      'D. serbuk',
      'E. batangan',
    ],
    correctAnswer: 'D',
    explanation:
      'Serbuk memiliki luas permukaan bidang sentuh terbesar sehingga tumbukan efektif paling sering.',
  },
  {
    id: 'kb2-post-5',
    lessonId: 'kb-2',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Seorang siswa menyiapkan empat percobaan Zn dengan HCl: (1) serbuk Zn, HCl 1 M; (2) keping Zn, HCl 1 M; (3) serbuk Zn, HCl 0,5 M; (4) keping Zn, HCl 0,5 M. Pasangan percobaan yang dipakai untuk membuktikan pengaruh luas permukaan adalah ....',
    options: ['A. 1 dan 3', 'B. 1 dan 4', 'C. 2 dan 3', 'D. 2 dan 4', 'E. 1 dan 2'],
    correctAnswer: 'E',
    explanation:
      'Pengaruh luas permukaan dibuktikan dengan mengubah bentuk Zn (serbuk vs keping) sambil menjaga konsentrasi HCl tetap sama, yaitu percobaan 1 dan 2.',
  },

  // ================= KB 3: ASESMEN DIAGNOSTIK (5 SOAL) =================
  {
    id: 'kb3-pre-1',
    lessonId: 'kb-3',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Suhu suatu zat merupakan ukuran dari ....',
    options: [
      'A. jumlah partikel zat',
      'B. massa total zat',
      'C. energi kinetik rata-rata partikel zat',
      'D. volume zat',
      'E. gaya tarik antarpartikel',
    ],
    correctAnswer: 'C',
    explanation:
      'Suhu menunjukkan rata-rata energi kinetik partikel; makin tinggi suhu, makin cepat gerak partikel.',
  },
  {
    id: 'kb3-pre-2',
    lessonId: 'kb-3',
    testType: 'PRE_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText:
      'Pada diagram energi reaksi, selisih antara puncak kurva dan tingkat energi pereaksi menyatakan ....',
    options: [
      'A. entalpi reaksi',
      'B. energi aktivasi',
      'C. energi produk',
      'D. energi ikatan rata-rata',
      'E. kalor pembakaran',
    ],
    correctAnswer: 'B',
    explanation: 'Tinggi "bukit" dari pereaksi ke puncak adalah energi aktivasi.',
  },
  {
    id: 'kb3-pre-3',
    lessonId: 'kb-3',
    testType: 'PRE_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Makanan yang disimpan di lemari es lebih awet daripada yang diletakkan di meja makan. Dugaan yang paling tepat adalah ....',
    options: [
      'A. udara dingin menambah jumlah bakteri',
      'B. suhu rendah memperlambat reaksi pembusukan',
      'C. makanan menjadi lebih kering',
      'D. lemari es mensterilkan makanan',
      'E. suhu rendah menghasilkan zat pengawet',
    ],
    correctAnswer: 'B',
    explanation:
      'Pada suhu rendah, reaksi (termasuk reaksi pembusukan oleh mikroorganisme) berlangsung lebih lambat.',
  },
  {
    id: 'kb3-pre-4',
    lessonId: 'kb-3',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText: 'Dalam tubuh, enzim amilase pada air liur berperan sebagai ....',
    options: [
      'A. pereaksi utama',
      'B. zat pelarut',
      'C. katalis biologis',
      'D. produk samping',
      'E. indikator',
    ],
    correctAnswer: 'C',
    explanation: 'Enzim adalah protein yang berfungsi sebagai katalis dalam reaksi di dalam makhluk hidup.',
  },
  {
    id: 'kb3-pre-5',
    lessonId: 'kb-3',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Jika suatu nilai dikalikan 2 sebanyak tiga kali berturut-turut, nilainya menjadi ... kali semula.',
    options: ['A. 2', 'B. 4', 'C. 6', 'D. 8', 'E. 16'],
    correctAnswer: 'D',
    explanation: '2 × 2 × 2 = 2³ = 8. Keterampilan ini diperlukan pada perhitungan pengaruh suhu.',
  },

  // ================= KB 3: ASESMEN FORMATIF (5 SOAL) =================
  {
    id: 'kb3-post-1',
    lessonId: 'kb-3',
    testType: 'POST_TEST',
    category: 'SUBMICROSCOPIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Kenaikan suhu mempercepat reaksi terutama karena ....',
    options: [
      'A. energi aktivasi reaksi menjadi lebih kecil',
      'B. jumlah partikel yang berenergi sama atau lebih besar daripada Ea bertambah',
      'C. jumlah partikel pereaksi bertambah',
      'D. volume pereaksi bertambah',
      'E. orientasi partikel selalu tepat',
    ],
    correctAnswer: 'B',
    explanation:
      'Suhu tinggi meningkatkan energi kinetik sehingga makin banyak partikel yang mampu melampaui Ea. Ea sendiri tidak berubah oleh suhu.',
  },
  {
    id: 'kb3-post-2',
    lessonId: 'kb-3',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText:
      'Laju suatu reaksi pada 20 °C adalah 0,01 M s⁻¹. Setiap kenaikan 10 °C laju menjadi 2 kali lipat. Laju reaksi pada 50 °C adalah ....',
    options: [
      'A. 0,02 M s⁻¹',
      'B. 0,04 M s⁻¹',
      'C. 0,06 M s⁻¹',
      'D. 0,08 M s⁻¹',
      'E. 0,16 M s⁻¹',
    ],
    correctAnswer: 'D',
    explanation: 'Kenaikan 30 °C = 3 kali kenaikan 10 °C; v = 0,01 × 2³ = 0,08 M s⁻¹.',
  },
  {
    id: 'kb3-post-3',
    lessonId: 'kb-3',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Suatu reaksi selesai dalam 80 menit pada 30 °C. Setiap kenaikan 10 °C laju menjadi 2 kali. Pada suhu 60 °C reaksi selesai dalam waktu ....',
    options: ['A. 40 menit', 'B. 20 menit', 'C. 13,3 menit', 'D. 10 menit', 'E. 5 menit'],
    correctAnswer: 'D',
    explanation: 'Kenaikan 30 °C berarti laju 2³ = 8 kali; waktu = 80 ÷ 8 = 10 menit.',
  },
  {
    id: 'kb3-post-4',
    lessonId: 'kb-3',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText: 'Pernyataan yang benar tentang katalis adalah ....',
    options: [
      'A. katalis menaikkan energi aktivasi reaksi',
      'B. katalis habis bereaksi pada akhir reaksi',
      'C. katalis menambah jumlah produk yang terbentuk',
      'D. katalis menurunkan energi aktivasi melalui jalur reaksi alternatif',
      'E. katalis mengubah ΔH reaksi menjadi lebih negatif',
    ],
    correctAnswer: 'D',
    explanation:
      'Katalis menurunkan Ea dengan jalur alternatif, tidak habis, tidak mengubah jumlah produk maupun ΔH.',
  },
  {
    id: 'kb3-post-5',
    lessonId: 'kb-3',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Data reaksi natrium tiosulfat dengan asam menunjukkan waktu keruh 60 s pada 25 °C, 30 s pada 35 °C, dan 15 s pada 45 °C. Kesimpulan yang tepat adalah ....',
    options: [
      'A. laju reaksi tidak dipengaruhi suhu',
      'B. setiap kenaikan 10 °C laju reaksi menjadi 2 kali lipat',
      'C. setiap kenaikan 10 °C laju reaksi menjadi setengahnya',
      'D. waktu reaksi bertambah jika suhu naik',
      'E. suhu tidak mengubah energi kinetik partikel',
    ],
    correctAnswer: 'B',
    explanation:
      'Waktu menjadi setengah setiap kenaikan 10 °C, berarti laju (∝ 1/t) menjadi 2 kali lipat.',
  },

  // ================= KB 4: ASESMEN DIAGNOSTIK (5 SOAL) =================
  {
    id: 'kb4-pre-1',
    lessonId: 'kb-4',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText:
      'Pada percobaan Mg dengan HCl, konsentrasi HCl dinaikkan 2 kali dan waktu reaksi menjadi setengahnya. Laju reaksi menjadi ....',
    options: [
      'A. setengah kali semula',
      'B. tetap',
      'C. 2 kali semula',
      'D. 4 kali semula',
      'E. 8 kali semula',
    ],
    correctAnswer: 'C',
    explanation: 'Laju berbanding terbalik dengan waktu; waktu menjadi ½ berarti laju menjadi 2 kali.',
  },
  {
    id: 'kb4-pre-2',
    lessonId: 'kb-4',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: 'Nilai dari 3² × 2¹ adalah ....',
    options: ['A. 8', 'B. 12', 'C. 15', 'D. 18', 'E. 36'],
    correctAnswer: 'D',
    explanation: '3² = 9; 9 × 2 = 18.',
  },
  {
    id: 'kb4-pre-3',
    lessonId: 'kb-4',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText: 'Jika 2ˣ = 8, maka nilai x adalah ....',
    options: ['A. 1', 'B. 2', 'C. 3', 'D. 4', 'E. 6'],
    correctAnswer: 'C',
    explanation: '2³ = 8 sehingga x = 3.',
  },
  {
    id: 'kb4-pre-4',
    lessonId: 'kb-4',
    testType: 'PRE_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText: 'Satuan dari (mol/L)⁻¹ s⁻¹ sama dengan ....',
    options: [
      'A. mol L⁻¹ s⁻¹',
      'B. L mol⁻¹ s⁻¹',
      'C. mol² L⁻² s⁻¹',
      'D. s mol L⁻¹',
      'E. L⁻¹ mol s',
    ],
    correctAnswer: 'B',
    explanation: '(mol/L)⁻¹ = L/mol = L mol⁻¹, lalu dikalikan s⁻¹ sehingga satuannya L mol⁻¹ s⁻¹.',
  },
  {
    id: 'kb4-pre-5',
    lessonId: 'kb-4',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Pada suatu tabel, ketika x berubah dari 1 menjadi 2, nilai y berubah dari 5 menjadi 20. Jika x menjadi 2 kali, y menjadi ... kali semula.',
    options: ['A. 1', 'B. 2', 'C. 3', 'D. 4', 'E. 8'],
    correctAnswer: 'D',
    explanation: '20 ÷ 5 = 4 kali; hubungan ini mirip kuadrat (2² = 4).',
  },

  // ================= KB 4: ASESMEN FORMATIF (5 SOAL) =================
  {
    id: 'kb4-post-1',
    lessonId: 'kb-4',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Persamaan laju untuk reaksi A + B → C yang benar secara umum adalah ....',
    options: [
      'A. v = k [A][B]',
      'B. v = k [C]',
      'C. v = k [A]ᵐ [B]ⁿ dengan m dan n ditentukan dari percobaan',
      'D. v = [A] + [B]',
      'E. v = k / ([A][B])',
    ],
    correctAnswer: 'C',
    explanation:
      'Pangkat konsentrasi (orde) harus ditentukan melalui eksperimen, bukan diasumsikan sama dengan koefisien.',
  },
  {
    id: 'kb4-post-2',
    lessonId: 'kb-4',
    testType: 'POST_TEST',
    category: 'MISCONCEPTION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: 'Orde reaksi suatu pereaksi ditentukan berdasarkan ....',
    options: [
      'A. koefisien dalam persamaan reaksi',
      'B. massa molar pereaksi',
      'C. data hasil percobaan laju',
      'D. jumlah atom dalam pereaksi',
      'E. wujud zat',
    ],
    correctAnswer: 'C',
    explanation: 'Orde reaksi diperoleh dari perbandingan perubahan laju dan konsentrasi pada percobaan.',
  },
  {
    id: 'kb4-post-3',
    lessonId: 'kb-4',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Suatu reaksi berorde 2 terhadap A. Jika konsentrasi A dijadikan 3 kali semula, laju reaksi menjadi ....',
    options: ['A. 3 kali', 'B. 6 kali', 'C. 9 kali', 'D. 12 kali', 'E. 27 kali'],
    correctAnswer: 'C',
    explanation: 'Laju berubah sebesar 3² = 9 kali.',
  },
  {
    id: 'kb4-post-4',
    lessonId: 'kb-4',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Data laju awal reaksi X + Y → Z: (1) [X] = 0,1 M, [Y] = 0,1 M, v = 4 × 10⁻³ M s⁻¹; (2) [X] = 0,2 M, [Y] = 0,1 M, v = 16 × 10⁻³; (3) [X] = 0,1 M, [Y] = 0,2 M, v = 8 × 10⁻³. Persamaan laju reaksi tersebut adalah ....',
    options: [
      'A. v = k [X][Y]',
      'B. v = k [X]² [Y]',
      'C. v = k [X][Y]²',
      'D. v = k [X]² [Y]²',
      'E. v = k [X]²',
    ],
    correctAnswer: 'B',
    explanation:
      'Dari (1) dan (2), [X] 2× menyebabkan laju 4×, jadi orde X = 2. Dari (1) dan (3), [Y] 2× menyebabkan laju 2×, jadi orde Y = 1. Persamaan: v = k [X]² [Y].',
  },
  {
    id: 'kb4-post-5',
    lessonId: 'kb-4',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Diketahui v = k [P][Q]² dengan k = 5 M⁻² s⁻¹. Jika [P] = 0,2 M dan [Q] = 0,1 M, laju reaksi adalah ....',
    options: [
      'A. 0,001 M s⁻¹',
      'B. 0,01 M s⁻¹',
      'C. 0,1 M s⁻¹',
      'D. 0,5 M s⁻¹',
      'E. 1,0 M s⁻¹',
    ],
    correctAnswer: 'B',
    explanation: 'v = 5 × 0,2 × (0,1)² = 5 × 0,2 × 0,01 = 0,01 M s⁻¹.',
  },

  // ================= KB 5: ASESMEN DIAGNOSTIK (5 SOAL) =================
  {
    id: 'kb5-pre-1',
    lessonId: 'kb-5',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Faktor berikut yang tidak memengaruhi laju reaksi secara langsung adalah ....',
    options: [
      'A. konsentrasi pereaksi',
      'B. suhu',
      'C. katalis',
      'D. luas permukaan zat padat',
      'E. warna wadah reaksi',
    ],
    correctAnswer: 'E',
    explanation:
      'Konsentrasi, suhu, katalis, dan luas permukaan adalah faktor yang memengaruhi tumbukan efektif; warna wadah tidak berpengaruh langsung.',
  },
  {
    id: 'kb5-pre-2',
    lessonId: 'kb-5',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: 'Katalis mempercepat reaksi dengan cara ....',
    options: [
      'A. menaikkan suhu campuran',
      'B. menambah jumlah pereaksi',
      'C. menurunkan energi aktivasi',
      'D. menambah volume larutan',
      'E. memperbesar ΔH reaksi',
    ],
    correctAnswer: 'C',
    explanation: 'Katalis menyediakan jalur dengan energi aktivasi yang lebih rendah.',
  },
  {
    id: 'kb5-pre-3',
    lessonId: 'kb-5',
    testType: 'PRE_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Jika persamaan laju v = k [A]² dan [A] dijadikan 2 kali, laju reaksi menjadi ....',
    options: ['A. 2 kali', 'B. 3 kali', 'C. 4 kali', 'D. 6 kali', 'E. 8 kali'],
    correctAnswer: 'C',
    explanation: 'Laju berubah 2² = 4 kali.',
  },
  {
    id: 'kb5-pre-4',
    lessonId: 'kb-5',
    testType: 'PRE_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Sebuah pabrik roti memiliki tiga tahap per adonan: mengaduk (5 menit), memanggang (60 menit), dan mengemas (5 menit), dikerjakan berurutan untuk setiap batch. Waktu paling menentukan lamanya produksi satu batch ada pada tahap ....',
    options: [
      'A. mengaduk',
      'B. memanggang',
      'C. mengemas',
      'D. mengaduk dan mengemas',
      'E. semua tahap sama pentingnya',
    ],
    correctAnswer: 'B',
    explanation:
      'Tahap terlama menjadi penghambat utama. Analogi ini dipakai untuk memahami tahap penentu laju pada mekanisme reaksi.',
  },
  {
    id: 'kb5-pre-5',
    lessonId: 'kb-5',
    testType: 'PRE_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText: 'Obat sirup tidak boleh disimpan dekat kompor karena ....',
    options: [
      'A. suhu tinggi mempercepat penguraian zat aktif',
      'B. suhu tinggi menambah jumlah obat',
      'C. cahaya kompor menjadi katalis',
      'D. obat menjadi lebih encer',
      'E. suhu tinggi menurunkan konsentrasi',
    ],
    correctAnswer: 'A',
    explanation: 'Suhu tinggi mempercepat reaksi penguraian sehingga obat cepat rusak.',
  },

  // ================= KB 5: ASESMEN FORMATIF (5 SOAL) =================
  {
    id: 'kb5-post-1',
    lessonId: 'kb-5',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: 'Tahap penentu laju pada suatu mekanisme reaksi adalah tahap yang ....',
    options: [
      'A. paling cepat',
      'B. paling lambat',
      'C. pertama terjadi',
      'D. menghasilkan produk akhir',
      'E. melepaskan kalor terbanyak',
    ],
    correctAnswer: 'B',
    explanation: 'Tahap paling lambat membatasi kecepatan keseluruhan reaksi.',
  },
  {
    id: 'kb5-post-2',
    lessonId: 'kb-5',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText:
      'Reaksi 2NO₂ + F₂ → 2NO₂F berlangsung dalam dua tahap: (1) NO₂ + F₂ → NO₂F + F (lambat) dan (2) NO₂ + F → NO₂F (cepat). Persamaan laju reaksi tersebut adalah ....',
    options: [
      'A. v = k [NO₂]² [F₂]',
      'B. v = k [NO₂][F₂]',
      'C. v = k [NO₂]²',
      'D. v = k [F]',
      'E. v = k [NO₂F]',
    ],
    correctAnswer: 'B',
    explanation:
      'Persamaan laju mengikuti tahap lambat (tahap 1) yang melibatkan satu NO₂ dan satu F₂.',
  },
  {
    id: 'kb5-post-3',
    lessonId: 'kb-5',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      'Pada pembuatan amonia, penggunaan katalis besi, suhu 400–500 °C, dan tekanan tinggi bertujuan untuk ....',
    options: [
      'A. memperlambat reaksi agar aman',
      'B. mempercepat laju pembentukan amonia',
      'C. mengurangi jumlah gas nitrogen',
      'D. menurunkan massa produk',
      'E. mengubah N₂ menjadi H₂',
    ],
    correctAnswer: 'B',
    explanation:
      'Katalis menurunkan Ea, suhu meningkatkan energi tumbukan, dan tekanan tinggi menaikkan konsentrasi gas sehingga laju meningkat.',
  },
  {
    id: 'kb5-post-4',
    lessonId: 'kb-5',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      'Pak Amir ingin tahunya tahan lebih lama. Langkah yang paling sesuai dengan konsep laju reaksi adalah ....',
    options: [
      'A. menyimpan tahu pada suhu rendah dan menjaga kebersihan atau memakai pengawet yang diizinkan',
      'B. menyimpan tahu di bawah sinar matahari',
      'C. mencampur tahu dengan air hangat',
      'D. menambah katalis pada tahu',
      'E. memecah tahu menjadi potongan sangat kecil',
    ],
    correctAnswer: 'A',
    explanation:
      'Suhu rendah dan inhibitor memperlambat reaksi pembusukan; memanaskan, menambah katalis, atau memperbesar luas permukaan justru mempercepat pembusukan.',
  },
  {
    id: 'kb5-post-5',
    lessonId: 'kb-5',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      'Sebuah pabrik ingin mempercepat reaksi antara padatan dan larutan tanpa menambah biaya energi pemanasan. Pilihan yang paling tepat adalah ....',
    options: [
      'A. menaikkan suhu hingga mendidih',
      'B. menghaluskan padatan dan memakai katalis yang sesuai',
      'C. memperbesar ukuran padatan',
      'D. mengencerkan larutan',
      'E. mendinginkan campuran',
    ],
    correctAnswer: 'B',
    explanation:
      'Memperbesar luas permukaan dan menambah katalis mempercepat reaksi tanpa menambah suhu; pilihan lain menambah biaya atau memperlambat reaksi.',
  },

  // ================= MODUL 6: ASESMEN SUMATIF (45 SOAL) =================
  {
    id: 'sumatif-1',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 1,
    questionText: '[KB 1] Peristiwa berikut yang tergolong reaksi sangat lambat adalah ....',
    options: [
      'A. ledakan petasan',
      'B. pembakaran gas LPG di kompor',
      'C. pembentukan batu bara dari sisa tumbuhan',
      'D. tablet effervescent larut dalam air',
      'E. nyala korek api',
    ],
    correctAnswer: 'C',
    explanation:
      'Pembentukan batu bara berlangsung jutaan tahun, sedangkan pilihan lain berlangsung dalam hitungan detik hingga menit.',
  },
  {
    id: 'sumatif-2',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 2,
    questionText: '[KB 1] Pada reaksi A → B, pernyataan yang benar mengenai laju reaksi adalah ....',
    options: [
      'A. laju dapat dinyatakan sebagai berkurangnya [A] atau bertambahnya [B] per satuan waktu',
      'B. laju hanya dapat dinyatakan melalui [B]',
      'C. laju dinyatakan dalam satuan mol saja',
      'D. laju makin besar ketika [A] makin berkurang',
      'E. laju tidak bergantung pada waktu',
    ],
    correctAnswer: 'A',
    explanation: 'v = −Δ[A]/Δt = +Δ[B]/Δt, dengan satuan mol L⁻¹ s⁻¹.',
  },
  {
    id: 'sumatif-3',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 3,
    questionText:
      '[KB 1] Pada reaksi tertentu, konsentrasi produk B bertambah dari 0 menjadi 0,36 M dalam 3 menit. Laju pembentukan B dalam satuan M s⁻¹ adalah ....',
    options: ['A. 0,001', 'B. 0,002', 'C. 0,012', 'D. 0,120', 'E. 0,360'],
    correctAnswer: 'B',
    explanation: '3 menit = 180 s; v = 0,36 ÷ 180 = 0,002 M s⁻¹.',
  },
  {
    id: 'sumatif-4',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 4,
    questionText:
      '[KB 1] Pada reaksi 4NH₃ + 5O₂ → 4NO + 6H₂O, NH₃ berkurang dengan laju 0,08 M s⁻¹. Laju pembentukan H₂O adalah ....',
    options: [
      'A. 0,04 M s⁻¹',
      'B. 0,08 M s⁻¹',
      'C. 0,10 M s⁻¹',
      'D. 0,12 M s⁻¹',
      'E. 0,16 M s⁻¹',
    ],
    correctAnswer: 'D',
    explanation: 'Perbandingan koefisien H₂O : NH₃ = 6 : 4, jadi laju H₂O = 6/4 × 0,08 = 0,12 M s⁻¹.',
  },
  {
    id: 'sumatif-5',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 5,
    questionText:
      '[KB 1] Pada reaksi 2SO₂ + O₂ → 2SO₃, laju reaksi (v) adalah 0,02 M s⁻¹. Laju berkurangnya SO₂ adalah ....',
    options: [
      'A. 0,01 M s⁻¹',
      'B. 0,02 M s⁻¹',
      'C. 0,04 M s⁻¹',
      'D. 0,06 M s⁻¹',
      'E. 0,08 M s⁻¹',
    ],
    correctAnswer: 'C',
    explanation: 'v = (1/2) × laju SO₂, sehingga laju SO₂ = 2 × 0,02 = 0,04 M s⁻¹.',
  },
  {
    id: 'sumatif-6',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 6,
    questionText:
      '[KB 1] Data konsentrasi pereaksi A: pada t = 0 s [A] = 0,80 M; t = 10 s [A] = 0,60 M; t = 20 s [A] = 0,45 M. Laju rata-rata pada selang 10–20 s adalah ....',
    options: [
      'A. 0,010 M s⁻¹',
      'B. 0,015 M s⁻¹',
      'C. 0,020 M s⁻¹',
      'D. 0,025 M s⁻¹',
      'E. 0,045 M s⁻¹',
    ],
    correctAnswer: 'B',
    explanation: 'v = (0,60 − 0,45) ÷ 10 = 0,015 M s⁻¹.',
  },
  {
    id: 'sumatif-7',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 7,
    questionText:
      '[KB 1] Untuk memantau laju reaksi Mg + 2HCl → MgCl₂ + H₂, besaran yang paling mudah diukur adalah ....',
    options: [
      'A. massa HCl yang menguap',
      'B. volume gas H₂ yang terbentuk tiap selang waktu',
      'C. titik didih larutan',
      'D. warna logam Mg',
      'E. massa jenis udara di sekitar',
    ],
    correctAnswer: 'B',
    explanation: 'Reaksi menghasilkan gas H₂ sehingga volume gas per satuan waktu dapat diukur langsung.',
  },
  {
    id: 'sumatif-8',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 8,
    questionText:
      '[KB 1] Grafik konsentrasi produk terhadap waktu tampak curam pada awal lalu mendatar pada akhir. Hal ini menunjukkan bahwa ....',
    options: [
      'A. laju reaksi makin besar sepanjang waktu',
      'B. laju reaksi konstan',
      'C. reaksi baru mulai pada akhir pengamatan',
      'D. tidak ada produk yang terbentuk',
      'E. laju reaksi makin kecil dan reaksi mendekati selesai',
    ],
    correctAnswer: 'E',
    explanation: 'Kemiringan kurva (laju) menurun dan menjadi mendekati nol saat pereaksi hampir habis.',
  },
  {
    id: 'sumatif-9',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 9,
    questionText: '[KB 1] Laju sesaat pada waktu tertentu ditentukan dari ....',
    options: [
      'A. gradien garis singgung kurva konsentrasi–waktu pada titik tersebut',
      'B. selisih konsentrasi awal dan akhir',
      'C. luas daerah di bawah kurva',
      'D. rata-rata seluruh data konsentrasi',
      'E. konsentrasi awal pereaksi',
    ],
    correctAnswer: 'A',
    explanation: 'Laju sesaat sama dengan kemiringan garis singgung kurva pada titik waktu yang diamati.',
  },
  {
    id: 'sumatif-10',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SUBMICROSCOPIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 10,
    questionText: '[KB 2] Tumbukan efektif adalah tumbukan yang ....',
    options: [
      'A. terjadi antara molekul pelarut',
      'B. terjadi setiap kali dua partikel bertemu',
      'C. dilakukan dengan energi rendah',
      'D. memiliki energi sama atau lebih besar dari energi aktivasi dan orientasi tepat sehingga menghasilkan reaksi',
      'E. terjadi antara partikel produk',
    ],
    correctAnswer: 'D',
    explanation: 'Hanya tumbukan yang memenuhi syarat energi dan orientasi yang menghasilkan reaksi.',
  },
  {
    id: 'sumatif-11',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 11,
    questionText:
      '[KB 2] Reaksi X memiliki energi aktivasi 120 kJ/mol dan reaksi Y memiliki energi aktivasi 60 kJ/mol. Pada suhu dan konsentrasi yang sama, pernyataan yang benar adalah ....',
    options: [
      'A. X lebih cepat karena energi aktivasinya lebih besar',
      'B. kedua reaksi pasti sama cepat',
      'C. Y lebih cepat karena lebih banyak partikel yang memiliki energi ≥ Ea',
      'D. X lebih cepat karena tumbukannya lebih banyak',
      'E. laju keduanya tidak dapat dibandingkan',
    ],
    correctAnswer: 'C',
    explanation:
      'Ea lebih kecil berarti lebih banyak tumbukan yang mencapai energi minimum sehingga laju lebih besar.',
  },
  {
    id: 'sumatif-12',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 12,
    questionText: '[KB 2] Uap bensin lebih mudah terbakar daripada bensin cair terutama karena ....',
    options: [
      'A. bensin cair tidak mengandung karbon',
      'B. uap bensin memiliki energi aktivasi lebih besar',
      'C. uap bensin bersuhu lebih rendah',
      'D. uap bensin lebih berat daripada udara',
      'E. partikel uap bercampur merata dengan oksigen sehingga bidang kontak dan frekuensi tumbukan jauh lebih besar',
    ],
    correctAnswer: 'E',
    explanation:
      'Dalam bentuk uap, partikel bensin tersebar dan bersentuhan langsung dengan O₂ sehingga tumbukan efektif lebih sering.',
  },
  {
    id: 'sumatif-13',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'DIAGNOSTIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 13,
    questionText:
      '[KB 2] Pita Mg yang sama direaksikan dengan HCl pada konsentrasi 0,1 M; 0,5 M; 1,0 M; 2,0 M; dan 3,0 M (volume dan suhu sama). Reaksi paling lambat terjadi pada HCl ....',
    options: ['A. 0,1 M', 'B. 0,5 M', 'C. 1,0 M', 'D. 2,0 M', 'E. 3,0 M'],
    correctAnswer: 'A',
    explanation:
      'Konsentrasi terkecil memiliki partikel paling jarang sehingga frekuensi tumbukan paling rendah.',
  },
  {
    id: 'sumatif-14',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 14,
    questionText:
      '[KB 2] Pada percobaan pengaruh luas permukaan CaCO₃ terhadap laju reaksi dengan HCl, yang berfungsi sebagai variabel kontrol adalah ....',
    options: [
      'A. bentuk CaCO₃ (butiran atau serbuk)',
      'B. waktu reaksi',
      'C. volume gas CO₂',
      'D. konsentrasi dan volume HCl',
      'E. laju reaksi',
    ],
    correctAnswer: 'D',
    explanation:
      'Bentuk CaCO₃ adalah variabel bebas; waktu, volume gas, dan laju adalah variabel terikat; konsentrasi dan volume HCl harus dijaga tetap sebagai variabel kontrol.',
  },
  {
    id: 'sumatif-15',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 15,
    questionText:
      '[KB 2] Sebuah kubus bersisi 3 cm dipotong menjadi kubus-kubus kecil bersisi 1 cm. Jumlah luas permukaan seluruh kubus kecil menjadi ... kali luas kubus semula.',
    options: ['A. 2', 'B. 3', 'C. 6', 'D. 9', 'E. 27'],
    correctAnswer: 'B',
    explanation:
      'Luas semula = 6 × 3² = 54 cm². Ada 27 kubus kecil, masing-masing 6 cm², total 162 cm². Perbandingan 162 ÷ 54 = 3.',
  },
  {
    id: 'sumatif-16',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 16,
    questionText:
      '[KB 2] Seng direaksikan dengan HCl dan dicatat waktu hingga seng habis: (1) serbuk Zn, HCl 1,0 M, 20 s; (2) keping Zn, HCl 1,0 M, 80 s; (3) serbuk Zn, HCl 0,5 M, 40 s; (4) keping Zn, HCl 0,5 M, 160 s. Laju reaksi percobaan 1 dibandingkan percobaan 4 adalah ... kali.',
    options: ['A. 2', 'B. 4', 'C. 8', 'D. 16', 'E. 32'],
    correctAnswer: 'C',
    explanation: 'Laju berbanding terbalik dengan waktu; 160 ÷ 20 = 8 kali.',
  },
  {
    id: 'sumatif-17',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 17,
    questionText:
      '[KB 2] Berdasarkan data percobaan Zn + HCl pada soal nomor 16, kesimpulan yang tepat adalah ....',
    options: [
      'A. bentuk Zn tidak memengaruhi laju reaksi',
      'B. konsentrasi HCl tidak memengaruhi laju reaksi',
      'C. percobaan 4 berlangsung paling cepat',
      'D. keping Zn bereaksi lebih cepat daripada serbuk',
      'E. konsentrasi HCl yang lebih besar dan bentuk serbuk membuat reaksi lebih cepat',
    ],
    correctAnswer: 'E',
    explanation:
      'Percobaan 1 vs 3 menunjukkan konsentrasi 2 kali memperpendek waktu setengahnya; percobaan 1 vs 2 menunjukkan serbuk 4 kali lebih cepat daripada keping.',
  },
  {
    id: 'sumatif-18',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SUBMICROSCOPIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 18,
    questionText:
      '[KB 2] Dua molekul bertumbukan dengan energi yang lebih besar daripada energi aktivasi, tetapi orientasinya salah. Akibatnya ....',
    options: [
      'A. tidak terjadi reaksi karena syarat orientasi belum terpenuhi',
      'B. reaksi tetap terjadi',
      'C. energi aktivasi menurun',
      'D. reaksi berlangsung dua kali lebih cepat',
      'E. molekul berubah menjadi katalis',
    ],
    correctAnswer: 'A',
    explanation:
      'Tumbukan efektif membutuhkan energi cukup dan orientasi yang tepat; kedua syarat harus dipenuhi.',
  },
  {
    id: 'sumatif-19',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'MISCONCEPTION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 19,
    questionText: '[KB 3] Kenaikan suhu tidak mengubah ....',
    options: [
      'A. energi kinetik rata-rata partikel',
      'B. energi aktivasi reaksi',
      'C. jumlah partikel yang memiliki energi ≥ Ea',
      'D. frekuensi tumbukan',
      'E. nilai tetapan laju reaksi (k)',
    ],
    correctAnswer: 'B',
    explanation:
      'Suhu mengubah energi kinetik, frekuensi tumbukan, jumlah partikel berenergi cukup, dan k; energi aktivasi tetap karena merupakan sifat jalur reaksi.',
  },
  {
    id: 'sumatif-20',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 20,
    questionText:
      '[KB 3] Laju suatu reaksi pada 20 °C adalah 0,002 M s⁻¹. Laju menjadi 3 kali lipat setiap kenaikan 10 °C. Laju pada 40 °C adalah ....',
    options: [
      'A. 0,004 M s⁻¹',
      'B. 0,006 M s⁻¹',
      'C. 0,012 M s⁻¹',
      'D. 0,018 M s⁻¹',
      'E. 0,054 M s⁻¹',
    ],
    correctAnswer: 'D',
    explanation: 'Kenaikan 20 °C = 2 langkah; v = 0,002 × 3² = 0,018 M s⁻¹.',
  },
  {
    id: 'sumatif-21',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 21,
    questionText:
      '[KB 3] Suatu reaksi selesai dalam 48 menit pada 20 °C. Setiap kenaikan 10 °C laju menjadi 2 kali lipat. Waktu reaksi pada 40 °C adalah ....',
    options: ['A. 6 menit', 'B. 12 menit', 'C. 16 menit', 'D. 24 menit', 'E. 96 menit'],
    correctAnswer: 'B',
    explanation: 'Laju menjadi 2² = 4 kali, waktu menjadi 48 ÷ 4 = 12 menit.',
  },
  {
    id: 'sumatif-22',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 22,
    questionText:
      '[KB 3] Laju suatu reaksi pada 50 °C adalah 0,64 M s⁻¹. Jika laju menjadi 2 kali lipat setiap kenaikan 10 °C, laju pada 20 °C adalah ....',
    options: [
      'A. 0,02 M s⁻¹',
      'B. 0,04 M s⁻¹',
      'C. 0,08 M s⁻¹',
      'D. 0,16 M s⁻¹',
      'E. 0,32 M s⁻¹',
    ],
    correctAnswer: 'C',
    explanation: 'Penurunan suhu 30 °C berarti laju dibagi 2³ = 8; 0,64 ÷ 8 = 0,08 M s⁻¹.',
  },
  {
    id: 'sumatif-23',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 23,
    questionText: '[KB 3] Pada diagram energi reaksi, penambahan katalis menyebabkan ....',
    options: [
      'A. tingkat energi produk naik',
      'B. tingkat energi pereaksi turun',
      'C. ΔH reaksi menjadi lebih besar',
      'D. jumlah produk bertambah',
      'E. puncak energi (energi aktivasi) turun, sedangkan tingkat energi pereaksi dan produk tetap',
    ],
    correctAnswer: 'E',
    explanation:
      'Katalis hanya menurunkan Ea melalui jalur alternatif; tingkat energi pereaksi, produk, dan ΔH tidak berubah.',
  },
  {
    id: 'sumatif-24',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 24,
    questionText:
      '[KB 3] Logam platina pada catalytic converter kendaraan merupakan contoh katalis ....',
    options: [
      'A. heterogen, karena fasenya (padat) berbeda dengan pereaksi (gas)',
      'B. homogen, karena fasenya sama dengan pereaksi',
      'C. inhibitor',
      'D. enzim',
      'E. pereaksi pembatas',
    ],
    correctAnswer: 'A',
    explanation:
      'Katalis padat dengan pereaksi berupa gas buang memiliki fase berbeda, sehingga tergolong katalis heterogen.',
  },
  {
    id: 'sumatif-25',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 25,
    questionText:
      '[KB 3] Enzim dalam tubuh kehilangan aktivitasnya pada suhu 70 °C karena ....',
    options: [
      'A. enzim habis bereaksi',
      'B. energi aktivasi menjadi lebih besar',
      'C. struktur protein enzim rusak (denaturasi)',
      'D. konsentrasi pereaksi menurun',
      'E. enzim berubah menjadi inhibitor',
    ],
    correctAnswer: 'C',
    explanation:
      'Suhu yang terlalu tinggi merusak struktur tiga dimensi enzim sehingga tidak dapat berfungsi sebagai katalis.',
  },
  {
    id: 'sumatif-26',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 26,
    questionText:
      '[KB 3] Natrium benzoat pada minuman kemasan berfungsi memperlambat pembusukan. Zat tersebut tergolong ....',
    options: ['A. katalis', 'B. pereaksi', 'C. pelarut', 'D. inhibitor', 'E. produk'],
    correctAnswer: 'D',
    explanation:
      'Inhibitor adalah zat yang memperlambat reaksi, sehingga pengawet bekerja sebagai inhibitor pertumbuhan mikroba dan reaksi pembusukan.',
  },
  {
    id: 'sumatif-27',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 27,
    questionText:
      '[KB 3] Penguraian H₂O₂ menghasilkan gas O₂. Dalam 60 detik terbentuk: H₂O₂ saja 3 mL; H₂O₂ + FeCl₃ sebanyak 30 mL; H₂O₂ + KI sebanyak 45 mL. Kesimpulan yang tepat adalah ....',
    options: [
      'A. FeCl₃ dan KI tidak berpengaruh',
      'B. hanya FeCl₃ yang mempercepat reaksi',
      'C. FeCl₃ lebih efektif daripada KI',
      'D. katalis menambah jumlah H₂O₂',
      'E. FeCl₃ dan KI sama-sama mempercepat reaksi dan KI paling efektif',
    ],
    correctAnswer: 'E',
    explanation:
      'Volume O₂ yang terbentuk lebih banyak dengan kedua zat dibanding tanpa zat; KI menghasilkan paling banyak dalam waktu yang sama.',
  },
  {
    id: 'sumatif-28',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 28,
    questionText: '[KB 4] Persamaan laju suatu reaksi adalah v = k [A]² [B]. Orde reaksi total adalah ....',
    options: ['A. 1', 'B. 3', 'C. 2', 'D. 4', 'E. 5'],
    correctAnswer: 'B',
    explanation: 'Orde total = 2 + 1 = 3.',
  },
  {
    id: 'sumatif-29',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'VISUAL',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 29,
    questionText:
      '[KB 4] Grafik laju reaksi (v) terhadap [A] berupa garis mendatar. Hal ini menunjukkan bahwa reaksi berorde ... terhadap A.',
    options: ['A. nol', 'B. satu', 'C. dua', 'D. tiga', 'E. setengah'],
    correctAnswer: 'A',
    explanation: 'Laju tidak berubah ketika [A] berubah, sehingga orde terhadap A adalah nol.',
  },
  {
    id: 'sumatif-30',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 30,
    questionText:
      '[KB 4] Pada suhu tetap, [A] dinaikkan dari 0,2 M menjadi 0,6 M dan laju reaksi menjadi 9 kali lipat. Orde reaksi terhadap A adalah ....',
    options: ['A. 0', 'B. 1', 'C. 2', 'D. 3', 'E. 4'],
    correctAnswer: 'C',
    explanation: 'Konsentrasi naik 3 kali dan laju naik 9 kali; 3ˣ = 9, jadi x = 2.',
  },
  {
    id: 'sumatif-31',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 31,
    questionText:
      '[KB 4] Data laju awal reaksi P + Q → hasil: (1) [P] = 0,2 M, [Q] = 0,2 M, v = 8 × 10⁻³ M s⁻¹; (2) [P] = 0,4 M, [Q] = 0,2 M, v = 16 × 10⁻³ M s⁻¹; (3) [P] = 0,2 M, [Q] = 0,4 M, v = 32 × 10⁻³ M s⁻¹. Persamaan laju reaksi tersebut adalah ....',
    options: [
      'A. v = k [P]² [Q]',
      'B. v = k [P][Q]',
      'C. v = k [P]² [Q]²',
      'D. v = k [P][Q]²',
      'E. v = k [Q]²',
    ],
    correctAnswer: 'D',
    explanation:
      'Dari (1) dan (2), [P] 2× menyebabkan laju 2×, orde P = 1. Dari (1) dan (3), [Q] 2× menyebabkan laju 4×, orde Q = 2.',
  },
  {
    id: 'sumatif-32',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 32,
    questionText: '[KB 4] Nilai tetapan laju (k) dari data pada soal nomor 31 adalah ....',
    options: [
      'A. 1 M⁻¹ s⁻¹',
      'B. 1 s⁻¹',
      'C. 0,04 M⁻² s⁻¹',
      'D. 8 × 10⁻³ M⁻² s⁻¹',
      'E. 1 M⁻² s⁻¹',
    ],
    correctAnswer: 'E',
    explanation:
      'Dari percobaan 1, 8 × 10⁻³ = k (0,2)(0,2)² = k × 8 × 10⁻³, jadi k = 1 M⁻² s⁻¹ (orde total 3).',
  },
  {
    id: 'sumatif-33',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'SYMBOLIC',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 33,
    questionText: '[KB 4] Suatu reaksi memiliki orde total 2. Satuan tetapan lajunya adalah ....',
    options: ['A. s⁻¹', 'B. M⁻¹ s⁻¹', 'C. M s⁻¹', 'D. M⁻² s⁻¹', 'E. M² s⁻¹'],
    correctAnswer: 'B',
    explanation: 'k = v ÷ [konsentrasi]² = (M s⁻¹) ÷ M² = M⁻¹ s⁻¹.',
  },
  {
    id: 'sumatif-34',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 34,
    questionText:
      '[KB 4] Dengan persamaan laju dan nilai k pada soal 31 dan 32, laju reaksi pada [P] = 0,5 M dan [Q] = 0,1 M adalah ....',
    options: [
      'A. 5,0 × 10⁻³ M s⁻¹',
      'B. 5,0 × 10⁻² M s⁻¹',
      'C. 5,0 × 10⁻⁴ M s⁻¹',
      'D. 0,50 M s⁻¹',
      'E. 5,0 M s⁻¹',
    ],
    correctAnswer: 'A',
    explanation: 'v = 1 × 0,5 × (0,1)² = 0,5 × 0,01 = 5,0 × 10⁻³ M s⁻¹.',
  },
  {
    id: 'sumatif-35',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 35,
    questionText:
      '[KB 4] Persamaan laju v = k [X][Y]². Jika [X] dijadikan 2 kali dan [Y] dijadikan 3 kali, laju reaksi menjadi ... kali semula.',
    options: ['A. 5', 'B. 6', 'C. 18', 'D. 12', 'E. 36'],
    correctAnswer: 'C',
    explanation: 'Efek [X] = 2¹ = 2; efek [Y] = 3² = 9; total = 2 × 9 = 18.',
  },
  {
    id: 'sumatif-36',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'MISCONCEPTION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 36,
    questionText: '[KB 4] Pernyataan yang benar mengenai tetapan laju reaksi (k) adalah ....',
    options: [
      'A. nilainya bergantung pada konsentrasi pereaksi',
      'B. nilainya sama pada semua suhu',
      'C. nilainya selalu sama dengan orde reaksi',
      'D. nilainya berubah jika suhu berubah atau katalis ditambahkan',
      'E. nilainya hanya dipengaruhi luas permukaan',
    ],
    correctAnswer: 'D',
    explanation:
      'k tetap pada suhu tertentu dan tidak bergantung pada konsentrasi, tetapi berubah oleh suhu dan katalis.',
  },
  {
    id: 'sumatif-37',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 37,
    questionText:
      '[KB 5] Reaksi H₂ + 2ICl → I₂ + 2HCl berlangsung melalui dua tahap: (1) H₂ + ICl → HI + HCl (lambat); (2) HI + ICl → I₂ + HCl (cepat). Persamaan laju reaksi tersebut adalah ....',
    options: [
      'A. v = k [H₂][ICl]²',
      'B. v = k [H₂]²[ICl]',
      'C. v = k [HI][ICl]',
      'D. v = k [I₂][HCl]',
      'E. v = k [H₂][ICl]',
    ],
    correctAnswer: 'E',
    explanation:
      'Persamaan laju mengikuti tahap lambat (tahap 1) yang melibatkan satu H₂ dan satu ICl.',
  },
  {
    id: 'sumatif-38',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 38,
    questionText:
      '[KB 5] Pada mekanisme dua tahap, zat Z hanya terlibat pada tahap cepat yang terjadi setelah tahap lambat. Jika konsentrasi Z dinaikkan, laju reaksi keseluruhan ....',
    options: [
      'A. naik sebanding dengan konsentrasi Z',
      'B. hampir tidak berubah karena ditentukan tahap lambat',
      'C. turun drastis',
      'D. menjadi nol',
      'E. naik secara kuadrat',
    ],
    correctAnswer: 'B',
    explanation:
      'Laju keseluruhan dibatasi tahap paling lambat, sehingga mempercepat tahap cepat tidak banyak mengubah laju total.',
  },
  {
    id: 'sumatif-39',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 39,
    questionText: '[KB 5] Pada industri amonia, tekanan tinggi digunakan karena ....',
    options: [
      'A. memperbesar konsentrasi gas sehingga frekuensi tumbukan meningkat',
      'B. menurunkan energi aktivasi',
      'C. mengubah N₂ menjadi katalis',
      'D. menaikkan ΔH reaksi',
      'E. menghentikan reaksi samping',
    ],
    correctAnswer: 'A',
    explanation:
      'Menaikkan tekanan gas memperkecil volume sehingga partikel lebih rapat dan tumbukan lebih sering.',
  },
  {
    id: 'sumatif-40',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 40,
    questionText: '[KB 5] Fungsi utama catalytic converter pada kendaraan adalah ....',
    options: [
      'A. menambah tenaga mesin',
      'B. mengurangi konsumsi bahan bakar',
      'C. mengubah gas CO dan NO beracun menjadi CO₂ dan N₂ dengan cepat',
      'D. mendinginkan mesin',
      'E. menaikkan suhu knalpot',
    ],
    correctAnswer: 'C',
    explanation:
      'Katalis Pt/Pd/Rh mempercepat reaksi pengubahan gas beracun menjadi gas yang lebih aman.',
  },
  {
    id: 'sumatif-41',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 41,
    questionText:
      '[KB 5] Ikan asin yang dikeringkan dan digarami dapat tahan berbulan-bulan karena ....',
    options: [
      'A. garam menjadi katalis pembusukan',
      'B. sinar matahari menambah konsentrasi air',
      'C. suhu penjemuran menurunkan Ea mikroba',
      'D. kadar air yang rendah dan garam menghambat pertumbuhan mikroba serta reaksi pembusukan',
      'E. luas permukaan ikan menjadi sangat kecil',
    ],
    correctAnswer: 'D',
    explanation:
      'Pengeringan dan penggaraman bertindak sebagai penghambat (inhibisi) bagi reaksi dan mikroba pembusuk.',
  },
  {
    id: 'sumatif-42',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 42,
    questionText:
      '[KB 5] Konsentrasi pereaksi A berubah dari 1,0 M menjadi 0,8 M dalam 10 detik tanpa katalis, dan dari 1,0 M menjadi 0,5 M dalam 10 detik dengan katalis. Laju dengan katalis adalah ... kali laju tanpa katalis.',
    options: ['A. 1,5', 'B. 2,0', 'C. 4,0', 'D. 3,0', 'E. 2,5'],
    correctAnswer: 'E',
    explanation:
      'Tanpa katalis v = 0,2 ÷ 10 = 0,02 M s⁻¹; dengan katalis v = 0,5 ÷ 10 = 0,05 M s⁻¹; perbandingan = 0,05 ÷ 0,02 = 2,5.',
  },
  {
    id: 'sumatif-43',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 43,
    questionText:
      '[KB 5] Persamaan laju v = k [A][B]. [A] dijadikan 2 kali, [B] dijadikan 2 kali, dan suhu dinaikkan 30 °C (laju 2 kali setiap kenaikan 10 °C). Laju reaksi menjadi ... kali semula.',
    options: ['A. 16', 'B. 32', 'C. 12', 'D. 24', 'E. 64'],
    correctAnswer: 'B',
    explanation: 'Efek [A] = 2; efek [B] = 2; efek suhu = 2³ = 8; total = 2 × 2 × 8 = 32.',
  },
  {
    id: 'sumatif-44',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'APPLICATION',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 44,
    questionText:
      '[KB 5] Jus jeruk mengandung vitamin C yang mudah rusak karena bereaksi dengan oksigen. Cara penyimpanan yang paling tepat untuk memperlambat kerusakan adalah ....',
    options: [
      'A. botol tertutup rapat di lemari es',
      'B. gelas terbuka di dapur',
      'C. dipanaskan lalu dibiarkan terbuka',
      'D. diblender halus lalu dibiarkan di meja',
      'E. ditambah zat yang mempercepat oksidasi',
    ],
    correctAnswer: 'A',
    explanation:
      'Suhu rendah memperlambat reaksi dan botol tertutup mengurangi konsentrasi dan kontak dengan oksigen.',
  },
  {
    id: 'sumatif-45',
    lessonId: 'kb-6',
    testType: 'POST_TEST',
    category: 'HOTS',
    type: 'MULTIPLE_CHOICE',
    orderIndex: 45,
    questionText:
      '[KB 5] Sebuah pabrik ingin mempercepat reaksi, tetapi suhu tidak boleh melebihi 60 °C karena produk akan terurai. Strategi yang paling tepat adalah ....',
    options: [
      'A. menaikkan suhu hingga 90 °C',
      'B. menurunkan konsentrasi pereaksi',
      'C. menambah katalis yang sesuai, memperkecil ukuran padatan, dan menaikkan konsentrasi pereaksi',
      'D. menambahkan inhibitor',
      'E. mengganti warna wadah reaksi',
    ],
    correctAnswer: 'C',
    explanation:
      'Ketiga cara tersebut mempercepat reaksi tanpa melewati batas suhu; menaikkan suhu melewati batas merusak produk, sedangkan inhibitor dan konsentrasi rendah memperlambat reaksi.',
  },
];

export const INITIAL_STUDENT_RESULTS: StudentResult[] = [
  {
    id: 'res-demo-1',
    studentId: 'student-1',
    studentName: 'Budi Pratama',
    studentEmail: 'budi@siswa.kinetix.id',
    lessonId: 'kb-1',
    preTestScore: 80,
    postTestScore: 100,
    nGain: 1.0,
    score: 100,
    preAnswers: {
      'kb1-pre-1': 'C',
      'kb1-pre-2': 'C',
      'kb1-pre-3': 'B',
      'kb1-pre-4': 'C',
      'kb1-pre-5': 'A',
    },
    postAnswers: {
      'kb1-post-1': 'B',
      'kb1-post-2': 'C',
      'kb1-post-3': 'B',
      'kb1-post-4': 'B',
      'kb1-post-5': 'C',
    },
    reflectionAnswers: {
      0: 'Saya menjadi paham bagaimana menghitung laju reaksi rata-rata dan perbandingannya dengan koefisien.',
      1: 'Menggambar grafik konsentrasi terhadap waktu sangat membantu melihat kemiringan kurva laju.',
    },
    stagesCompleted: ['PRE_TEST', 'ORIENTATION', 'SIMULATION', 'POST_TEST', 'REFLECTION'],
    feedback: 'Sangat baik! Penguasaan konsep laju rata-rata dan interpretasi grafik sangat tepat.',
    completedAt: '2026-10-10T09:15:00.000Z',
  },
];