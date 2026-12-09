'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
    BookOpen,
    Search,
    ChevronRight,
    X,
    FlaskConical,
    ArrowRight,
    Sparkles,
} from 'lucide-react';

type GlossaryCategory =
    | 'Konsep Dasar'
    | 'Teori Tumbukan & Energi'
    | 'Faktor Laju Reaksi'
    | 'Hukum & Orde Reaksi';

interface GlossaryItem {
    id: string;
    term: string;
    englishTerm: string;
    category: GlossaryCategory;
    definition: string;
    formulaOrExample?: string;
}

const GLOSSARY_TERMS: GlossaryItem[] = [
    {
        id: 'laju-reaksi',
        term: 'Laju Reaksi (v)',
        englishTerm: 'Reaction Rate',
        category: 'Konsep Dasar',
        definition:
            'Besarnya perubahan konsentrasi reaktan (pereaksi) atau produk (hasil reaksi) tiap satuan waktu. Seiring berjalannya reaksi, konsentrasi reaktan berkurang sedangkan konsentrasi produk bertambah.',
        formulaOrExample: 'v = -Δ[Reaktan] / Δt = +Δ[Produk] / Δt   (satuan: M/s atau mol·L⁻¹·s⁻¹)',
    },
    {
        id: 'molaritas',
        term: 'Kemolaran / Molaritas (M)',
        englishTerm: 'Molarity',
        category: 'Konsep Dasar',
        definition:
            'Satuan konsentrasi larutan yang menyatakan jumlah mol zat terlarut dalam setiap satu liter (1.000 mL) larutan. Molaritas menjadi ukuran utama untuk menghitung laju reaksi dalam fase larutan.',
        formulaOrExample: 'M = n / V = (massa / Mr) × (1000 / V_mL)',
    },
    {
        id: 'laju-sesaat',
        term: 'Laju Sesaat',
        englishTerm: 'Instantaneous Rate',
        category: 'Konsep Dasar',
        definition:
            'Laju reaksi pada waktu tertentu (t) yang ditentukan melalui kemiringan (gradien) garis singgung kurva konsentrasi terhadap waktu pada titik tersebut.',
    },
    {
        id: 'teori-tumbukan',
        term: 'Teori Tumbukan',
        englishTerm: 'Collision Theory',
        category: 'Teori Tumbukan & Energi',
        definition:
            'Teori yang menjelaskan bahwa reaksi kimia terjadi akibat partikel-partikel reaktan saling bertumbukan. Namun, tidak semua tumbukan menghasilkan reaksi kimia—hanya tumbukan efektif yang menghasilkan produk.',
    },
    {
        id: 'tumbukan-efektif',
        term: 'Tumbukan Efektif',
        englishTerm: 'Effective Collision',
        category: 'Teori Tumbukan & Energi',
        definition:
            'Tumbukan antarpartikel pereaksi yang memenuhi dua syarat sekaligus: memiliki energi kinetik minimal sama dengan energi aktivasi (Eₐ) dan memiliki arah/orientasi tumbukan yang tepat.',
    },
    {
        id: 'energi-aktivasi',
        term: 'Energi Aktivasi (Eₐ)',
        englishTerm: 'Activation Energy',
        category: 'Teori Tumbukan & Energi',
        definition:
            'Energi kinetik minimum yang harus dimiliki oleh partikel-partikel pereaksi agar tumbukan yang terjadi dapat memutuskan ikatan lama dan membentuk zat produk baru.',
        formulaOrExample: 'Semakin rendah nilai Eₐ, semakin cepat reaksi berlangsung.',
    },
    {
        id: 'kompleks-teraktivasi',
        term: 'Kompleks Teraktivasi (Keadaan Transisi)',
        englishTerm: 'Activated Complex / Transition State',
        category: 'Teori Tumbukan & Energi',
        definition:
            'Susunan atom sementara yang sangat tidak stabil dan berenergi paling tinggi di puncak diagram profil energi reaksi, sebelum akhirnya terurai menjadi produk atau kembali menjadi reaktan.',
    },
    {
        id: 'orientasi-tumbukan',
        term: 'Orientasi Tumbukan',
        englishTerm: 'Collision Orientation',
        category: 'Teori Tumbukan & Energi',
        definition:
            'Posisi atau arah geometris partikel pereaksi saat saling bertabrakan. Jika posisi gugus reaktif tidak saling berhadapan dengan tepat, partikel hanya akan memantul tanpa bereaksi.',
    },
    {
        id: 'katalis',
        term: 'Katalis',
        englishTerm: 'Catalyst',
        category: 'Faktor Laju Reaksi',
        definition:
            'Zat yang dapat mempercepat laju reaksi dengan cara menyediakan jalur mekanisme reaksi alternatif yang memiliki energi aktivasi (Eₐ) lebih rendah, tanpa ikut terkonsumsi secara permanen di akhir reaksi.',
    },
    {
        id: 'katalis-homogen',
        term: 'Katalis Homogen',
        englishTerm: 'Homogeneous Catalyst',
        category: 'Faktor Laju Reaksi',
        definition:
            'Katalis yang memiliki wujud (fase) yang sama dengan zat-zat pereaksinya, misalnya pereaksi berwujud larutan dan katalisnya juga berwujud larutan atau sama-sama berwujud gas.',
        formulaOrExample: 'Contoh: Gas NO mempercepat oksidasi gas SO₂ menjadi SO₃.',
    },
    {
        id: 'katalis-heterogen',
        term: 'Katalis Heterogen',
        englishTerm: 'Heterogeneous Catalyst',
        category: 'Faktor Laju Reaksi',
        definition:
            'Katalis yang memiliki fase berbeda dengan zat-zat pereaksinya. Umumnya katalis berwujud padatan logam, sedangkan pereaksinya berwujud gas atau cairan.',
        formulaOrExample: 'Contoh: Serbuk besi (Fe) pada sintesis amonia (Proses Haber-Bosch).',
    },
    {
        id: 'enzim',
        term: 'Biokatalis (Enzim)',
        englishTerm: 'Biocatalyst / Enzyme',
        category: 'Faktor Laju Reaksi',
        definition:
            'Katalis alami berupa molekul protein yang mempercepat reaksi-reaksi biokimia di dalam tubuh makhluk hidup secara sangat spesifik pada suhu dan pH fisiologis.',
        formulaOrExample: 'Contoh: Enzim katalase menguraikan H₂O₂ menjadi H₂O dan O₂.',
    },
    {
        id: 'inhibitor',
        term: 'Inhibitor (Katalis Negatif)',
        englishTerm: 'Inhibitor',
        category: 'Faktor Laju Reaksi',
        definition:
            'Zat yang memperlambat atau menghambat laju suatu reaksi kimia dengan cara menaikkan energi aktivasi atau mengikat partikel reaktan/katalis aktif.',
        formulaOrExample: 'Contoh: Pengawet makanan (natrium benzoat) menghambat oksidasi & pembusukan.',
    },
    {
        id: 'luas-permukaan',
        term: 'Luas Permukaan Bidang Sentuh',
        englishTerm: 'Surface Area',
        category: 'Faktor Laju Reaksi',
        definition:
            'Total luas bagian luar zat padat yang bersentuhan langsung dengan pereaksi lain. Semakin halus ukuran partikel (serbuk dibanding kepingan), semakin luas bidang sentuhnya sehingga frekuensi tumbukan meningkat.',
    },
    {
        id: 'suhu-reaksi',
        term: 'Suhu (Temperatur)',
        englishTerm: 'Temperature',
        category: 'Faktor Laju Reaksi',
        definition:
            'Ukuran energi kinetik rata-rata partikel. Kenaikan suhu meningkatkan energi kinetik molekul sehingga lebih banyak partikel yang melampaui energi aktivasi (Eₐ) dan frekuensi tumbukan efektif meningkat.',
    },
    {
        id: 'hukum-laju',
        term: 'Persamaan Hukum Laju Reaksi',
        englishTerm: 'Rate Law Equation',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Persamaan matematis yang menghubungkan laju reaksi dengan tetapan laju (k) dan konsentrasi reaktan yang dipangkatkan orde reaksinya. Hukum laju hanya dapat ditentukan melalui data eksperimen.',
        formulaOrExample: 'v = k [A]ˣ [B]ʸ',
    },
    {
        id: 'tetapan-laju',
        term: 'Tetapan Laju Reaksi (k)',
        englishTerm: 'Rate Constant',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Konstanta proporsionalitas dalam persamaan hukum laju yang nilainya bergantung pada jenis reaksi, suhu, dan keberadaan katalis, tetapi tidak dipengaruhi oleh perubahan konsentrasi pereaksi.',
    },
    {
        id: 'orde-reaksi',
        term: 'Orde Reaksi (Tingkat Reaksi)',
        englishTerm: 'Reaction Order',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Pangkat konsentrasi suatu pereaksi dalam persamaan hukum laju yang menunjukkan seberapa besar pengaruh perubahan konsentrasi pereaksi tersebut terhadap laju reaksi.',
    },
    {
        id: 'orde-nol',
        term: 'Orde Reaksi Nol (0)',
        englishTerm: 'Zero-Order Reaction',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Reaksi yang lajunya tidak dipengaruhi oleh perubahan konsentrasi pereaksi. Berapapun konsentrasi pereaksi dinaikkan atau diturunkan, laju reaksi tetap konstan.',
        formulaOrExample: 'v = k [A]⁰ = k   (Grafik v vs [A] berbentuk garis lurus mendatar)',
    },
    {
        id: 'orde-satu',
        term: 'Orde Reaksi Satu (1)',
        englishTerm: 'First-Order Reaction',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Reaksi yang lajunya berbanding lurus (linear) dengan konsentrasi pereaksi. Jika konsentrasi pereaksi dinaikkan 2 kali lipat, maka laju reaksi juga meningkat 2 kali lipat.',
        formulaOrExample: 'v = k [A]¹   (Grafik v vs [A] berbentuk garis lurus miring dari titik nol)',
    },
    {
        id: 'orde-dua',
        term: 'Orde Reaksi Dua (2)',
        englishTerm: 'Second-Order Reaction',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Reaksi yang lajunya berbanding lurus dengan kuadrat konsentrasi suatu pereaksi. Jika konsentrasi pereaksi dinaikkan 2 kali lipat, maka laju reaksi meningkat 4 kali lipat (2²).',
        formulaOrExample: 'v = k [A]²   (Grafik v vs [A] berbentuk kurva parabola naik)',
    },
    {
        id: 'orde-total',
        term: 'Orde Reaksi Total',
        englishTerm: 'Overall Reaction Order',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Jumlah keseluruhan pangkat konsentrasi dari semua pereaksi yang terdapat dalam persamaan hukum laju reaksi.',
        formulaOrExample: 'Jika v = k [A]¹ [B]², maka Orde Total = 1 + 2 = 3',
    },
    {
        id: 'mekanisme-reaksi',
        term: 'Mekanisme Reaksi',
        englishTerm: 'Reaction Mechanism',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Urutan tahap-tahap reaksi elementer (sederhana) yang menggambarkan bagaimana ikatan kimia putus dan terbentuk secara bertahap dari reaktan hingga menjadi produk akhir.',
    },
    {
        id: 'tahap-penentu-laju',
        term: 'Tahap Penentu Laju',
        englishTerm: 'Rate-Determining Step',
        category: 'Hukum & Orde Reaksi',
        definition:
            'Tahap reaksi elementer yang berjalan paling lambat dalam suatu rangkaian mekanisme reaksi multi-tahap. Laju keseluruhan reaksi ditentukan oleh laju pada tahap paling lambat ini.',
    },
];

