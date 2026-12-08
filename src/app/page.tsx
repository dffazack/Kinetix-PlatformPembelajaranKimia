'use client';

import React from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import KineticsHeroVisualizer from '@/components/kinetics/KineticsHeroVisualizer';

export default function HomePage() {
  const { user } = useAuth();
  const { lessons, results } = useData();

  const isTeacher = user?.role === 'TEACHER';

  const fallbackSteps = [
    { id: 'kb-1', num: '01', title: 'Konsep Laju & Teori Tumbukan' },
    { id: 'kb-2', num: '02', title: 'Konsentrasi & Luas Permukaan' },
    { id: 'kb-3', num: '03', title: 'Pengaruh Suhu & Katalisator' },
    { id: 'kb-4', num: '04', title: 'Persamaan Laju & Orde Reaksi' },
    { id: 'kb-5', num: '05', title: 'Aplikasi Laju Reaksi Industri' },
  ];

  const kbSteps =
    lessons && lessons.length > 0
      ? lessons.slice(0, 5).map((lesson, idx) => ({
        id: lesson.id,
        num: String(lesson.orderNumber || idx + 1).padStart(2, '0'),
        title: lesson.title.replace(/^KB \d+:\s*/i, ''),
        completed: user
          ? results.some((r) => r.studentId === user.id && r.lessonId === lesson.id)
          : false,
      }))
      : fallbackSteps.map((s) => ({ ...s, completed: false }));

  return (
    <div className="space-y-14">
      <style jsx>{`
        .pixel-art-svg {
          width: 204px;
          height: 204px;
          image-rendering: pixelated;
          shape-rendering: crispEdges;
        }
        @keyframes headStudyNod {
          0%, 100% { transform: translateY(0px); }
          35%, 65% { transform: translateY(1px); }
        }
        @keyframes handWriteMove {
          0%, 100% { transform: translate(0px, 0px); }
          25% { transform: translate(1px, 0px); }
          50% { transform: translate(2px, 1px); }
          75% { transform: translate(1px, 1px); }
        }
        @keyframes bulbGlassProgressive {
          0%, 15% { opacity: 0.25; fill: #6061B6; }
          30% { opacity: 0.75; fill: #C9B5E0; }
          45%, 85% { opacity: 1; fill: #FCF9EC; }
          95%, 100% { opacity: 0.25; fill: #6061B6; }
        }
        @keyframes bulbCoreGlow {
          0%, 30% { opacity: 0; }
          45% { opacity: 0.7; }
          55%, 85% { opacity: 1; }
          95%, 100% { opacity: 0; }
        }
        @keyframes raysInnerStep {
          0%, 45% { opacity: 0; }
          55% { opacity: 0.6; }
          65%, 85% { opacity: 1; }
          95%, 100% { opacity: 0; }
        }
        @keyframes raysOuterStep {
          0%, 60% { opacity: 0; }
          70%, 84% { opacity: 1; }
          92%, 100% { opacity: 0; }
        }
        @keyframes laptopLogoPulse {
          0%, 49% { fill: #6061B6; }
          50%, 100% { fill: #FCF9EC; }
        }
        @keyframes noteLineAppear {
          0%, 30% { opacity: 0; }
          40%, 90% { opacity: 1; }
          95%, 100% { opacity: 0; }
        }
        .anim-head { animation: headStudyNod 3.6s steps(2, end) infinite; }
        .anim-hand-write { animation: handWriteMove 1.4s steps(2, end) infinite; }
        .anim-bulb-glass { animation: bulbGlassProgressive 4.2s steps(1, end) infinite; }
        .anim-bulb-core { animation: bulbCoreGlow 4.2s steps(1, end) infinite; }
        .anim-rays-inner { animation: raysInnerStep 4.2s steps(1, end) infinite; }
        .anim-rays-outer { animation: raysOuterStep 4.2s steps(1, end) infinite; }
        .anim-laptop-logo { animation: laptopLogoPulse 2.4s steps(1, end) infinite; }
        .anim-note-ink { animation: noteLineAppear 2.8s steps(1, end) infinite; }
      `}</style>

      {/* 1. HERO SECTION + SIMULATOR */}
      <section className="pt-2">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] border-[1.5px] border-[#00105B] bg-[#FCF9EC]/90 backdrop-blur-[1px] shadow-[6px_6px_0px_#00105B]">
          {/* Kolom Kiri: Headline & CTA */}
          <div className="p-8 sm:p-11 flex flex-col justify-center">
            <span className="inline-block w-fit bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-2.5 py-1 font-mono text-[0.74rem] font-bold uppercase tracking-[0.05em] mb-5">
              Kimia SMA • Laju Reaksi
            </span>

            <h1 className="text-3xl sm:text-[2.45rem] font-extrabold leading-[1.14] tracking-[-0.02em] text-[#00105B] mb-4">
              PEMBELAJARAN KIMIA INTERAKTIF{' '}
              <span className="text-[#6061B6]">KINETIX.</span>
            </h1>

            <p className="text-[0.98rem] text-[#00105B]/88 leading-relaxed max-w-[460px] mb-8">
              Kuasai konsep kinetika kimia secara interaktif melalui 5 Kegiatan
              Belajar (KB), simulator tumbukan partikel 2D, serta evaluasi
              terintegrasi.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/modules"
                className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                Mulai Belajar (KB 1-5)
              </Link>

              <Link
                href="/experiments"
                className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] border-[1.5px] border-[#00105B] transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                Buka Lab Virtual
              </Link>

              {isTeacher ? (
                <Link
                  href="/teacher/dashboard"
                  className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#C9B5E0] hover:bg-[#00105B] text-[#00105B] hover:text-[#FCF9EC] border-[1.5px] border-[#00105B] transition-colors"
                >
                  Portal Guru
                </Link>
              ) : user ? (
                <Link
                  href="/student/dashboard"
                  className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#C9B5E0] hover:bg-[#00105B] text-[#00105B] hover:text-[#FCF9EC] border-[1.5px] border-[#00105B] transition-colors"
                >
                  Progres Saya
                </Link>
              ) : null}
            </div>
          </div>

          {/* Kolom Kanan: Box Simulator Teori Tumbukan & Laju */}
          <KineticsHeroVisualizer />
        </div>
      </section>

      {/* 2. 3 TINGKAT REPRESENTASI KIMIA */}
      <section className="space-y-6">
        <div className="pb-2.5 border-b-[1.5px] border-[#00105B]">
          <span className="block font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] text-[#6061B6] mb-1">
            Pendekatan Pembelajaran
          </span>
          <h2 className="text-2xl sm:text-[1.45rem] font-extrabold tracking-[-0.01em] text-[#00105B]">
            3 TINGKAT REPRESENTASI KIMIA
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <article className="bg-[#FCF9EC]/90 backdrop-blur-[1px] border-[1.5px] border-[#00105B] p-6 transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0px_#00105B]">
            <div className="w-8 h-8 bg-[#C9B5E0] border border-[#00105B] flex items-center justify-center font-mono font-extrabold text-[0.82rem] mb-4">
              01
            </div>
            <h3 className="text-[1.08rem] font-extrabold mb-2 text-[#00105B]">
              Fenomena Makroskopik
            </h3>
            <p className="text-[0.9rem] text-[#00105B]/85 leading-relaxed">
              Mengamati perubahan nyata laju reaksi pada fenomena sehari-hari
              seperti pelarutan tablet dan perkaratan logam.
            </p>
          </article>

          <article className="bg-[#FCF9EC]/90 backdrop-blur-[1px] border-[1.5px] border-[#00105B] p-6 transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0px_#00105B]">
            <div className="w-8 h-8 bg-[#C9B5E0] border border-[#00105B] flex items-center justify-center font-mono font-extrabold text-[0.82rem] mb-4">
              02
            </div>
            <h3 className="text-[1.08rem] font-extrabold mb-2 text-[#00105B]">
              Dinamika Submikroskopik
            </h3>
            <p className="text-[0.9rem] text-[#00105B]/85 leading-relaxed">
              Memvisualisasikan frekuensi tumbukan efektif antar molekul
              berdasarkan konsentrasi, suhu, dan luas permukaan.
            </p>
          </article>

          <article className="bg-[#FCF9EC]/90 backdrop-blur-[1px] border-[1.5px] border-[#00105B] p-6 transition-all hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0px_#00105B]">
            <div className="w-8 h-8 bg-[#C9B5E0] border border-[#00105B] flex items-center justify-center font-mono font-extrabold text-[0.82rem] mb-4">
              03
            </div>
            <h3 className="text-[1.08rem] font-extrabold mb-2 text-[#00105B]">
              Representasi Simbolik
            </h3>
            <p className="text-[0.9rem] text-[#00105B]/85 leading-relaxed">
              Merumuskan persamaan laju reaksi, orde reaksi, dan membaca grafik
              energi aktivasi secara matematis.
            </p>
          </article>
        </div>
      </section>

      {/* 3. ALUR BELAJAR TERSTRUKTUR: 5 KEGIATAN BELAJAR (KB) + ANIMASI 64-BIT */}
      <section className="space-y-6">
        <div className="pb-2.5 border-b-[1.5px] border-[#00105B]">
          <span className="block font-mono text-[0.74rem] font-bold uppercase tracking-[0.08em] text-[#6061B6] mb-1">
            Alur Belajar Terstruktur
          </span>
          <h2 className="text-2xl sm:text-[1.45rem] font-extrabold tracking-[-0.01em] text-[#00105B]">
            5 KEGIATAN BELAJAR (KB)
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1.35fr_0.65fr] border-[1.5px] border-[#00105B] bg-[#FCF9EC]/90 backdrop-blur-[1px] shadow-[5px_5px_0px_#00105B]">
          {/* Kolom Kiri: Deskripsi Alur KB */}
          <div className="p-7 sm:p-8 flex flex-col justify-between gap-5">
            <div>
              <h3 className="text-[1.2rem] font-extrabold mb-2 text-[#00105B]">
                Pembelajaran Bertahap dari Konsep Dasar hingga Rekayasa Reaksi
              </h3>
              <p className="text-[0.92rem] text-[#00105B]/88 leading-relaxed">
                Setiap Kegiatan Belajar (KB) dirancang berurutan: siswa
                mempelajari materi interaktif, melakukan uji coba pada
                eksperimen terkait, berdiskusi di forum kelas, lalu
                menyelesaikan evaluasi 5 soal sebelum membuka KB berikutnya.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 my-1">
              {kbSteps.map((step) => (
                <Link
                  key={step.id}
                  href={`/modules/${step.id}`}
                  className="border border-[#00105B] p-2.5 bg-[#FCF9EC] hover:bg-[#C9B5E0]/35 transition-colors block"
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="font-mono text-[0.72rem] font-extrabold bg-[#C9B5E0] px-1.5 py-0.5 border border-[#00105B]">
                      KB {step.num}
                    </span>
                    {step.completed && (
                      <span className="font-mono text-[0.65rem] font-bold text-[#6061B6]">
                        ✓
                      </span>
                    )}
                  </div>
                  <p className="text-[0.76rem] font-semibold leading-[1.3] text-[#00105B]">
                    {step.title}
                  </p>
                </Link>
              ))}
            </div>

            <div>
              <Link
                href="/modules"
                className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] transition-colors active:translate-x-[2px] active:translate-y-[2px]"
              >
                Lihat Semua Kegiatan Belajar &rarr;
              </Link>
            </div>
          </div>

          {/* Kolom Kanan: Animasi 64-Bit Siswa Menulis & Bohlam Bersinar Bertahap */}
          <div className="bg-[#00105B] border-t-[1.5px] lg:border-t-0 lg:border-l-[1.5px] border-[#00105B] flex flex-col items-center justify-center pt-4 px-5 pb-9 relative min-h-[270px]">
            <svg
              className="pixel-art-svg"
              viewBox="0 -7 64 71"
              xmlns="http://www.w3.org/2000/svg"
              aria-label="Animasi 64-bit siswa sedang belajar dan mendapatkan pemahaman"
            >
              {/* BOHLAM LAMPU IDE DI ATAS KEPALA (BERSINAR BERTAHAP) */}
              <g transform="translate(0, -7)">
                <g className="anim-rays-outer" fill="#FCF9EC">
                  <rect x="21" y="1" width="1" height="2" />
                  <rect x="13" y="3" width="2" height="1" />
                  <rect x="28" y="3" width="2" height="1" />
                  <rect x="11" y="8" width="2" height="1" />
                  <rect x="30" y="8" width="2" height="1" />
                </g>

                <g className="anim-rays-inner" fill="#C9B5E0">
                  <rect x="21" y="4" width="1" height="2" />
                  <rect x="16" y="5" width="1" height="1" />
                  <rect x="26" y="5" width="1" height="1" />
                  <rect x="14" y="8" width="2" height="1" />
                  <rect x="27" y="8" width="2" height="1" />
                </g>

                <g className="anim-bulb-glass" fill="#FCF9EC">
                  <rect x="20" y="7" width="3" height="1" />
                  <rect x="18" y="8" width="7" height="4" />
                  <rect x="19" y="12" width="5" height="1" />
                </g>

                <g className="anim-bulb-core">
                  <rect x="19" y="9" width="1" height="1" fill="#C9B5E0" />
                  <rect x="21" y="9" width="1" height="3" fill="#6061B6" />
                </g>

                <rect x="20" y="13" width="3" height="1" fill="#6061B6" />
                <rect x="20" y="14" width="3" height="1" fill="#C9B5E0" />
                <rect x="21" y="15" width="1" height="1" fill="#6061B6" />
              </g>

              {/* BAGIAN ATAS BADAN / SWEATER & LENGAN */}
              <rect x="13" y="31" width="18" height="2" fill="#6061B6" />
              <rect x="11" y="33" width="22" height="2" fill="#FCF9EC" />
              <rect x="10" y="35" width="24" height="12" fill="#FCF9EC" />
              <rect x="10" y="33" width="1" height="14" fill="#6061B6" />
              <rect x="33" y="34" width="1" height="13" fill="#6061B6" />
              <rect x="14" y="37" width="1" height="9" fill="#6061B6" />
              <rect x="29" y="37" width="1" height="6" fill="#6061B6" />
              <rect x="31" y="35" width="2" height="11" fill="#C9B5E0" />

              {/* Kerah Kemeja */}
              <rect x="19" y="31" width="6" height="2" fill="#C9B5E0" />
              <rect x="20" y="32" width="2" height="2" fill="#FCF9EC" />
              <rect x="23" y="32" width="2" height="2" fill="#FCF9EC" />
              <rect x="22" y="33" width="1" height="2" fill="#6061B6" />

              {/* Lengan Kiri */}
              <rect x="17" y="43" width="15" height="3" fill="#FCF9EC" />
              <rect x="18" y="42" width="13" height="1" fill="#6061B6" />
              <rect x="17" y="46" width="15" height="1" fill="#C9B5E0" />

              {/* KEPALA SISWA (RAMBUT BELAH TENGAH & MENUNDUK) */}
              <g className="anim-head">
                <rect x="18" y="17" width="8" height="2" fill="#6061B6" />
                <rect x="16" y="19" width="12" height="2" fill="#6061B6" />
                <rect x="14" y="21" width="6" height="2" fill="#6061B6" />
                <rect x="22" y="21" width="7" height="2" fill="#6061B6" />
                <rect x="13" y="23" width="3" height="2" fill="#6061B6" />
                <rect x="26" y="23" width="3" height="2" fill="#6061B6" />
                <rect x="18" y="19" width="3" height="1" fill="#C9B5E0" />
                <rect x="23" y="19" width="3" height="1" fill="#C9B5E0" />

                <rect x="16" y="23" width="10" height="6" fill="#C9B5E0" />
                <rect x="18" y="29" width="6" height="2" fill="#C9B5E0" />
                <rect x="26" y="25" width="2" height="2" fill="#C9B5E0" />

                <rect x="17" y="24" width="2" height="1" fill="#00105B" />
                <rect x="22" y="24" width="2" height="1" fill="#00105B" />
                <rect x="17" y="26" width="2" height="1" fill="#00105B" />
                <rect x="22" y="26" width="2" height="1" fill="#00105B" />
                <rect x="20" y="26" width="1" height="2" fill="#00105B" />
                <rect x="19" y="29" width="3" height="1" fill="#00105B" />
              </g>

              {/* MEJA BELAJAR */}
              <rect x="4" y="47" width="56" height="2" fill="#6061B6" />
              <rect x="4" y="49" width="56" height="1" fill="#C9B5E0" />

              {/* LEMBAR KERTAS CATATAN */}
              <polygon
                points="12,50 28,49 23,61 7,62"
                fill="#FCF9EC"
                stroke="#6061B6"
                strokeWidth="1"
              />
              <rect x="12" y="55" width="6" height="4" fill="#C9B5E0" />
              <rect x="13" y="56" width="4" height="2" fill="#FCF9EC" />
              <rect x="19" y="52" width="4" height="3" fill="#C9B5E0" />
              <g className="anim-note-ink">
                <rect x="14" y="52" width="3" height="1" fill="#00105B" />
                <rect x="13" y="53" width="4" height="1" fill="#6061B6" />
              </g>

              {/* TANGAN KANAN & PENA MENULIS */}
              <g className="anim-hand-write">
                <rect x="10" y="45" width="5" height="4" fill="#C9B5E0" />
                <rect x="11" y="49" width="4" height="2" fill="#C9B5E0" />
                <rect x="14" y="46" width="2" height="4" fill="#00105B" />
                <rect x="15" y="50" width="1" height="2" fill="#6061B6" />
              </g>

              {/* LAPTOP TERBUKA DI SISI KANAN MEJA */}
              <polygon
                points="31,54 42,49 51,54 40,60"
                fill="#C9B5E0"
                stroke="#6061B6"
                strokeWidth="1"
              />
              <rect x="37" y="53" width="3" height="1" fill="#00105B" />
              <rect x="41" y="52" width="3" height="1" fill="#00105B" />
              <rect x="39" y="55" width="4" height="1" fill="#00105B" />

              <polygon
                points="41,40 56,37 55,52 40,59"
                fill="#FCF9EC"
                stroke="#6061B6"
                strokeWidth="1.2"
              />
              <polygon points="55,37 57,37 56,52 55,52" fill="#C9B5E0" />
              <rect
                className="anim-laptop-logo"
                x="47"
                y="45"
                width="3"
                height="3"
                fill="#6061B6"
              />
            </svg>

            <span className="absolute bottom-3 font-mono text-[0.7rem] text-[#C9B5E0] tracking-[0.05em]">
              PAHAM KONSEP • SIAP UJI LAB
            </span>
          </div>
        </div>
      </section>

      {/* 4. BANNER LABORATORIUM INTERAKTIF */}
      <section className="pt-2">
        <div className="bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] p-8 sm:p-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="inline-block bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-2.5 py-1 font-mono text-[0.74rem] font-bold uppercase tracking-[0.05em] mb-2.5">
              Laboratorium Interaktif
            </span>
            <h3 className="text-2xl sm:text-[1.45rem] font-extrabold mb-1.5">
              UJI VARIABEL REAKSI SECARA MANDIRI
            </h3>
            <p className="text-[0.94rem] text-[#FCF9EC]/85 max-w-[600px]">
              Atur konsentrasi zat, suhu reaksi, dan luas permukaan secara bebas
              untuk mengamati kecepatan terbentuknya produk.
            </p>
          </div>

          <Link
            href="/experiments"
            className="inline-flex items-center justify-center px-5 py-3 text-[0.82rem] font-bold uppercase tracking-[0.04em] bg-[#6061B6] hover:bg-[#C9B5E0] text-[#FCF9EC] hover:text-[#00105B] border-[1.5px] border-[#C9B5E0] whitespace-nowrap transition-colors"
          >
            Masuk Ruang Lab &rarr;
          </Link>
        </div>
      </section>
    </div>
  );
}