'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import GradeRecapTable from '@/components/teacher/GradeRecapTable';
import { Shield, FileSpreadsheet, RotateCcw } from 'lucide-react';
import guruImg from '@/components/picture/guru.png'

export default function TeacherDashboardPage() {
  const { user } = useAuth();
  const { resetToDefault } = useData();

  return (
    <div className="space-y-8 max-w-[1200px] mx-auto pb-12 text-[#00105B]">
      {/* Teacher Welcome Header */}
      <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-6 sm:p-8 shadow-[5px_5px_0px_#00105B]">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#C9B5E0] border-[1.5px] border-[#00105B] flex items-center justify-center overflow-hidden shadow-[3px_3px_0px_#00105B]">
              <img
                src={guruImg.src}
                alt="Foto Guru"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 bg-[#00105B] text-[#FCF9EC] px-2.5 py-0.5 text-xs font-mono font-bold uppercase tracking-wider mb-1.5">
                <Shield className="w-3.5 h-3.5 text-[#C9B5E0]" />
                Panel Kendali Pendidik (Teacher Dashboard)
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold uppercase tracking-tight text-[#00105B]">
                {user?.role === 'TEACHER' ? user.name : 'Friska Farah Faridah'}
              </h1>
              <p className="text-xs font-mono text-[#00105B]/75">
                Guru Pengampu Kimia
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (
                  confirm(
                    'Kembalikan seluruh modul dan data demo siswa ke pengaturan default bawaan pabrik?'
                  )
                ) {
                  resetToDefault();
                }
              }}
              className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] border-[1.5px] border-[#00105B] text-xs font-mono font-bold py-2 px-3.5 flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Reset data demo"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#6061B6]" />
              Reset Data Demo
            </button>
          </div>
        </div>
      </div>

      {/* Section Header: Monitoring & Rekap Nilai Siswa */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 pb-3 border-b-[1.5px] border-[#00105B]">
          <FileSpreadsheet className="w-5 h-5 text-[#6061B6]" />
          <h2 className="font-mono text-sm sm:text-base font-extrabold uppercase tracking-wider text-[#00105B]">
            Monitoring &amp; Rekap Nilai Siswa
          </h2>
        </div>

        <GradeRecapTable />
      </div>
    </div>
  );
}