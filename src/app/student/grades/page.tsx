'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import { LearningStage, StudentResult } from '@/lib/types';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  LogIn,
  MessageSquare,
  PenLine,
  TrendingUp,
  ArrowRight,
  Brain,
  Shield,
} from 'lucide-react';

const STAGE_LABELS: { key: LearningStage; label: string }[] = [
  { key: 'PRE_TEST', label: 'Pre-Test' },
  { key: 'ORIENTATION', label: 'Materi PBL' },
  { key: 'SIMULATION', label: 'Lab Virtual' },
  { key: 'POST_TEST', label: 'Post-Test' },
  { key: 'REFLECTION', label: 'Refleksi' },
];

type GradeFilter = 'all' | 'graded' | 'completed' | 'pending';

function getNGainBadge(nGain: number): { label: string; tone: string } {
  if (nGain >= 0.7) return { label: 'Tinggi', tone: 'bg-emerald-100 text-emerald-900 border-emerald-700' };
  if (nGain >= 0.3) return { label: 'Sedang', tone: 'bg-[#C9B5E0] text-[#00105B] border-[#00105B]' };
  return { label: 'Rendah', tone: 'bg-amber-100 text-amber-900 border-amber-700' };
}

export default function StudentGradesPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { lessons, results, isLoading: dataLoading } = useData();

  const [filter, setFilter] = useState<GradeFilter>('all');
  const [expandedLessonId, setExpandedLessonId] = useState<string | null>(null);

  const sortedLessons = useMemo(
    () => [...lessons].sort((a, b) => a.orderNumber - b.orderNumber),
    [lessons]
  );

  const studentResults = useMemo(() => {
    if (!user) return [];
    return results.filter((r) => r.studentId === user.id);
  }, [results, user]);

  const resultByLesson = useMemo(() => {
    const map = new Map<string, StudentResult>();
    studentResults.forEach((r) => map.set(r.lessonId, r));
    return map;
  }, [studentResults]);

  const stats = useMemo(() => {
    const totalKb = sortedLessons.length;
    const completedPost = studentResults.filter((r) => r.stagesCompleted?.includes('POST_TEST'));
    const completedPre = studentResults.filter((r) => r.stagesCompleted?.includes('PRE_TEST'));
    const teacherGraded = studentResults.filter((r) => r.teacherScore !== undefined);

    const avgPre =
      completedPre.length > 0
        ? Math.round(completedPre.reduce((sum, r) => sum + (r.preTestScore ?? 0), 0) / completedPre.length)
        : 0;

    const avgPost =
      completedPost.length > 0
        ? Math.round(
            completedPost.reduce((sum, r) => sum + (r.postTestScore ?? r.score ?? 0), 0) /
              completedPost.length
          )
        : 0;

    const avgGain =
      completedPost.length > 0
        ? Math.round(
            (completedPost.reduce((sum, r) => sum + (r.nGain ?? 0), 0) / completedPost.length) * 100
          ) / 100
        : 0;

    const avgTeacher =
      teacherGraded.length > 0
        ? Math.round(
            (teacherGraded.reduce((sum, r) => sum + (r.teacherScore ?? 0), 0) / teacherGraded.length) * 10
          ) / 10
        : null;

    return {
      totalKb,
      completedCount: completedPost.length,
      teacherGradedCount: teacherGraded.length,
      avgPre,
      avgPost,
      avgGain,
      avgTeacher,
    };
  }, [sortedLessons.length, studentResults]);

  const filteredLessons = useMemo(() => {
    return sortedLessons.filter((lesson) => {
      const res = resultByLesson.get(lesson.id);
      const isCompleted = Boolean(res?.stagesCompleted?.includes('POST_TEST'));
      const isTeacherGraded = res?.teacherScore !== undefined || Boolean(res?.teacherFeedback);

      if (filter === 'graded') return isTeacherGraded;
      if (filter === 'completed') return isCompleted;
      if (filter === 'pending') return !isCompleted;
      return true;
    });
  }, [sortedLessons, resultByLesson, filter]);

  if (authLoading || dataLoading) {
    return (
      <div className="max-w-[1200px] mx-auto py-16 text-center font-mono text-sm text-[#00105B]">
        Memuat rekap nilai pembelajaran...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-xl mx-auto py-12">
        <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-8 space-y-4 kinetix-shadow text-center">
          <span className="inline-block font-mono text-xs font-bold uppercase tracking-wider bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-3 py-1">
            Akses Terbatas
          </span>
          <h1 className="text-2xl font-extrabold text-[#00105B]">
            Masuk Terlebih Dahulu untuk Melihat Nilai
          </h1>
          <p className="text-sm text-[#00105B]/75">
            Halaman rapor nilai menampilkan hasil Pre-Test, Post-Test, N-Gain, serta penilaian dan catatan langsung dari guru untuk akun siswa Anda.
          </p>
          <div className="pt-2">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition-colors"
            >
              <LogIn className="w-4 h-4" />
              Masuk ke Akun Siswa
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-[1200px] mx-auto space-y-8 pb-12 text-[#00105B]">
      {/* 1. HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pt-2 pb-5 border-b-[1.5px] border-[#00105B]">
        <div className="space-y-1.5">
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-[#6061B6] font-extrabold block">
            RAPOR &amp; CAPAIAN PEMBELAJARAN
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00105B]">
            Nilai Hasil Pengerjaan KB
          </h1>
          <p className="text-xs sm:text-sm font-mono text-[#00105B]/75">
            {user.name} • {user.school || 'SMA Negeri'} • {user.email}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
          <Link
            href="/student/dashboard"
            className="px-4 py-2 bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] border-[1.5px] border-[#00105B] font-bold uppercase tracking-wider transition-colors"
          >
            Dashboard Siswa
          </Link>
          <Link
            href="/modules"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold uppercase tracking-wider transition-colors"
          >
            <BookOpen className="w-3.5 h-3.5" />
            Buka Kegiatan Belajar
          </Link>
        </div>
      </div>

      {/* Info banner if logged in as Teacher */}
      {user.role === 'TEACHER' && (
        <div className="bg-[#C9B5E0]/35 border-[1.5px] border-[#00105B] p-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-mono text-[#00105B]">
            <Shield className="w-4 h-4 text-[#6061B6] shrink-0" />
            <span>
              Anda sedang login sebagai <strong>Guru</strong>. Untuk menilai dan memberi catatan pada hasil siswa, gunakan Panel Guru.
            </span>
          </div>
          <Link
            href="/teacher/dashboard"
            className="px-3.5 py-1.5 bg-[#00105B] text-[#FCF9EC] font-mono text-xs font-bold uppercase tracking-wider hover:bg-[#6061B6] transition-colors"
          >
            Buka Panel Guru →
          </Link>
        </div>
      )}

      {/* 2. SUMMARY TELEMETRY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-4 kinetix-shadow-sm space-y-1.5">
          <div className="font-mono text-[11px] font-bold uppercase text-[#00105B]/70">
            Ketuntasan Modul
          </div>
          <div className="text-3xl font-mono font-extrabold text-[#00105B]">
            {stats.completedCount}{' '}
            <span className="text-sm font-normal text-[#00105B]/60">/ {stats.totalKb} KB</span>
          </div>
          <div className="w-full h-2 bg-[#C9B5E0]/40 border border-[#00105B]">
            <div
              className="h-full bg-[#6061B6] transition-all"
              style={{
                width: `${stats.totalKb > 0 ? Math.round((stats.completedCount / stats.totalKb) * 100) : 0}%`,
              }}
            />
          </div>
        </div>

        <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-4 kinetix-shadow-sm space-y-1">
          <div className="font-mono text-[11px] font-bold uppercase text-[#00105B]/70">
            Rata-Rata Pre &rarr; Post
          </div>
          <div className="text-2xl font-mono font-extrabold text-[#00105B]">
            {stats.avgPre}% <span className="text-[#6061B6]">&rarr;</span> {stats.avgPost}%
          </div>
          <p className="text-[11px] font-mono text-[#00105B]/75">
            {stats.completedCount === 0
              ? 'Belum ada Post-Test selesai'
              : stats.avgPost >= 75
              ? 'Memenuhi KKM (75)'
              : 'Perlu penguatan di bawah KKM (75)'}
          </p>
        </div>

        <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-4 kinetix-shadow-sm space-y-1">
          <div className="font-mono text-[11px] font-bold uppercase text-[#00105B]/70 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-[#6061B6]" />
            Rata-Rata N-Gain
          </div>
          <div className="text-3xl font-mono font-extrabold text-[#6061B6]">{stats.avgGain}</div>
          <p className="text-[11px] font-mono text-[#00105B]/75">
            Efektivitas peningkatan pemahaman
          </p>
        </div>

        <div className="bg-[#C9B5E0]/35 border-[1.5px] border-[#00105B] p-4 kinetix-shadow-sm space-y-1">
          <div className="font-mono text-[11px] font-bold uppercase text-[#00105B] flex items-center gap-1">
            <Award className="w-3.5 h-3.5 text-[#00105B]" />
            Rata-Rata Nilai Guru
          </div>
          <div className="text-3xl font-mono font-extrabold text-[#00105B]">
            {stats.avgTeacher !== null ? (
              <>
                {stats.avgTeacher}{' '}
                <span className="text-sm font-normal text-[#00105B]/70">/ 100</span>
              </>
            ) : (
              <span className="text-xl text-[#00105B]/55">Belum Dinilai</span>
            )}
          </div>
          <p className="text-[11px] font-mono text-[#00105B]/75">
            {stats.teacherGradedCount} dari {stats.totalKb} KB telah dinilai guru
          </p>
        </div>
      </div>

      {/* 3. FILTER BAR */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          {(
            [
              { id: 'all', label: `Semua KB (${sortedLessons.length})` },
              { id: 'graded', label: 'Sudah Dinilai Guru' },
              { id: 'completed', label: 'Post-Test Selesai' },
              { id: 'pending', label: 'Belum Tuntas' },
            ] as { id: GradeFilter; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`px-3 py-1.5 border-[1.5px] border-[#00105B] font-bold transition-colors cursor-pointer ${
                filter === item.id
                  ? 'bg-[#00105B] text-[#FCF9EC]'
                  : 'bg-[#FCF9EC] text-[#00105B] hover:bg-[#C9B5E0]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="font-mono text-xs text-[#00105B]/70">
          Menampilkan {filteredLessons.length} Kegiatan Belajar
        </span>
      </div>

      {/* 4. PER-KB GRADE LIST */}
      {filteredLessons.length === 0 ? (
        <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-8 text-center font-mono text-xs text-[#00105B]/70">
          Tidak ada Kegiatan Belajar yang sesuai dengan filter yang dipilih.
        </div>
      ) : (
        <div className="space-y-5">
          {filteredLessons.map((lesson) => {
            const res = resultByLesson.get(lesson.id);
            const stages = res?.stagesCompleted || [];
            const hasPre = stages.includes('PRE_TEST');
            const hasPost = stages.includes('POST_TEST');
            const hasTeacherScore = res?.teacherScore !== undefined;
            const hasTeacherFeedback = Boolean(res?.teacherFeedback);
            const hasEssay = Boolean(res?.paragraphAnswers && Object.keys(res.paragraphAnswers).length > 0);
            const hasReflection = Boolean(res?.reflectionAnswers && Object.keys(res.reflectionAnswers).length > 0);
            const isExpanded = expandedLessonId === lesson.id;
            const nGainInfo = getNGainBadge(res?.nGain ?? 0);

            return (
              <div
                key={lesson.id}
                className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] kinetix-shadow-sm overflow-hidden"
              >
                {/* Card Header */}
                <div className="bg-[#00105B] text-[#FCF9EC] px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs font-extrabold bg-[#C9B5E0] text-[#00105B] px-2.5 py-0.5">
                      KB-{String(lesson.orderNumber).padStart(2, '0')}
                    </span>
                    <h2 className="text-base sm:text-lg font-bold tracking-tight">
                      {lesson.title.replace(/^KB \d+:\s*/i, '')}
                    </h2>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                    {hasTeacherScore && (
                      <span className="bg-[#C9B5E0] text-[#00105B] px-2.5 py-0.5 font-bold">
                        Dinilai Guru
                      </span>
                    )}
                    {hasPost ? (
                      <span className="bg-emerald-400 text-[#00105B] px-2.5 py-0.5 font-bold inline-flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Evaluasi Selesai
                      </span>
                    ) : stages.length > 0 ? (
                      <span className="bg-amber-300 text-[#00105B] px-2.5 py-0.5 font-bold inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" /> Sedang Berlangsung
                      </span>
                    ) : (
                      <span className="bg-[#FCF9EC]/15 text-[#FCF9EC]/85 border border-[#FCF9EC]/30 px-2.5 py-0.5">
                        Belum Dikerjakan
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 space-y-4">
                  {/* 4 Metric Boxes */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono">
                    <div className="border border-[#00105B]/30 bg-white/60 p-3">
                      <span className="block text-[10px] font-bold uppercase text-[#00105B]/65">
                        Nilai Pre-Test
                      </span>
                      <span className="text-xl font-extrabold text-[#00105B]">
                        {hasPre ? `${res?.preTestScore ?? 0}%` : '—'}
                      </span>
                    </div>

                    <div className="border border-[#00105B]/30 bg-white/60 p-3">
                      <span className="block text-[10px] font-bold uppercase text-[#00105B]/65">
                        Nilai Post-Test
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-[#00105B]">
                          {hasPost ? `${res?.postTestScore ?? res?.score ?? 0}%` : '—'}
                        </span>
                        {hasPost && (
                          <span
                            className={`text-[10px] px-1.5 py-0.5 border font-bold ${
                              (res?.postTestScore ?? res?.score ?? 0) >= 75
                                ? 'bg-emerald-100 text-emerald-900 border-emerald-700'
                                : 'bg-rose-100 text-rose-900 border-rose-700'
                            }`}
                          >
                            {(res?.postTestScore ?? res?.score ?? 0) >= 75 ? 'Tuntas' : 'Remedial'}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="border border-[#00105B]/30 bg-white/60 p-3">
                      <span className="block text-[10px] font-bold uppercase text-[#00105B]/65">
                        Skor N-Gain
                      </span>
                      <div className="flex items-baseline gap-2">
                        <span className="text-xl font-extrabold text-[#6061B6]">
                          {hasPost ? res?.nGain ?? 0 : '—'}
                        </span>
                        {hasPost && (
                          <span className={`text-[10px] px-1.5 py-0.5 border font-bold ${nGainInfo.tone}`}>
                            {nGainInfo.label}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="border-[1.5px] border-[#00105B] bg-[#C9B5E0]/35 p-3">
                      <span className="block text-[10px] font-bold uppercase text-[#00105B]">
                        Nilai dari Guru
                      </span>
                      <span className="text-xl font-extrabold text-[#00105B]">
                        {hasTeacherScore ? `${res?.teacherScore} / 100` : 'Menunggu'}
                      </span>
                    </div>
                  </div>

                  {/* Learning Stage Progress Pills */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <span className="font-mono text-[11px] font-bold text-[#00105B]/70 mr-1">
                      Tahapan:
                    </span>
                    {STAGE_LABELS.map((st) => {
                      const done = stages.includes(st.key);
                      return (
                        <span
                          key={st.key}
                          className={`font-mono text-[11px] px-2 py-0.5 border ${
                            done
                              ? 'bg-[#6061B6] text-[#FCF9EC] border-[#00105B] font-bold'
                              : 'bg-white/40 text-[#00105B]/45 border-[#00105B]/25'
                          }`}
                        >
                          {done ? '✓ ' : ''}
                          {st.label}
                        </span>
                      );
                    })}
                    {hasEssay && (
                      <span className="font-mono text-[11px] px-2 py-0.5 border border-[#00105B] bg-[#C9B5E0]/50 text-[#00105B] font-bold inline-flex items-center gap-1">
                        <PenLine className="w-3 h-3" /> Esai Terkirim
                      </span>
                    )}
                  </div>

                  {/* Teacher Feedback & System Feedback */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="border-[1.5px] border-[#00105B] bg-[#C9B5E0]/20 p-3.5 space-y-1">
                      <div className="font-mono text-[11px] font-bold uppercase text-[#00105B] flex items-center gap-1.5">
                        <MessageSquare className="w-3.5 h-3.5 text-[#6061B6]" />
                        Catatan &amp; Evaluasi Guru
                      </div>
                      {hasTeacherFeedback ? (
                        <p className="text-xs sm:text-sm text-[#00105B] leading-relaxed">
                          &ldquo;{res?.teacherFeedback}&rdquo;
                        </p>
                      ) : (
                        <p className="text-xs font-mono text-[#00105B]/55 italic">
                          Guru belum menambahkan catatan khusus untuk KB ini.
                        </p>
                      )}
                    </div>

                    <div className="border border-[#00105B]/35 bg-white/60 p-3.5 space-y-1">
                      <div className="font-mono text-[11px] font-bold uppercase text-[#00105B]/75 flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#6061B6]" />
                        Ringkasan Evaluasi Sistem
                      </div>
                      <p className="text-xs sm:text-sm text-[#00105B]/85 leading-relaxed">
                        {res?.feedback || 'Belum ada riwayat pengerjaan pada KB ini.'}
                      </p>
                    </div>
                  </div>

                  {/* Expandable Student Essay & Reflection Answers + Action Link */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#00105B]/20">
                    {(hasEssay || hasReflection) ? (
                      <button
                        type="button"
                        onClick={() => setExpandedLessonId(isExpanded ? null : lesson.id)}
                        className="font-mono text-xs font-bold text-[#6061B6] hover:text-[#00105B] inline-flex items-center gap-1 cursor-pointer"
                      >
                        {isExpanded ? (
                          <>
                            <ChevronUp className="w-4 h-4" /> Sembunyikan Jawaban Saya
                          </>
                        ) : (
                          <>
                            <ChevronDown className="w-4 h-4" /> Lihat Jawaban Esai &amp; Refleksi Saya
                          </>
                        )}
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-[#00105B]/55">
                        {res?.updatedAt
                          ? `Terakhir diperbarui: ${new Date(res.updatedAt).toLocaleString('id-ID')}`
                          : 'Belum ada aktivitas tersimpan'}
                      </span>
                    )}

                    <Link
                      href={`/modules/${lesson.id}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-[#FCF9EC] hover:bg-[#6061B6] text-[#00105B] hover:text-[#FCF9EC] border-[1.5px] border-[#00105B] font-mono text-xs font-bold uppercase transition-colors"
                    >
                      {hasPost ? 'Tinjau Modul KB' : 'Kerjakan KB'}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Expanded Answers */}
                  {isExpanded && (
                    <div className="bg-white/75 border border-[#00105B]/30 p-4 space-y-4">
                      {hasEssay && res?.paragraphAnswers && (
                        <div className="space-y-2">
                          <div className="font-mono text-xs font-bold text-[#00105B] flex items-center gap-1.5">
                            <PenLine className="w-3.5 h-3.5 text-[#6061B6]" />
                            Jawaban Esai Paragraf
                          </div>
                          {Object.entries(res.paragraphAnswers).map(([bId, ans], idx) => {
                            const block = lesson.contentBlocks.find((b) => b.id === bId);
                            return (
                              <div key={bId} className="border-l-2 border-[#6061B6] pl-3 text-xs space-y-1">
                                {block && (
                                  <div className="font-mono font-bold text-[#00105B]/80">
                                    Soal {idx + 1}: {block.content}
                                  </div>
                                )}
                                <p className="text-[#00105B] italic">&ldquo;{ans}&rdquo;</p>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {hasReflection && res?.reflectionAnswers && (
                        <div className="space-y-2">
                          <div className="font-mono text-xs font-bold text-[#00105B] flex items-center gap-1.5">
                            <Brain className="w-3.5 h-3.5 text-[#6061B6]" />
                            Jurnal Refleksi Metakognitif
                          </div>
                          {Object.entries(res.reflectionAnswers).map(([idx, ans]) => (
                            <div key={idx} className="border-l-2 border-[#00105B] pl-3 text-xs space-y-0.5">
                              <div className="font-mono font-bold text-[#00105B]/80">
                                Refleksi {Number(idx) + 1}
                              </div>
                              <p className="text-[#00105B] italic">&ldquo;{ans}&rdquo;</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
