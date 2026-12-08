'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useData } from '@/context/DataContext';
import { useAuth } from '@/context/AuthContext';
import {
  FileText,
  Lock,
  ChevronRight,
  Check,
  Plus,
  Trash2,
  Edit3,
} from 'lucide-react';
import AtomBohrAnimation from '@/components/kinetics/AtomBohrAnimation';
import { SimulationType } from '@/lib/types';

export default function ModulesPage() {
  const { lessons, results, addLesson, deleteLesson } = useData();
  const { user } = useAuth();
  const isTeacher = user?.role === 'TEACHER';

  // Modal tambah KB baru (Guru)
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newDuration, setNewDuration] = useState('90 Menit');
  const [newSimType, setNewSimType] = useState<SimulationType>('COLLISION_THEORY');

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    await addLesson({
      title: newTitle,
      subtitle: newSubtitle || 'Eksplorasi Konsep Kimia',
      description: newDesc || 'Pelajari konsep kinetika kimia melalui investigasi terstruktur.',
      duration: newDuration,
      simulationType: newSimType,
    });

    setNewTitle('');
    setNewSubtitle('');
    setNewDesc('');
    setShowAddModal(false);
  };

  const handleDeleteLesson = async (lessonId: string, title: string) => {
    if (confirm(`Yakin ingin menghapus ${title}? Seluruh data tab dan kuis modul ini akan dihapus.`)) {
      await deleteLesson(lessonId);
    }
  };

  return (
    <div className="space-y-8 max-w-[1200px] mx-auto pb-12 text-[#00105B]">
      {/* 1. TOP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2 pb-5 border-b-[1.5px] border-[#00105B]">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <AtomBohrAnimation size={22} color="#6061B6" electronColor="#00105B" />
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6061B6] font-extrabold">
              KNOWLEDGE BASE
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00105B] flex items-center gap-3">
            <span className="text-[#00105B]">Learning Activities</span>
            <span className="text-base sm:text-lg font-mono bg-[#C9B5E0] text-[#00105B] border-[1.5px] border-[#00105B] px-2.5 py-0.5 font-extrabold">
              {String(lessons.length).padStart(2, '0')}
            </span>
          </h1>
        </div>

        {/* Status Indicators & Teacher Action */}
        <div className="flex flex-wrap items-center gap-5 text-xs font-mono">
          <div className="flex items-center gap-2 text-[#00105B] font-bold">
            <span className="w-2.5 h-2.5 bg-[#6061B6] border border-[#00105B] inline-block" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-2 text-[#00105B]/60 font-semibold">
            <span className="w-2.5 h-2.5 bg-[#C9B5E0]/50 border border-[#00105B]/45 inline-block" />
            <span>Locked</span>
          </div>

          {isTeacher && (
            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-3.5 py-2 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Tambah KB</span>
            </button>
          )}
        </div>
      </div>

      {/* 2. GRID OF KB CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {lessons.map((lesson, idx) => {
          const studentRes = user
            ? results.find((r) => r.studentId === user.id && r.lessonId === lesson.id)
            : undefined;
          const stages = studentRes?.stagesCompleted || [];

          const isPrevCompleted =
            idx === 0 ||
            results.some(
              (r) =>
                r.studentId === user?.id &&
                r.lessonId === lessons[idx - 1]?.id &&
                (r.stagesCompleted?.includes('POST_TEST') ||
                  r.stagesCompleted?.includes('EVALUATION' as any))
            );
          const isLocked = !isTeacher && idx > 0 && !isPrevCompleted;

          const isCompleted =
            stages.includes('POST_TEST') ||
            stages.includes('EVALUATION' as any) ||
            (studentRes?.postTestScore ?? 0) >= 70;
          const isInProgress = !isLocked && !isCompleted && stages.length > 0;

          const tabCount = lesson.tabs?.length || 3;
          let progressPercent = 0;
          if (isCompleted) {
            progressPercent = 100;
          } else if (stages.includes('DISCUSSION' as any) || stages.includes('SIMULATION')) {
            progressPercent = 68;
          } else if (
            stages.includes('ORIENTATION') ||
            stages.includes('MATERIAL' as any) ||
            stages.length > 0
          ) {
            progressPercent = 35;
          }

          const kbCode = `KB-${String(lesson.orderNumber).padStart(2, '0')}`;
          const watermarkNumber = String(lesson.orderNumber).padStart(2, '0');

          return (
            <div
              key={lesson.id}
              className={`group relative bg-[#FCF9EC] border-[1.5px] transition-all duration-150 flex flex-col justify-between p-6 sm:p-7 overflow-hidden ${isLocked
                  ? 'border-[#00105B]/35 bg-[#C9B5E0]/15 opacity-75 cursor-not-allowed'
                  : 'border-[#00105B] hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[5px_5px_0px_#00105B]'
                }`}
            >
              {/* Watermark Large Number in background */}
              <div className="absolute right-4 bottom-2 text-7xl sm:text-8xl font-mono font-extrabold text-[#6061B6]/[0.10] select-none pointer-events-none group-hover:text-[#6061B6]/[0.18] transition-colors">
                {watermarkNumber}
              </div>

              {/* Main Card Content */}
              <div className="space-y-4 relative z-10">
                {/* Top Row: KB-01 badge & Status Icon */}
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-xs font-extrabold tracking-wider border border-[#00105B] px-2.5 py-0.5 ${isLocked
                        ? 'bg-[#FCF9EC] text-[#00105B]/60 border-[#00105B]/40'
                        : 'bg-[#C9B5E0] text-[#00105B]'
                      }`}
                  >
                    {kbCode}
                  </span>

                  {isCompleted ? (
                    <div className="w-6 h-6 bg-[#00105B] text-[#FCF9EC] border border-[#00105B] flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  ) : isLocked ? (
                    <Lock className="w-4 h-4 text-[#00105B]/50" />
                  ) : (
                    <ChevronRight className="w-5 h-5 text-[#6061B6] group-hover:text-[#00105B] group-hover:translate-x-0.5 transition-all" />
                  )}
                </div>

                {/* Title & Description */}
                <div className="space-y-1.5">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#00105B] tracking-tight">
                    {lesson.title.replace(/^KB \d+: /, '')}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#00105B]/80 leading-relaxed font-sans line-clamp-2">
                    {lesson.subtitle || lesson.description}
                  </p>
                </div>
              </div>

              {/* Bottom Row: Modules count, Status Text, Progress Bar */}
              <div className="pt-6 relative z-10 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-[#00105B]/80 font-semibold">
                    <FileText className="w-3.5 h-3.5 text-[#6061B6]" />
                    <span>{tabCount} modules</span>
                  </div>

                  <span
                    className={`font-extrabold uppercase text-[11px] ${isCompleted
                        ? 'text-[#00105B]'
                        : isLocked
                          ? 'text-[#00105B]/50'
                          : 'text-[#6061B6]'
                      }`}
                  >
                    {isCompleted
                      ? 'Completed'
                      : isLocked
                        ? 'Locked'
                        : isInProgress
                          ? 'In progress'
                          : 'Available'}
                  </span>
                </div>

                {/* Progress Track (Lavender + Indigo) */}
                <div className="w-full h-1.5 bg-[#C9B5E0]/40 border border-[#00105B]/35 overflow-hidden">
                  <div
                    className="h-full bg-[#6061B6] transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Primary Card Click Link */}
                {!isLocked ? (
                  <Link
                    href={`/modules/${lesson.id}`}
                    className="absolute inset-0 z-20"
                    aria-label={`Buka ${lesson.title}`}
                  />
                ) : (
                  <div
                    onClick={() =>
                      alert(`Selesaikan kegiatan belajar sebelumnya untuk membuka ${lesson.title}!`)
                    }
                    className="absolute inset-0 z-20 cursor-not-allowed"
                    title="Kegiatan pembelajaran terkunci"
                  />
                )}

                {/* Teacher Quick Controls */}
                {isTeacher && (
                  <div className="flex items-center justify-end gap-3 pt-2.5 border-t border-[#00105B]/20 relative z-30">
                    <Link
                      href={`/modules/${lesson.id}`}
                      className="text-[11px] font-mono font-bold text-[#6061B6] hover:text-[#00105B] flex items-center gap-1"
                    >
                      <Edit3 className="w-3 h-3" /> Edit Tab
                    </Link>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteLesson(lesson.id, lesson.title);
                      }}
                      className="text-[11px] font-mono font-bold text-[#00105B] hover:text-[#6061B6] flex items-center gap-1 cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Hapus
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. MODAL TAMBAH KB (GURU) */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-[#00105B]/65 flex items-center justify-center p-4">
          <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-6 w-full max-w-lg space-y-4 font-sans text-[#00105B] shadow-[6px_6px_0px_#00105B]">
            <div className="flex items-center justify-between border-b-[1.5px] border-[#00105B] pb-3">
              <h3 className="font-mono text-sm font-extrabold uppercase tracking-wider text-[#00105B]">
                Tambah Kegiatan Pembelajaran (KB Baru)
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-[#00105B] hover:bg-[#C9B5E0] px-2 py-0.5 font-mono text-sm font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateLesson} className="space-y-3 font-mono text-xs">
              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Judul Kegiatan Belajar (KB):</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Termokimia & Hubungan Laju Reaksi"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] focus:bg-[#C9B5E0]/20 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Subjudul / Konsep Inti:</label>
                <input
                  type="text"
                  placeholder="Misal: Energi Pembentukan & Hukum Hess"
                  value={newSubtitle}
                  onChange={(e) => setNewSubtitle(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] focus:bg-[#C9B5E0]/20 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Deskripsi Singkat:</label>
                <textarea
                  rows={2}
                  placeholder="Deskripsi materi dan capaian pembelajaran..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] focus:bg-[#C9B5E0]/20 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[#00105B] font-bold">Estimasi Durasi:</label>
                  <input
                    type="text"
                    value={newDuration}
                    onChange={(e) => setNewDuration(e.target.value)}
                    className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[#00105B] font-bold">Tipe Simulasi Lab:</label>
                  <select
                    value={newSimType}
                    onChange={(e) => setNewSimType(e.target.value as any)}
                    className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none"
                  >
                    <option value="COLLISION_THEORY">Teori Tumbukan</option>
                    <option value="FACTORS_REACTION">Faktor Penentu Laju</option>
                    <option value="ACTIVATION_ENERGY">Energi Aktivasi</option>
                    <option value="RATE_LAW">Hukum Laju Reaksi</option>
                    <option value="INDUSTRIAL_KINETICS">Kinetika Industri</option>
                    <option value="CONCENTRATION_TIME">Konsentrasi vs Waktu</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#00105B]/20">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 bg-[#FCF9EC] border-[1.5px] border-[#00105B] text-[#00105B] hover:bg-[#C9B5E0] font-bold text-xs cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold text-xs cursor-pointer"
                >
                  Simpan &amp; Buat KB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}