const CATEGORIES: ('Semua' | GlossaryCategory)[] = [
    'Semua',
    'Konsep Dasar',
    'Teori Tumbukan & Energi',
    'Faktor Laju Reaksi',
    'Hukum & Orde Reaksi',
];

export default function GlosariumPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<'Semua' | GlossaryCategory>('Semua');
    const [selectedLetter, setSelectedLetter] = useState<string>('ALL');

    // Urutkan istilah secara alfabetis
    const sortedTerms = useMemo(() => {
        return [...GLOSSARY_TERMS].sort((a, b) => a.term.localeCompare(b.term, 'id'));
    }, []);

    // Daftar huruf awal yang tersedia dari istilah
    const availableLetters = useMemo(() => {
        const letters = new Set(
            sortedTerms.map((item) => item.term.charAt(0).toUpperCase())
        );
        return Array.from(letters).sort();
    }, [sortedTerms]);

    // Filter istilah berdasarkan pencarian, kategori, dan huruf awal
    const filteredTerms = useMemo(() => {
        return sortedTerms.filter((item) => {
            const q = searchQuery.trim().toLowerCase();
            const matchesSearch =
                !q ||
                item.term.toLowerCase().includes(q) ||
                item.englishTerm.toLowerCase().includes(q) ||
                item.definition.toLowerCase().includes(q) ||
                (item.formulaOrExample && item.formulaOrExample.toLowerCase().includes(q));

            const matchesCategory =
                selectedCategory === 'Semua' || item.category === selectedCategory;

            const matchesLetter =
                selectedLetter === 'ALL' ||
                item.term.charAt(0).toUpperCase() === selectedLetter;

            return matchesSearch && matchesCategory && matchesLetter;
        });
    }, [sortedTerms, searchQuery, selectedCategory, selectedLetter]);

    const handleResetFilters = () => {
        setSearchQuery('');
        setSelectedCategory('Semua');
        setSelectedLetter('ALL');
    };

    return (
        <div className="space-y-8 max-w-[1200px] mx-auto pb-16">
            {/* 1. BREADCRUMBS */}
            <nav className="flex items-center gap-2 font-mono text-xs text-[#00105B]/70 pt-2">
                <Link href="/" className="hover:text-[#6061B6] font-semibold transition-colors">
                    Beranda
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-[#00105B]/45" />
                <span className="text-[#00105B] font-bold">Glosarium Kinetika Kimia</span>
            </nav>

            {/* 2. HEADER BANNER */}
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                <div className="space-y-2.5 max-w-2xl">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-[0.06em] bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-2.5 py-0.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        GLOSARIUM KINETIKA KIMIA
                    </span>
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00105B]">
                        Kamus Istilah &amp; Konsep Laju Reaksi
                    </h1>
                    <p className="text-sm sm:text-base text-[#00105B]/80 font-sans leading-relaxed">
                        Referensi cepat istilah ilmiah, simbol besaran, dan persamaan kunci dalam materi
                        Kinetika Kimia untuk membantu Anda memahami modul dan praktikum Virtual Lab.
                    </p>
                </div>

                {/* Telemetry Summary Box */}
                <div className="bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] shadow-[4px_4px_0px_#6061B6] p-4 font-mono min-w-[230px] shrink-0 self-start">
                    <div className="grid grid-cols-2 divide-x divide-[#FCF9EC]/20 text-center">
                        <div className="px-3 space-y-1">
                            <div className="text-[10px] uppercase tracking-wider text-[#C9B5E0] font-bold">
                                TOTAL ISTILAH
                            </div>
                            <div className="text-2xl sm:text-3xl font-extrabold text-[#FCF9EC]">
                                {GLOSSARY_TERMS.length}
                            </div>
                        </div>
                        <div className="px-3 space-y-1">
                            <div className="text-[10px] uppercase tracking-wider text-[#C9B5E0] font-bold">
                                KATEGORI
                            </div>
                            <div className="text-2xl sm:text-3xl font-extrabold text-[#FCF9EC]">
                                {CATEGORIES.length - 1}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. SEARCH, CATEGORY & ALPHABET FILTER BAR */}
            <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] shadow-[4px_4px_0px_#00105B] p-4 sm:p-5 space-y-4">
                {/* Search Input */}
                <div className="relative">
                    <Search className="w-4 h-4 text-[#00105B]/60 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Cari istilah (misal: Energi Aktivasi, Katalis, Orde Reaksi, v = k[A])..."
                        className="w-full bg-white border-[1.5px] border-[#00105B] pl-10 pr-10 py-2.5 text-xs sm:text-sm font-sans text-[#00105B] placeholder:text-[#00105B]/45 focus:outline-none focus:bg-[#C9B5E0]/15"
                    />
                    {searchQuery && (
                        <button
                            type="button"
                            onClick={() => setSearchQuery('')}
                            aria-label="Hapus kata kunci pencarian"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#00105B]/60 hover:text-[#00105B] cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>

                {/* Category Filter Buttons */}
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <span className="font-bold text-[#00105B] mr-1">Kategori:</span>
                    {CATEGORIES.map((cat) => {
                        const isActive = selectedCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setSelectedCategory(cat)}
                                className={`px-3 py-1.5 border border-[#00105B] font-bold transition-colors cursor-pointer ${isActive
                                        ? 'bg-[#00105B] text-[#FCF9EC]'
                                        : 'bg-[#FCF9EC] text-[#00105B] hover:bg-[#C9B5E0]/40'
                                    }`}
                            >
                                {cat}
                            </button>
                        );
                    })}
                </div>

                {/* Alphabetical Index Bar */}
                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#00105B]/20 font-mono text-xs">
                    <span className="font-bold text-[#00105B] mr-1">Indeks Abjad:</span>
                    <button
                        type="button"
                        onClick={() => setSelectedLetter('ALL')}
                        className={`px-2.5 py-1 border border-[#00105B] font-bold cursor-pointer ${selectedLetter === 'ALL'
                                ? 'bg-[#6061B6] text-[#FCF9EC]'
                                : 'bg-white text-[#00105B] hover:bg-[#C9B5E0]/40'
                            }`}
                    >
                        Semua
                    </button>
                    {availableLetters.map((letter) => {
                        const isActive = selectedLetter === letter;
                        return (
                            <button
                                key={letter}
                                type="button"
                                onClick={() => setSelectedLetter(letter)}
                                className={`w-7 h-7 border border-[#00105B] font-bold flex items-center justify-center cursor-pointer transition-colors ${isActive
                                        ? 'bg-[#6061B6] text-[#FCF9EC]'
                                        : 'bg-white text-[#00105B] hover:bg-[#C9B5E0]/40'
                                    }`}
                            >
                                {letter}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* 4. RESULTS COUNT & RESET */}
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#00105B]">
                <span>
                    Menampilkan <strong>{filteredTerms.length}</strong> dari{' '}
                    <strong>{GLOSSARY_TERMS.length}</strong> istilah kinetika kimia
                </span>
                {(searchQuery || selectedCategory !== 'Semua' || selectedLetter !== 'ALL') && (
                    <button
                        type="button"
                        onClick={handleResetFilters}
                        className="text-[#6061B6] hover:text-[#00105B] font-bold underline cursor-pointer"
                    >
                        Reset Semua Filter
                    </button>
                )}
            </div>

            {/* 5. GLOSSARY CARDS GRID */}
            {filteredTerms.length === 0 ? (
                <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-10 text-center space-y-3 font-mono">
                    <div className="text-3xl">🔍</div>
                    <h2 className="text-lg font-extrabold text-[#00105B]">
                        Istilah Tidak Ditemukan
                    </h2>
                    <p className="text-xs text-[#00105B]/75 max-w-md mx-auto font-sans">
                        Tidak ada istilah yang cocok dengan kata kunci atau filter yang Anda pilih. Coba gunakan
                        kata kunci lain atau atur ulang filter.
                    </p>
                    <button
                        type="button"
                        onClick={handleResetFilters}
                        className="inline-flex items-center gap-1.5 bg-[#6061B6] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-4 py-2 text-xs font-bold uppercase cursor-pointer"
                    >
                        Tampilkan Semua Istilah
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {filteredTerms.map((item) => (
                        <article
                            key={item.id}
                            className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] shadow-[4px_4px_0px_#00105B] p-5 flex flex-col justify-between gap-4 hover:translate-x-[-1px] hover:translate-y-[-1px] transition-transform"
                        >
                            <div className="space-y-2.5">
                                <div className="flex flex-wrap items-start justify-between gap-2">
                                    <div>
                                        <h2 className="text-lg sm:text-xl font-extrabold text-[#00105B] leading-snug">
                                            {item.term}
                                        </h2>
                                        <span className="font-mono text-[11px] italic text-[#00105B]/60">
                                            {item.englishTerm}
                                        </span>
                                    </div>
                                    <span className="font-mono text-[10px] font-bold uppercase bg-[#C9B5E0]/60 text-[#00105B] border border-[#00105B] px-2 py-0.5 shrink-0">
                                        {item.category}
                                    </span>
                                </div>

                                <p className="text-xs sm:text-sm text-[#00105B]/85 font-sans leading-relaxed">
                                    {item.definition}
                                </p>
                            </div>

                            {item.formulaOrExample && (
                                <div className="bg-[#C9B5E0]/25 border-l-[3px] border-[#6061B6] px-3 py-2 font-mono text-xs text-[#00105B] break-words">
                                    {item.formulaOrExample}
                                </div>
                            )}
                        </article>
                    ))}
                </div>
            )}

            {/* 6. BOTTOM NAVIGATION CTA */}
            <div className="bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] shadow-[5px_5px_0px_#6061B6] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 font-mono text-xs text-[#C9B5E0] font-bold uppercase">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Siap Mempraktikkan Konsep?</span>
                    </div>
                    <p className="text-sm text-[#FCF9EC]/90 font-sans">
                        Uji pemahaman istilah di atas melalui simulasi molekul interaktif atau lanjutkan
                        Kegiatan Belajar.
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0 font-mono text-xs">
                    <Link
                        href="/experiments"
                        className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] border-[1.5px] border-[#FCF9EC] px-4 py-2.5 font-bold uppercase inline-flex items-center gap-1.5 transition-colors"
                    >
                        <FlaskConical className="w-4 h-4 text-[#6061B6]" />
                        <span>Lab Virtual</span>
                    </Link>
                    <Link
                        href="/modules"
                        className="bg-[#6061B6] hover:bg-[#C9B5E0] hover:text-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#FCF9EC] px-4 py-2.5 font-bold uppercase inline-flex items-center gap-1.5 transition-colors"
                    >
                        <span>Kegiatan Belajar</span>
                        <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        </div>
    );
}