'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Footer() {
  const pathname = usePathname();

  // Sembunyikan footer khusus di halaman login
  if (pathname === '/login') {
    return null;
  }

  return (
    <footer className="bg-[#00105B] text-[#FCF9EC] border-t-[1.5px] border-[#00105B] mt-16 font-sans rounded-none">
      <div className="max-w-[1200px] mx-auto px-6 pt-11 pb-7">
        {/* Grid 3 Kolom Minimalis */}
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr_1fr] gap-10 pb-7 border-b border-[#FCF9EC]/20">
          {/* Kolom 1: Brand & Deskripsi */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3 mb-3 text-[#FCF9EC] no-underline">
              <div className="w-7 h-7 bg-[#C9B5E0] text-[#00105B] flex items-center justify-center font-mono font-extrabold text-sm rounded-none">
                K
              </div>
              <span className="font-extrabold text-lg tracking-[0.06em] uppercase">
                KINETIX
              </span>
            </Link>
            <p className="text-[0.86rem] leading-relaxed text-[#FCF9EC]/82 max-w-[340px]">
              Platform pembelajaran kimia interaktif berbasis Kegiatan Belajar terstruktur (PBL &amp; Triplet Representation) dan simulasi laboratorium virtual.
            </p>
          </div>

          {/* Kolom 2: Navigasi (Menyesuaikan Route Sebelumnya) */}
          <div>
            <h4 className="font-mono text-[0.82rem] font-bold uppercase tracking-[0.05em] text-[#C9B5E0] mb-3">
              Navigasi
            </h4>
            <ul className="space-y-2 text-[0.86rem]">
              <li>
                <Link
                  href="/modules/kb-1"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Daftar Kegiatan Belajar (KB 1–5)
                </Link>
              </li>
              <li>
                <Link
                  href="/experiments"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Laboratorium Virtual 2D
                </Link>
              </li>
              <li>
                <Link
                  href="/guide"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Panduan Penggunaan &amp; PBL
                </Link>
              </li>
            </ul>
          </div>

          {/* Kolom 3: Akses Pengguna (Menyesuaikan Route Sebelumnya) */}
          <div>
            <h4 className="font-mono text-[0.82rem] font-bold uppercase tracking-[0.05em] text-[#C9B5E0] mb-3">
              Akses Pengguna
            </h4>
            <ul className="space-y-2 text-[0.86rem]">
              <li>
                <Link
                  href="/login"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Login / Daftar Akun
                </Link>
              </li>
              <li>
                <Link
                  href="/student/dashboard"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Dashboard &amp; Capaian Siswa
                </Link>
              </li>
              <li>
                <Link
                  href="/student/grades"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Rapor Nilai &amp; Evaluasi KB
                </Link>
              </li>
              <li>
                <Link
                  href="/teacher/dashboard"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Portal Guru &amp; Editor Modul
                </Link>
              </li>
              <li>
                <Link
                  href="/glosarium"
                  className="text-[#FCF9EC]/80 hover:text-[#C9B5E0] hover:opacity-100 transition-colors"
                >
                  Glosarium
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Palette Info */}
        <div className="pt-5 flex flex-wrap items-center justify-between gap-4 font-mono text-[0.78rem] text-[#FCF9EC]/75">
          <span>&copy; 2026 KINETIX Platform. Hak Cipta Dilindungi.</span>
          <span>Palet: #00105B • #6061B6 • #C9B5E0 • #FCF9EC</span>
        </div>
      </div>
    </footer>
  );
}