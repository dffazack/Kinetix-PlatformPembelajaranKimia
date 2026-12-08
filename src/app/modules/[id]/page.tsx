'use client';

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useData } from '@/context/DataContext';
import ContentBlockRenderer from '@/components/modules/ContentBlockRenderer';
import EvaluationQuiz from '@/components/evaluation/EvaluationQuiz';
import {
  ChevronRight,
  Check,
  Lock,
  Play,
  FlaskConical,
  MessageSquare,
  Send,
  Plus,
  Trash2,
  Edit3,
  ArrowRight,
  ArrowUp,
  ArrowDown,
  Settings,
  ClipboardList,
} from 'lucide-react';
import { getYouTubeEmbedUrl } from '@/lib/utils';
import {
  ContentBlock,
  ContentBlockType,
  LessonTab,
  Question,
  QuestionTestType,
  SimulationType,
} from '@/lib/types';

export default function LessonDetailPage() {
  const params = useParams();
  const { user } = useAuth();
  const isTeacher = user?.role === 'TEACHER';

  const {
    getLesson,
    updateLesson,
    getLessonTabs,
    addLessonTab,
    updateLessonTab,
    deleteLessonTab,
    addContentBlock,
    updateContentBlock,
    deleteContentBlock,
    moveContentBlock,
    getQuestionsForLesson,
    saveQuestion,
    deleteQuestion,
    completePblOrientation,
    completeSimulation,
    getStudentResultForLesson,
    getDiscussionsForLesson,
    addDiscussionMessage,
  } = useData();

  const lessonId = params.id as string;
  const lesson = getLesson(lessonId);

  // Tab & discussion state (kosong di awal agar otomatis memilih tabs[0] sesuai orderIndex terkecil)
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [completedCustomTabIds, setCompletedCustomTabIds] = useState<string[]>([]);
  const [newDiscussionText, setNewDiscussionText] = useState('');

  // Teacher modal: Edit KB metadata & main video
  const [showEditKbModal, setShowEditKbModal] = useState(false);
  const [kbTitle, setKbTitle] = useState('');
  const [kbSubtitle, setKbSubtitle] = useState('');
  const [kbDesc, setKbDesc] = useState('');
  const [kbDuration, setKbDuration] = useState('');
  const [kbVideoUrl, setKbVideoUrl] = useState('');
  const [kbPblProblem, setKbPblProblem] = useState('');
  const [kbHasSim, setKbHasSim] = useState(true);
  const [kbSimType, setKbSimType] = useState<SimulationType>('COLLISION_THEORY');

  // Teacher modal: Add / Edit Tab (dengan opsi urutan)
  const [showTabModal, setShowTabModal] = useState(false);
  const [editingTab, setEditingTab] = useState<LessonTab | null>(null);
  const [tabTitleInput, setTabTitleInput] = useState('');
  const [tabSubtitleInput, setTabSubtitleInput] = useState('');
  const [tabOrderInput, setTabOrderInput] = useState<number>(1);

  // Teacher modal: Add / Edit Content Block
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [editingBlock, setEditingBlock] = useState<ContentBlock | null>(null);
  const [blockTargetTabId, setBlockTargetTabId] = useState<string | undefined>(undefined);
  const [blockType, setBlockType] = useState<ContentBlockType>('text');
  const [blockContent, setBlockContent] = useState('');
  const [blockCaption, setBlockCaption] = useState('');
  const [blockVariant, setBlockVariant] = useState<'info' | 'warning' | 'tip' | 'formula'>('info');
  const [blockCorrectAnswer, setBlockCorrectAnswer] = useState('');
  const [blockHint, setBlockHint] = useState('');
  const [blockExpType, setBlockExpType] = useState<string>('COLLISION_THEORY');
  const [blockBtnLabel, setBlockBtnLabel] = useState('Buka Simulasi Eksperimen');

  // Teacher Question Bank editor state
  const [showQuestionManager, setShowQuestionManager] = useState(false);
  const [questionFilter, setQuestionFilter] = useState<'ALL' | QuestionTestType>('ALL');
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [qTestType, setQTestType] = useState<QuestionTestType>('POST_TEST');
  const [qText, setQText] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState('A');
  const [qExplanation, setQExplanation] = useState('');

  // Urutkan tab berdasarkan orderIndex agar kustomisasi urutan tab selalu konsisten
  const tabs = lesson
    ? [...getLessonTabs(lesson)].sort((a, b) => (a.orderIndex ?? 999) - (b.orderIndex ?? 999))
    : [];

  const activeTab = tabs.find((t) => t.id === activeTabId) || tabs[0];
  const activeTabIndex = tabs.findIndex((t) => t.id === activeTab?.id);

  // Blok aktif di tab saat ini
  const currentTabBlocks = !lesson || !activeTab
    ? []
    : activeTab.type === 'MATERIAL'
      ? activeTab.contentBlocks && activeTab.contentBlocks.length > 0
        ? activeTab.contentBlocks
        : lesson.contentBlocks
      : activeTab.contentBlocks || [];

  const hasDiagnosticBlock = currentTabBlocks.some((b) => b.type === 'diagnostic_test');
  const hasEvaluationBlock = currentTabBlocks.some((b) => b.type === 'evaluation_test');
  const hasEmbeddedTestBlock = hasDiagnosticBlock || hasEvaluationBlock;

  // Sinkronkan tipe bank soal saat berpindah ke tab yang memiliki blok Tes Diagnostik / Tes Evaluasi
  useEffect(() => {
    if (hasDiagnosticBlock) {
      setQTestType('PRE_TEST');
      setQuestionFilter('PRE_TEST');
    } else if (hasEvaluationBlock || activeTab?.type === 'EVALUATION') {
      setQTestType('POST_TEST');
      setQuestionFilter('POST_TEST');
    }
  }, [activeTab?.id, activeTab?.type, hasDiagnosticBlock, hasEvaluationBlock]);

  if (!lesson || !activeTab) {
    return (
      <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-12 text-center space-y-4 font-mono max-w-xl mx-auto my-8">
        <div className="text-4xl">🧪</div>
        <h2 className="text-2xl font-bold text-[#00105B]">Kegiatan Belajar Tidak Ditemukan</h2>
        <p className="text-sm text-[#00105B]/75">
          Modul dengan ID tersebut tidak ditemukan atau telah dihapus.
        </p>
        <Link
          href="/modules"
          className="inline-block bg-[#6061B6] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-5 py-2.5 text-xs font-bold uppercase"
        >
          Kembali ke Daftar Kegiatan Belajar
        </Link>
      </div>
    );
  }

  const studentResult = user ? getStudentResultForLesson(user.id, lessonId) : undefined;
  const stages = studentResult?.stagesCompleted || [];

  const isPreTestDone =
    stages.includes('PRE_TEST' as any) ||
    (studentResult?.preTestScore !== undefined && studentResult?.preTestScore !== null);
  const isMaterialDone = stages.includes('ORIENTATION') || stages.includes('MATERIAL' as any);
  const isDiscussionDone = stages.includes('DISCUSSION' as any) || isMaterialDone;
  const isEvaluationDone =
    stages.includes('POST_TEST') ||
    stages.includes('EVALUATION' as any) ||
    (studentResult?.postTestScore ?? 0) >= 70;

  const hasMaterialTab = tabs.some((t) => t.type === 'MATERIAL');
  const hasDiscussionTab = tabs.some((t) => t.type === 'DISCUSSION');

  const isTabCompleted = (tab: LessonTab) => {
    if (tab.type === 'MATERIAL') return isMaterialDone;
    if (tab.type === 'DISCUSSION') return isDiscussionDone && stages.includes('DISCUSSION' as any);
    if (tab.type === 'EVALUATION') return isEvaluationDone;
    if (tab.type === 'CUSTOM') {
      const blocks = tab.contentBlocks || [];
      if (blocks.some((b) => b.type === 'diagnostic_test')) {
        return isPreTestDone || completedCustomTabIds.includes(tab.id);
      }
      if (blocks.some((b) => b.type === 'evaluation_test')) {
        return isEvaluationDone || completedCustomTabIds.includes(tab.id);
      }
      return completedCustomTabIds.includes(tab.id);
    }
    return false;
  };

  const isTabUnlocked = (tab: LessonTab, index: number) => {
    if (isTeacher || index === 0) return true;

    const prevTab = tabs[index - 1];
    if (prevTab && prevTab.type === 'CUSTOM' && !isTabCompleted(prevTab)) {
      return false;
    }

    if (tab.type === 'DISCUSSION') return !hasMaterialTab || isMaterialDone;
    if (tab.type === 'EVALUATION') {
      return (!hasMaterialTab && !hasDiscussionTab) || isDiscussionDone;
    }
    if (tab.type === 'CUSTOM') {
      return prevTab ? isTabCompleted(prevTab) : true;
    }
    return true;
  };

  let progressVal = 0;
  if (isEvaluationDone) progressVal = 100;
  else if (isDiscussionDone) progressVal = 68;
  else if (isMaterialDone) progressVal = 35;
  else if (isPreTestDone) progressVal = 15;

  const discussions = getDiscussionsForLesson(lessonId);
  const kbCode = `KB-${String(lesson.orderNumber).padStart(2, '0')}`;
  const lessonQuestions = getQuestionsForLesson(lesson.id);

  const handleCompleteMaterial = async () => {
    if (user) {
      await completePblOrientation(user.id, lessonId);
    }
    const nextTab = tabs[activeTabIndex + 1];
    if (nextTab) setActiveTabId(nextTab.id);
  };

  const handleCompleteDiscussion = async () => {
    if (user) {
      await completeSimulation(user.id, lessonId);
    }
    const nextTab = tabs[activeTabIndex + 1];
    if (nextTab) setActiveTabId(nextTab.id);
  };

  const handleCompleteCustomTab = () => {
    if (!completedCustomTabIds.includes(activeTab.id)) {
      setCompletedCustomTabIds((prev) => [...prev, activeTab.id]);
    }
    const nextTab = tabs[activeTabIndex + 1];
    if (nextTab) setActiveTabId(nextTab.id);
  };

  const handleSendDiscussion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDiscussionText.trim()) return;

    addDiscussionMessage(lessonId, {
      userId: user?.id || 'guest-1',
      userName: user?.name || (isTeacher ? 'Guru Pengampu' : 'Siswa Kinetix'),
      userRole: isTeacher ? 'TEACHER' : 'STUDENT',
      content: newDiscussionText.trim(),
    });

    setNewDiscussionText('');
  };

  // --- Teacher KB Metadata & Main Video Handlers ---
  const openEditKbModal = () => {
    setKbTitle(lesson.title);
    setKbSubtitle(lesson.subtitle);
    setKbDesc(lesson.description);
    setKbDuration(lesson.duration);
    setKbVideoUrl(lesson.videoUrl || '');
    setKbPblProblem(lesson.pblProblem || '');
    setKbHasSim(lesson.hasSimulation !== false);
    setKbSimType(lesson.simulationType);
    setShowEditKbModal(true);
  };

  const handleSaveKbMetadata = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateLesson({
      ...lesson,
      title: kbTitle.trim() || lesson.title,
      subtitle: kbSubtitle.trim() || lesson.subtitle,
      description: kbDesc.trim(),
      duration: kbDuration.trim() || lesson.duration,
      videoUrl: kbVideoUrl.trim() || undefined,
      pblProblem: kbPblProblem.trim() || undefined,
      hasSimulation: kbHasSim,
      simulationType: kbSimType,
    });
    setShowEditKbModal(false);
  };

  const handleRemoveMainVideo = async () => {
    if (confirm('Hapus video YouTube utama pada bagian atas modul ini?')) {
      await updateLesson({
        ...lesson,
        videoUrl: undefined,
      });
    }
  };

  // --- Teacher Tab Modal Handlers (Semua Tab & Opsi Urutan) ---
  const openAddTabModal = () => {
    setEditingTab(null);
    setTabTitleInput('');
    setTabSubtitleInput('');
    setTabOrderInput(tabs.length + 1);
    setShowTabModal(true);
  };

  const openEditTabModal = (tab: LessonTab) => {
    setEditingTab(tab);
    setTabTitleInput(tab.title);
    setTabSubtitleInput(tab.subtitle || '');
    setTabOrderInput(tab.orderIndex || activeTabIndex + 1);
    setShowTabModal(true);
  };

  const handleSaveTab = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tabTitleInput.trim()) return;

    const targetOrder = Math.max(1, Number(tabOrderInput) || tabs.length + 1);

    if (editingTab) {
      await updateLessonTab(lessonId, {
        ...editingTab,
        orderIndex: targetOrder,
        title: tabTitleInput.trim(),
        subtitle: tabSubtitleInput.trim() || undefined,
      });
    } else {
      const newTabId = `tab-custom-${Date.now()}`;
      await addLessonTab(lessonId, {
        id: newTabId,
        orderIndex: targetOrder,
        title: tabTitleInput.trim(),
        subtitle: tabSubtitleInput.trim() || 'Sesi Pembelajaran Tambahan',
        type: 'CUSTOM',
        contentBlocks: [
          {
            id: `b-${Date.now()}`,
            type: 'text',
            content: 'Tuliskan materi pembelajaran atau tambahkan elemen tes untuk tab ini.',
          },
        ],
      });
      setActiveTabId(newTabId);
    }

    setShowTabModal(false);
  };

  const handleDeleteTab = async (tabId: string, title: string) => {
    if (tabs.length <= 1) {
      alert('Minimal harus terdapat 1 tab aktif di dalam Kegiatan Belajar.');
      return;
    }

    if (confirm(`Yakin ingin menghapus tab "${title}"?`)) {
      const fallbackTab = tabs.find((t) => t.id !== tabId);
      await deleteLessonTab(lessonId, tabId);
      if (fallbackTab) {
        setActiveTabId(fallbackTab.id);
      }
    }
  };

  // --- Teacher Content Block Modal Handlers ---
  const openAddBlockModal = (targetTabId?: string) => {
    setEditingBlock(null);
    setBlockTargetTabId(targetTabId);
    setBlockType('text');
    setBlockContent('');
    setBlockCaption('');
    setBlockVariant('info');
    setBlockCorrectAnswer('');
    setBlockHint('');
    setBlockExpType(lesson.simulationType);
    setBlockBtnLabel('Buka Simulasi Eksperimen');
    setShowBlockModal(true);
  };

  const openEditBlockModal = (block: ContentBlock, targetTabId?: string) => {
    setEditingBlock(block);
    setBlockTargetTabId(targetTabId);
    setBlockType(block.type);
    setBlockContent(block.content);
    setBlockCaption(block.metadata?.caption || '');
    setBlockVariant(block.metadata?.variant || 'info');
    setBlockCorrectAnswer(block.metadata?.correctAnswer || '');
    setBlockHint(block.metadata?.hint || '');
    setBlockExpType(block.metadata?.experimentType || lesson.simulationType);
    setBlockBtnLabel(block.metadata?.buttonLabel || 'Buka Simulasi Eksperimen');
    setShowBlockModal(true);
  };

  const handleBlockTypeChange = (nextType: ContentBlockType) => {
    setBlockType(nextType);
    if (
      nextType === 'diagnostic_test' &&
      (!blockContent.trim() || blockContent === 'Tes Evaluasi (Post-Test)')
    ) {
      setBlockContent('Tes Diagnostik (Pre-Test)');
    } else if (
      nextType === 'evaluation_test' &&
      (!blockContent.trim() || blockContent === 'Tes Diagnostik (Pre-Test)')
    ) {
      setBlockContent('Tes Evaluasi (Post-Test)');
    }
  };

  const handleSaveBlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blockContent.trim()) return;

    const metadata: ContentBlock['metadata'] = {};
    if (blockCaption.trim()) metadata.caption = blockCaption.trim();
    if (blockType === 'callout') metadata.variant = blockVariant;
    if (blockType === 'fill_blank') {
      metadata.blankId = editingBlock?.metadata?.blankId || `blank-${Date.now()}`;
      metadata.correctAnswer = blockCorrectAnswer.trim();
      metadata.acceptableAnswers = blockCorrectAnswer.trim() ? [blockCorrectAnswer.trim()] : [];
      if (blockHint.trim()) metadata.hint = blockHint.trim();
    }
    if (blockType === 'experiment_cta') {
      metadata.experimentType = blockExpType;
      metadata.buttonLabel = blockBtnLabel.trim() || 'Buka Laboratorium Virtual';
    }

    const nextBlock: ContentBlock = {
      id: editingBlock ? editingBlock.id : `b-${Date.now()}`,
      type: blockType,
      content: blockContent,
      metadata,
    };

    if (editingBlock) {
      await updateContentBlock(lessonId, nextBlock, blockTargetTabId);
    } else {
      await addContentBlock(lessonId, nextBlock, blockTargetTabId);
    }

    // Jika guru baru saja menambahkan Tes Diagnostik / Tes Evaluasi, buka panel Kelola Bank Soal
    if (blockType === 'diagnostic_test') {
      setQTestType('PRE_TEST');
      setQuestionFilter('PRE_TEST');
      setShowQuestionManager(true);
    } else if (blockType === 'evaluation_test') {
      setQTestType('POST_TEST');
      setQuestionFilter('POST_TEST');
      setShowQuestionManager(true);
    }

    setShowBlockModal(false);
  };

  // --- Teacher Question Bank Handlers ---
  const startNewQuestion = (preferredType?: QuestionTestType) => {
    setEditingQuestion(null);
    if (preferredType) setQTestType(preferredType);
    setQText('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQCorrect('A');
    setQExplanation('');
  };

  const startEditQuestion = (q: Question) => {
    setEditingQuestion(q);
    setQTestType(q.testType || 'POST_TEST');
    setQText(q.questionText);
    const opts = q.options || [];
    setQOptA(opts[0]?.replace(/^A\.\s*/i, '') || '');
    setQOptB(opts[1]?.replace(/^B\.\s*/i, '') || '');
    setQOptC(opts[2]?.replace(/^C\.\s*/i, '') || '');
    setQOptD(opts[3]?.replace(/^D\.\s*/i, '') || '');
    setQCorrect(q.correctAnswer || 'A');
    setQExplanation(q.explanation || '');
  };

  const handleSaveQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!qText.trim()) return;

    const options = [
      `A. ${qOptA.trim()}`,
      `B. ${qOptB.trim()}`,
      `C. ${qOptC.trim()}`,
      `D. ${qOptD.trim()}`,
    ];

    const payload: Question = {
      id: editingQuestion ? editingQuestion.id : `q-${lesson.id}-${Date.now()}`,
      lessonId: lesson.id,
      testType: qTestType,
      category: editingQuestion?.category || (qTestType === 'PRE_TEST' ? 'DIAGNOSTIC' : 'HOTS'),
      type: 'MULTIPLE_CHOICE',
      orderIndex: editingQuestion
        ? editingQuestion.orderIndex
        : lessonQuestions.filter((q) => (q.testType || 'POST_TEST') === qTestType).length + 1,
      questionText: qText.trim(),
      options,
      correctAnswer: qCorrect,
      explanation: qExplanation.trim() || undefined,
    };

    await saveQuestion(payload);
    startNewQuestion(qTestType);
  };

  const renderQuestionManagerPanel = (defaultTestType: QuestionTestType = 'POST_TEST') => {
    if (!isTeacher) return null;
    const preCount = lessonQuestions.filter((q) => q.testType === 'PRE_TEST').length;
    const postCount = lessonQuestions.filter((q) => (q.testType || 'POST_TEST') === 'POST_TEST').length;

    const displayedQuestions = lessonQuestions.filter((q) => {
      if (questionFilter === 'ALL') return true;
      return (q.testType || 'POST_TEST') === questionFilter;
    });

    return (
      <div className="border-[1.5px] border-[#00105B] bg-[#C9B5E0]/20 p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-mono text-xs font-bold text-[#00105B] flex items-center gap-2">
            <ClipboardList className="w-4 h-4 text-[#6061B6]" />
            <span>
              Mode Guru: Kelola Bank Soal {kbCode} (Diagnostik: {preCount} soal • Evaluasi:{' '}
              {postCount} soal)
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!showQuestionManager) {
                setQTestType(defaultTestType);
                setQuestionFilter(defaultTestType);
              }
              setShowQuestionManager((v) => !v);
            }}
            className="px-3 py-1 bg-[#00105B] text-[#FCF9EC] font-mono text-xs font-bold uppercase cursor-pointer hover:bg-[#6061B6] transition-colors"
          >
            {showQuestionManager ? 'Tutup Editor Soal' : 'Edit / Tambah Soal'}
          </button>
        </div>

        {showQuestionManager && (
          <div className="space-y-4 pt-2 border-t border-[#00105B]/30">
            {/* Filter kategori soal */}
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="font-bold text-[#00105B]">Tampilkan:</span>
              <button
                type="button"
                onClick={() => setQuestionFilter('ALL')}
                className={`px-2.5 py-1 border border-[#00105B] font-bold cursor-pointer ${questionFilter === 'ALL'
                    ? 'bg-[#00105B] text-[#FCF9EC]'
                    : 'bg-[#FCF9EC] text-[#00105B]'
                  }`}
              >
                Semua ({lessonQuestions.length})
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuestionFilter('PRE_TEST');
                  setQTestType('PRE_TEST');
                }}
                className={`px-2.5 py-1 border border-[#00105B] font-bold cursor-pointer ${questionFilter === 'PRE_TEST'
                    ? 'bg-[#00105B] text-[#FCF9EC]'
                    : 'bg-[#FCF9EC] text-[#00105B]'
                  }`}
              >
                Tes Diagnostik ({preCount})
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuestionFilter('POST_TEST');
                  setQTestType('POST_TEST');
                }}
                className={`px-2.5 py-1 border border-[#00105B] font-bold cursor-pointer ${questionFilter === 'POST_TEST'
                    ? 'bg-[#00105B] text-[#FCF9EC]'
                    : 'bg-[#FCF9EC] text-[#00105B]'
                  }`}
              >
                Tes Evaluasi ({postCount})
              </button>
            </div>

            {/* Question list */}
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {displayedQuestions.length === 0 ? (
                <p className="text-xs font-mono text-[#00105B]/70 italic">
                  Belum ada soal tersimpan pada kategori ini. Silakan tambahkan soal melalui form di bawah.
                </p>
              ) : (
                displayedQuestions.map((q, idx) => (
                  <div
                    key={q.id}
                    className="bg-[#FCF9EC] border border-[#00105B]/40 p-2.5 flex flex-wrap items-start justify-between gap-2 text-xs"
                  >
                    <div className="space-y-0.5 max-w-2xl">
                      <span className="font-mono text-[10px] font-bold bg-[#C9B5E0] text-[#00105B] px-1.5 py-0.5 mr-2">
                        {q.testType === 'PRE_TEST' ? 'TES DIAGNOSTIK' : 'TES EVALUASI'} #{idx + 1}{' '}
                        (Kunci: {q.correctAnswer})
                      </span>
                      <span className="font-semibold text-[#00105B]">{q.questionText}</span>
                    </div>
                    <div className="flex items-center gap-1.5 font-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => startEditQuestion(q)}
                        className="px-2 py-0.5 border border-[#00105B] bg-white hover:bg-[#C9B5E0] font-bold cursor-pointer"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm('Hapus soal ini?')) deleteQuestion(q.id);
                        }}
                        className="px-2 py-0.5 border border-[#00105B] text-red-700 bg-white hover:bg-red-700 hover:text-white font-bold cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Add / Edit Question Form */}
            <form
              onSubmit={handleSaveQuestion}
              className="bg-[#FCF9EC] border border-[#00105B] p-4 space-y-3 font-mono text-xs"
            >
              <div className="font-bold uppercase text-[#6061B6]">
                {editingQuestion ? 'Edit Soal' : 'Tambah Soal Baru'}
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold mb-1">Kategori Tes:</label>
                  <select
                    value={qTestType}
                    onChange={(e) => setQTestType(e.target.value as QuestionTestType)}
                    className="w-full bg-white border border-[#00105B] p-2"
                  >
                    <option value="PRE_TEST">Tes Diagnostik (PRE_TEST)</option>
                    <option value="POST_TEST">Tes Evaluasi (POST_TEST)</option>
                  </select>
                </div>
                <div>
                  <label className="block font-bold mb-1">Kunci Jawaban:</label>
                  <select
                    value={qCorrect}
                    onChange={(e) => setQCorrect(e.target.value)}
                    className="w-full bg-white border border-[#00105B] p-2"
                  >
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-bold mb-1">Pertanyaan:</label>
                <textarea
                  rows={2}
                  required
                  value={qText}
                  onChange={(e) => setQText(e.target.value)}
                  placeholder="Tuliskan teks soal di sini..."
                  className="w-full bg-white border border-[#00105B] p-2"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  required
                  placeholder="Pilihan A..."
                  value={qOptA}
                  onChange={(e) => setQOptA(e.target.value)}
                  className="bg-white border border-[#00105B] p-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Pilihan B..."
                  value={qOptB}
                  onChange={(e) => setQOptB(e.target.value)}
                  className="bg-white border border-[#00105B] p-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Pilihan C..."
                  value={qOptC}
                  onChange={(e) => setQOptC(e.target.value)}
                  className="bg-white border border-[#00105B] p-2"
                />
                <input
                  type="text"
                  required
                  placeholder="Pilihan D..."
                  value={qOptD}
                  onChange={(e) => setQOptD(e.target.value)}
                  className="bg-white border border-[#00105B] p-2"
                />
              </div>
              <div>
                <label className="block font-bold mb-1">Pembahasan (Opsional):</label>
                <input
                  type="text"
                  placeholder="Penjelasan konsep jawaban benar..."
                  value={qExplanation}
                  onChange={(e) => setQExplanation(e.target.value)}
                  className="w-full bg-white border border-[#00105B] p-2"
                />
              </div>
              <div className="flex justify-end gap-2">
                {editingQuestion && (
                  <button
                    type="button"
                    onClick={() => startNewQuestion(qTestType)}
                    className="px-3 py-1.5 border border-[#00105B] bg-white font-bold cursor-pointer"
                  >
                    Batal Edit
                  </button>
                )}
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#6061B6] text-[#FCF9EC] border border-[#00105B] font-bold uppercase cursor-pointer"
                >
                  {editingQuestion ? 'Simpan Perubahan Soal' : 'Tambah Soal'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  };

  const renderEditableBlocks = (blocks: ContentBlock[], targetTabId?: string) => (
    <div className="space-y-6">
      {blocks.map((block, idx) => (
        <div key={block.id} className="relative space-y-2">
          {isTeacher && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-[#C9B5E0]/30 border border-[#00105B]/40 px-3 py-1.5 font-mono text-[11px] text-[#00105B]">
              <span className="font-bold uppercase">
                Blok #{idx + 1} · {block.type}
              </span>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveContentBlock(lesson.id, block.id, 'up', targetTabId)}
                  className="px-2 py-0.5 bg-[#FCF9EC] border border-[#00105B] hover:bg-[#C9B5E0] disabled:opacity-35 cursor-pointer"
                  title="Pindah ke atas"
                >
                  <ArrowUp className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  disabled={idx === blocks.length - 1}
                  onClick={() => moveContentBlock(lesson.id, block.id, 'down', targetTabId)}
                  className="px-2 py-0.5 bg-[#FCF9EC] border border-[#00105B] hover:bg-[#C9B5E0] disabled:opacity-35 cursor-pointer"
                  title="Pindah ke bawah"
                >
                  <ArrowDown className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={() => openEditBlockModal(block, targetTabId)}
                  className="px-2.5 py-0.5 bg-[#FCF9EC] border border-[#00105B] hover:bg-[#6061B6] hover:text-[#FCF9EC] font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (confirm('Hapus blok konten ini?')) {
                      deleteContentBlock(lesson.id, block.id, targetTabId);
                    }
                  }}
                  className="px-2.5 py-0.5 bg-[#FCF9EC] border border-[#00105B] text-red-700 hover:bg-red-700 hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer transition-colors"
                >
                  <Trash2 className="w-3 h-3" /> Hapus
                </button>
              </div>
            </div>
          )}

          <ContentBlockRenderer block={block} lessonId={lesson.id} />
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-8 max-w-[1200px] mx-auto pb-16">
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 font-mono text-xs text-[#00105B]/70 pt-2">
        <Link href="/modules" className="hover:text-[#6061B6] font-semibold transition-colors">
          Learning Activities
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-[#00105B]/45" />
        <span className="text-[#00105B] font-bold">
          {kbCode} · {lesson.title.replace(/^KB \d+: /, '')}
        </span>
      </nav>

      {/* 2. HEADER BANNER */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block font-mono text-xs font-bold uppercase tracking-[0.06em] bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-2.5 py-0.5">
              KNOWLEDGE BASE {String(lesson.orderNumber).padStart(2, '0')}
            </span>
            {isTeacher && (
              <button
                type="button"
                onClick={openEditKbModal}
                className="inline-flex items-center gap-1 font-mono text-xs font-bold bg-[#FCF9EC] hover:bg-[#6061B6] text-[#00105B] hover:text-[#FCF9EC] border border-[#00105B] px-2.5 py-0.5 cursor-pointer transition-colors"
              >
                <Settings className="w-3 h-3" /> Edit Info &amp; Video KB
              </button>
            )}
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#00105B]">
            {lesson.title.replace(/^KB \d+: /, '')}
          </h1>
          <p className="text-sm sm:text-base text-[#00105B]/80 font-sans leading-relaxed">
            {lesson.description || lesson.subtitle}
          </p>
        </div>

        {/* Telemetry Metrics Box (Navy Accent Card) */}
        <div className="bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] shadow-[4px_4px_0px_#6061B6] p-4 font-mono min-w-[240px] shrink-0 self-start">
          <div className="grid grid-cols-2 divide-x divide-[#FCF9EC]/20 text-center">
            <div className="px-3 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#C9B5E0] font-bold">
                PROGRESS
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#FCF9EC]">
                {progressVal}%
              </div>
            </div>
            <div className="px-3 space-y-1">
              <div className="text-[10px] uppercase tracking-wider text-[#C9B5E0] font-bold">
                EST. TIME
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-[#FCF9EC]">
                {lesson.duration.replace(' Menit', ' min').replace(' Jam', ' hr')}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. HORIZONTAL STEPPER TABS BAR */}
      <div className="border-[1.5px] border-[#00105B] bg-[#FCF9EC]">
        <div
          className={`grid grid-cols-1 ${tabs.length >= 4
              ? 'sm:grid-cols-2 lg:grid-cols-4'
              : tabs.length === 2
                ? 'sm:grid-cols-2'
                : tabs.length === 1
                  ? 'grid-cols-1'
                  : 'sm:grid-cols-3'
            } divide-y sm:divide-y-0 sm:divide-x divide-[#00105B]`}
        >
          {tabs.map((tab, idx) => {
            const isActive = tab.id === activeTab.id;
            const unlocked = isTabUnlocked(tab, idx);
            const completed = isTabCompleted(tab);
            const tabNum = String(idx + 1).padStart(2, '0');

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  if (unlocked) {
                    setActiveTabId(tab.id);
                  } else {
                    alert(
                      'Selesaikan tahapan modul sebelumnya terlebih dahulu untuk membuka tab ini!'
                    );
                  }
                }}
                className={`relative px-5 py-4 text-left transition-all flex items-center justify-between group cursor-pointer ${isActive
                    ? 'bg-[#00105B] text-[#FCF9EC]'
                    : unlocked
                      ? 'bg-[#FCF9EC] hover:bg-[#C9B5E0]/25 text-[#00105B]'
                      : 'text-[#00105B]/45 bg-[#00105B]/[0.04] cursor-not-allowed'
                  }`}
              >
                <div className="flex items-center gap-4">
                  <span
                    className={`font-mono text-xs font-extrabold ${isActive ? 'text-[#C9B5E0]' : 'text-[#6061B6]'
                      }`}
                  >
                    {tabNum}
                  </span>

                  <div className="space-y-0.5">
                    <div
                      className={`font-mono text-[9px] uppercase tracking-wider font-bold ${isActive ? 'text-[#C9B5E0]' : 'text-[#00105B]/60'
                        }`}
                    >
                      {completed ? 'COMPLETED' : unlocked ? 'UNLOCKED' : 'LOCKED'}
                    </div>
                    <div
                      className={`text-sm sm:text-base font-extrabold ${isActive
                          ? 'text-[#FCF9EC]'
                          : unlocked
                            ? 'text-[#00105B]'
                            : 'text-[#00105B]/45'
                        }`}
                    >
                      {tab.title}
                    </div>
                  </div>
                </div>

                <div>
                  {completed ? (
                    <Check
                      className={`w-4 h-4 stroke-[2.5] ${isActive ? 'text-[#C9B5E0]' : 'text-[#6061B6]'
                        }`}
                    />
                  ) : unlocked ? (
                    <ChevronRight
                      className={`w-4 h-4 ${isActive
                          ? 'text-[#C9B5E0]'
                          : 'text-[#00105B]/60 group-hover:text-[#00105B]'
                        }`}
                    />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-[#00105B]/40" />
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Teacher Tab Bar Controls */}
        {isTeacher && (
          <div className="p-3 bg-[#C9B5E0]/30 border-t-[1.5px] border-[#00105B] flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-[#00105B]">
            <span className="font-semibold">
              Mode Pendidik: Semua tab dapat ditambah (dengan urutan), diedit, dihapus, serta diisi tes diagnostik/evaluasi.
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={openEditKbModal}
                className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] border border-[#00105B] px-3 py-1 text-[11px] font-bold uppercase flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Settings className="w-3 h-3" /> Pengaturan KB
              </button>
              <button
                type="button"
                onClick={openAddTabModal}
                className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border border-[#00105B] px-3 py-1 text-[11px] font-bold uppercase flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3 h-3" /> Tambah Tab Baru
              </button>
            </div>
          </div>
        )}
      </div>

      {/* 4. TAB CONTENT CONTAINER */}
      <div className="bg-[#FCF9EC]/95 backdrop-blur-[1px] border-[1.5px] border-[#00105B] shadow-[5px_5px_0px_#00105B] p-6 sm:p-8 space-y-8 min-h-[500px] text-[#00105B]">
        {/* Section Header + Kontrol Edit & Hapus untuk SEMUA Tab */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[1.5px] border-[#00105B] pb-4">
          <div className="space-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-[#6061B6] font-bold">
              {String(activeTabIndex + 1).padStart(2, '0')} — {activeTab.title.toUpperCase()}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#00105B]">
              {activeTab.subtitle || activeTab.title}
            </h2>
          </div>

          {isTeacher && (
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => openEditTabModal(activeTab)}
                className="px-3 py-1 bg-[#FCF9EC] hover:bg-[#C9B5E0] border border-[#00105B] text-[#00105B] font-mono text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Edit3 className="w-3.5 h-3.5" /> Edit Tab Ini
              </button>

              <button
                type="button"
                disabled={tabs.length <= 1}
                onClick={() => handleDeleteTab(activeTab.id, activeTab.title)}
                title={
                  tabs.length <= 1
                    ? 'Minimal harus ada 1 tab di dalam KB'
                    : `Hapus tab ${activeTab.title}`
                }
                className="px-3 py-1 bg-[#FCF9EC] hover:bg-red-700 text-red-700 hover:text-white border border-[#00105B] font-mono text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Trash2 className="w-3.5 h-3.5" /> Hapus Tab Ini
              </button>
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* TAB: MATERIAL                                                  */}
        {/* ============================================================== */}
        {activeTab.type === 'MATERIAL' && (
          <div className="space-y-8">
            {lesson.videoUrl ? (
              <div className="space-y-2 border border-[#00105B]/30 p-3 bg-white/40">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <div className="font-bold text-[#6061B6] flex items-center gap-2">
                    <Play className="w-3.5 h-3.5" />
                    <span>Video Orientasi Pembelajaran:</span>
                  </div>
                  {isTeacher && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={openEditKbModal}
                        className="px-2.5 py-0.5 bg-[#FCF9EC] border border-[#00105B] hover:bg-[#C9B5E0] text-[#00105B] font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Edit3 className="w-3 h-3" /> Ubah Video
                      </button>
                      <button
                        type="button"
                        onClick={handleRemoveMainVideo}
                        className="px-2.5 py-0.5 bg-[#FCF9EC] border border-[#00105B] text-red-700 hover:bg-red-700 hover:text-white font-bold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" /> Hapus Video
                      </button>
                    </div>
                  )}
                </div>
                <div className="aspect-video w-full bg-[#00105B] border-[1.5px] border-[#00105B] overflow-hidden">
                  <iframe
                    src={getYouTubeEmbedUrl(lesson.videoUrl)}
                    title="Video Pembelajaran Kinetix"
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>
            ) : (
              isTeacher && (
                <div className="border border-dashed border-[#00105B]/40 p-3 flex items-center justify-between font-mono text-xs bg-white/40">
                  <span className="text-[#00105B]/70">
                    Video orientasi YouTube utama tidak aktif pada KB ini.
                  </span>
                  <button
                    type="button"
                    onClick={openEditKbModal}
                    className="px-3 py-1 bg-[#FCF9EC] hover:bg-[#C9B5E0] border border-[#00105B] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Pasang Video YouTube Utama
                  </button>
                </div>
              )
            )}

            {/* Jika guru menyisipkan Tes Diagnostik/Evaluasi di tab ini, tampilkan panel Kelola Bank Soal */}
            {hasEmbeddedTestBlock &&
              renderQuestionManagerPanel(hasDiagnosticBlock ? 'PRE_TEST' : 'POST_TEST')}

            {/* Material Content Blocks */}
            {renderEditableBlocks(currentTabBlocks, activeTab.id)}

            {isTeacher && (
              <div className="pt-2 border-t border-[#00105B]/20">
                <button
                  type="button"
                  onClick={() => openAddBlockModal(activeTab.id)}
                  className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] px-3.5 py-2 font-mono text-xs font-bold flex items-center gap-1.5 border-[1.5px] border-[#00105B] cursor-pointer transition-colors"
                >
                  <Plus className="w-3.5 h-3.5 text-[#6061B6]" /> Tambah Elemen Materi di Tab Ini
                </button>
              </div>
            )}

            <div className="pt-6 border-t-[1.5px] border-[#00105B] flex flex-wrap items-center justify-between gap-4">
              {lesson.hasSimulation !== false ? (
                <Link
                  href={`/experiments?type=${lesson.simulationType}`}
                  className="bg-[#FCF9EC] hover:bg-[#C9B5E0] border-[1.5px] border-[#00105B] text-[#00105B] px-4 py-2.5 font-mono text-xs font-bold uppercase flex items-center gap-2 transition-colors"
                >
                  <FlaskConical className="w-4 h-4 text-[#6061B6]" />
                  <span>Buka Simulasi Virtual Lab</span>
                </Link>
              ) : (
                <div />
              )}

              <button
                type="button"
                onClick={handleCompleteMaterial}
                className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-5 py-2.5 font-mono text-xs font-bold uppercase flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Selesai Membaca &amp; Lanjut</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB: DISCUSSION                                                */}
        {/* ============================================================== */}
        {activeTab.type === 'DISCUSSION' && (
          <div className="space-y-6">
            {hasEmbeddedTestBlock &&
              renderQuestionManagerPanel(hasDiagnosticBlock ? 'PRE_TEST' : 'POST_TEST')}

            {currentTabBlocks.length > 0 && (
              <div className="space-y-4">
                {renderEditableBlocks(currentTabBlocks, activeTab.id)}
              </div>
            )}

            <div className="bg-[#C9B5E0]/25 border-[1.5px] border-[#00105B] p-4 font-mono text-xs text-[#00105B] space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-[#00105B] font-extrabold uppercase flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-[#6061B6]" />
                  <span>Ruang Diskusi Ilmiah Kelas ({kbCode})</span>
                </div>
                {isTeacher && (
                  <button
                    type="button"
                    onClick={() => openAddBlockModal(activeTab.id)}
                    className="px-2.5 py-1 bg-[#FCF9EC] border border-[#00105B] hover:bg-[#C9B5E0] text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3" /> Tambah Elemen Materi di Tab Ini
                  </button>
                )}
              </div>
              <p className="text-xs text-[#00105B]/80 font-sans">
                {lesson.pblProblem ||
                  'Gunakan forum ini untuk mendiskusikan fenomena laju reaksi, mengajukan pertanyaan, serta bertukar temuan hasil eksperimen lab bersama teman dan guru.'}
              </p>
            </div>

            <div className="space-y-3 max-h-[380px] overflow-y-auto pr-2">
              {discussions.length === 0 ? (
                <div className="text-center py-10 font-mono text-xs text-[#00105B]/60 border border-dashed border-[#00105B]/30">
                  Belum ada pesan diskusi di kegiatan belajar ini. Mulailah bertanya!
                </div>
              ) : (
                discussions.map((msg) => (
                  <div
                    key={msg.id}
                    className={`p-3.5 border-[1.5px] ${msg.userRole === 'TEACHER'
                        ? 'bg-[#C9B5E0]/25 border-[#6061B6]'
                        : 'bg-[#FCF9EC] border-[#00105B]/40'
                      } space-y-1`}
                  >
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span>
                          {msg.userAvatar || (msg.userRole === 'TEACHER' ? '👩‍🏫' : '👨‍🎓')}
                        </span>
                        <span className="font-extrabold text-[#00105B] font-mono">
                          {msg.userName}
                        </span>
                        {msg.userRole === 'TEACHER' && (
                          <span className="bg-[#00105B] text-[#FCF9EC] px-1.5 py-0.5 text-[9px] font-mono uppercase font-bold">
                            PENDIDIK
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-[#00105B]/60">
                        {msg.timestamp}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-[#00105B]/90 font-sans leading-relaxed pt-1">
                      {msg.content}
                    </p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handleSendDiscussion} className="flex gap-2 font-mono text-xs pt-2">
              <input
                type="text"
                placeholder="Ketik pertanyaan atau tanggapan diskusi Anda di sini..."
                value={newDiscussionText}
                onChange={(e) => setNewDiscussionText(e.target.value)}
                className="flex-1 bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] focus:bg-[#C9B5E0]/15 outline-none"
              />
              <button
                type="submit"
                className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-4 py-2.5 font-bold uppercase flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Kirim</span>
              </button>
            </form>

            {tabs[activeTabIndex + 1] && (
              <div className="pt-6 border-t-[1.5px] border-[#00105B] flex justify-end">
                <button
                  type="button"
                  onClick={handleCompleteDiscussion}
                  className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-5 py-2.5 font-mono text-xs font-bold uppercase flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Lanjut ke Tahap Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB: EVALUATION                                                */}
        {/* ============================================================== */}
        {activeTab.type === 'EVALUATION' && (
          <div className="space-y-6">
            {renderQuestionManagerPanel('POST_TEST')}

            {currentTabBlocks.length > 0 && (
              <div className="space-y-4">
                {renderEditableBlocks(currentTabBlocks, activeTab.id)}
              </div>
            )}

            {isTeacher && (
              <div>
                <button
                  type="button"
                  onClick={() => openAddBlockModal(activeTab.id)}
                  className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] px-3.5 py-2 font-mono text-xs font-bold flex items-center gap-1.5 border-[1.5px] border-[#00105B] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#6061B6]" /> Tambah Elemen Materi di Tab Ini
                </button>
              </div>
            )}

            {/* Jika guru sudah menyisipkan blok evaluation_test, komponen kuis dirender oleh ContentBlockRenderer */}
            {!hasEvaluationBlock && (
              <EvaluationQuiz
                lessonId={lesson.id}
                lessonTitle={lesson.title}
                testType="POST_TEST"
              />
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* CUSTOM TABS CREATED BY TEACHER                                 */}
        {/* ============================================================== */}
        {activeTab.type === 'CUSTOM' && (
          <div className="space-y-6">
            {hasEmbeddedTestBlock &&
              renderQuestionManagerPanel(hasDiagnosticBlock ? 'PRE_TEST' : 'POST_TEST')}

            {currentTabBlocks.length > 0 ? (
              renderEditableBlocks(currentTabBlocks, activeTab.id)
            ) : (
              <p className="text-xs font-mono text-[#00105B]/70">
                Tab ini belum memiliki materi. Pendidik dapat menambahkan konten atau tes di bawah.
              </p>
            )}

            {isTeacher && (
              <div className="pt-4 border-t border-[#00105B]/20">
                <button
                  type="button"
                  onClick={() => openAddBlockModal(activeTab.id)}
                  className="bg-[#FCF9EC] hover:bg-[#C9B5E0] text-[#00105B] px-3.5 py-2 font-mono text-xs font-bold flex items-center gap-1.5 border-[1.5px] border-[#00105B] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-[#6061B6]" /> Tambah Elemen Materi di Tab Ini
                </button>
              </div>
            )}

            {tabs[activeTabIndex + 1] && (
              <div className="pt-6 border-t-[1.5px] border-[#00105B] flex justify-end">
                <button
                  type="button"
                  onClick={handleCompleteCustomTab}
                  className="bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] px-5 py-2.5 font-mono text-xs font-bold uppercase flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>Selesai &amp; Lanjut ke Tahap Berikutnya</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 5. MODAL EDIT INFO & VIDEO KB (GURU) */}
      {showEditKbModal && (
        <div className="fixed inset-0 z-50 bg-[#00105B]/65 flex items-center justify-center p-4">
          <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto space-y-4 font-mono text-xs text-[#00105B] shadow-[6px_6px_0px_#00105B]">
            <div className="flex items-center justify-between border-b-[1.5px] border-[#00105B] pb-2">
              <span className="font-extrabold uppercase text-[#00105B]">
                Edit Pengaturan &amp; Video Utama {kbCode}
              </span>
              <button
                type="button"
                onClick={() => setShowEditKbModal(false)}
                className="text-[#00105B] hover:bg-[#C9B5E0] px-2 py-0.5 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveKbMetadata} className="space-y-3">
              <div className="space-y-1">
                <label className="font-bold">Judul KB:</label>
                <input
                  type="text"
                  required
                  value={kbTitle}
                  onChange={(e) => setKbTitle(e.target.value)}
                  className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold">Subjudul:</label>
                  <input
                    type="text"
                    value={kbSubtitle}
                    onChange={(e) => setKbSubtitle(e.target.value)}
                    className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold">Estimasi Durasi:</label>
                  <input
                    type="text"
                    value={kbDuration}
                    onChange={(e) => setKbDuration(e.target.value)}
                    className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold">Deskripsi Singkat:</label>
                <textarea
                  rows={2}
                  value={kbDesc}
                  onChange={(e) => setKbDesc(e.target.value)}
                  className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                />
              </div>

              <div className="space-y-1 bg-[#C9B5E0]/25 border border-[#00105B] p-3">
                <div className="flex items-center justify-between">
                  <label className="font-bold">URL Video YouTube Utama (Orientasi):</label>
                  {kbVideoUrl && (
                    <button
                      type="button"
                      onClick={() => setKbVideoUrl('')}
                      className="text-red-700 hover:underline font-bold cursor-pointer"
                    >
                      Kosongkan / Hapus Video
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  placeholder="https://youtu.be/... (kosongkan jika tidak ingin menampilkan video utama)"
                  value={kbVideoUrl}
                  onChange={(e) => setKbVideoUrl(e.target.value)}
                  className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">Orientasi Masalah / Pengantar Diskusi PBL:</label>
                <textarea
                  rows={2}
                  value={kbPblProblem}
                  onChange={(e) => setKbPblProblem(e.target.value)}
                  className="w-full bg-white border-[1.5px] border-[#00105B] p-2.5 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center pt-1">
                <label className="flex items-center gap-2 font-bold cursor-pointer">
                  <input
                    type="checkbox"
                    checked={kbHasSim}
                    onChange={(e) => setKbHasSim(e.target.checked)}
                    className="w-4 h-4 accent-[#6061B6]"
                  />
                  Tampilkan Tombol Simulasi Virtual Lab
                </label>

                <select
                  value={kbSimType}
                  onChange={(e) => setKbSimType(e.target.value as SimulationType)}
                  disabled={!kbHasSim}
                  className="w-full bg-white border-[1.5px] border-[#00105B] p-2 disabled:opacity-50"
                >
                  <option value="COLLISION_THEORY">Teori Tumbukan 2D</option>
                  <option value="FACTORS_REACTION">Faktor Laju Reaksi</option>
                  <option value="ACTIVATION_ENERGY">Energi Aktivasi &amp; Katalis</option>
                  <option value="RATE_LAW">Hukum Laju &amp; Orde</option>
                  <option value="INDUSTRIAL_KINETICS">Kinetika Industri</option>
                  <option value="CONCENTRATION_TIME">Konsentrasi vs Waktu</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-[#00105B]/20">
                <button
                  type="button"
                  onClick={() => setShowEditKbModal(false)}
                  className="px-4 py-2 bg-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold cursor-pointer"
                >
                  Simpan Pengaturan KB
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 6. MODAL TAMBAH / EDIT TAB + OPSI URUTAN (GURU) */}
      {showTabModal && (
        <div className="fixed inset-0 z-50 bg-[#00105B]/65 flex items-center justify-center p-4">
          <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-6 w-full max-w-md space-y-4 font-mono text-xs text-[#00105B] shadow-[6px_6px_0px_#00105B]">
            <div className="flex items-center justify-between border-b-[1.5px] border-[#00105B] pb-2">
              <span className="font-extrabold uppercase text-[#00105B]">
                {editingTab ? `Edit Tab "${editingTab.title}"` : `Tambah Tab Baru di ${kbCode}`}
              </span>
              <button
                type="button"
                onClick={() => setShowTabModal(false)}
                className="text-[#00105B] hover:bg-[#C9B5E0] px-2 py-0.5 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveTab} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Judul Tab:</label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Tes Diagnostik Awal / Studi Kasus"
                  value={tabTitleInput}
                  onChange={(e) => setTabTitleInput(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none focus:bg-[#C9B5E0]/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Subjudul / Topik Tab:</label>
                <input
                  type="text"
                  placeholder="Misal: Pemetaan Pemahaman Awal Siswa"
                  value={tabSubtitleInput}
                  onChange={(e) => setTabSubtitleInput(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none focus:bg-[#C9B5E0]/20"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">
                  Urutan Tampil Tab (1 – {editingTab ? tabs.length : tabs.length + 1}):
                </label>
                <input
                  type="number"
                  min={1}
                  max={editingTab ? tabs.length : tabs.length + 1}
                  required
                  value={tabOrderInput}
                  onChange={(e) => setTabOrderInput(Number(e.target.value))}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] font-bold outline-none focus:bg-[#C9B5E0]/20"
                />
                <p className="text-[11px] text-[#00105B]/70 font-sans">
                  Contoh: isi <strong>1</strong> untuk menempatkan tab ini di posisi paling awal.
                </p>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowTabModal(false)}
                  className="px-3.5 py-2 bg-[#FCF9EC] border-[1.5px] border-[#00105B] text-[#00105B] font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold cursor-pointer"
                >
                  {editingTab ? 'Simpan Tab' : 'Buat Tab'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 7. MODAL TAMBAH / EDIT CONTENT BLOCK + TES DIAGNOSTIK & EVALUASI (GURU) */}
      {showBlockModal && (
        <div className="fixed inset-0 z-50 bg-[#00105B]/65 flex items-center justify-center p-4">
          <div className="bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto space-y-4 font-mono text-xs text-[#00105B] shadow-[6px_6px_0px_#00105B]">
            <div className="flex items-center justify-between border-b-[1.5px] border-[#00105B] pb-2">
              <span className="font-extrabold uppercase text-[#00105B]">
                {editingBlock ? 'Edit Elemen Materi' : 'Tambah Elemen Materi ke Tab'}
              </span>
              <button
                type="button"
                onClick={() => setShowBlockModal(false)}
                className="text-[#00105B] hover:bg-[#C9B5E0] px-2 py-0.5 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveBlock} className="space-y-3">
              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">Jenis Elemen:</label>
                <select
                  value={blockType}
                  onChange={(e) => handleBlockTypeChange(e.target.value as ContentBlockType)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none"
                >
                  <option value="text">Teks Paragraf Penjelasan</option>
                  <option value="heading">Sub-Judul Materi</option>
                  <option value="equation">Persamaan Reaksi / Rumus Laju</option>
                  <option value="callout">Kotak Catatan Khusus</option>
                  <option value="image">Gambar Ilustrasi (URL)</option>
                  <option value="video">Link Video YouTube</option>
                  <option value="fill_blank">Soal Isian Singkat</option>
                  <option value="paragraph_essay">Soal Pertanyaan Esai</option>
                  <option value="experiment_cta">Tombol Akses Virtual Lab</option>
                  <option value="diagnostic_test">Tes Diagnostik (Pre-Test)</option>
                  <option value="evaluation_test">Tes Evaluasi (Post-Test)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[#00105B] font-bold">
                  {blockType === 'diagnostic_test' || blockType === 'evaluation_test'
                    ? 'Judul Sesi Tes:'
                    : blockType === 'fill_blank'
                      ? 'Konten / Isi Elemen (gunakan [blank] untuk isian):'
                      : 'Konten / Isi Elemen:'}
                </label>
                <textarea
                  rows={blockType === 'diagnostic_test' || blockType === 'evaluation_test' ? 2 : 4}
                  required
                  placeholder={
                    blockType === 'diagnostic_test'
                      ? 'Misal: Tes Diagnostik Pemahaman Awal Laju Reaksi'
                      : blockType === 'evaluation_test'
                        ? 'Misal: Tes Evaluasi Pemahaman Konsep Kinetika'
                        : 'Tuliskan teks uraian, URL video/gambar, atau pertanyaan esai di sini...'
                  }
                  value={blockContent}
                  onChange={(e) => setBlockContent(e.target.value)}
                  className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none focus:bg-[#C9B5E0]/20"
                />
              </div>

              {(blockType === 'diagnostic_test' || blockType === 'evaluation_test') && (
                <div className="bg-[#C9B5E0]/30 border border-[#00105B] p-3 text-[11px] font-sans space-y-1">
                  <p className="font-bold text-[#00105B]">
                    Kustomisasi Soal {blockType === 'diagnostic_test' ? 'Tes Diagnostik' : 'Tes Evaluasi'}:
                  </p>
                  <p className="text-[#00105B]/85">
                    Setelah elemen ini ditambahkan, panel <strong>Kelola Bank Soal</strong> akan
                    otomatis terbuka di tab ini. Berapa pun jumlah soal yang Anda input akan
                    langsung tampil kepada siswa.
                  </p>
                </div>
              )}

              {(blockType === 'image' ||
                blockType === 'equation' ||
                blockType === 'video' ||
                blockType === 'callout') && (
                  <div className="space-y-1">
                    <label className="text-[#00105B] font-bold">Keterangan / Caption:</label>
                    <input
                      type="text"
                      placeholder="Keterangan singkat..."
                      value={blockCaption}
                      onChange={(e) => setBlockCaption(e.target.value)}
                      className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B] outline-none"
                    />
                  </div>
                )}

              {blockType === 'callout' && (
                <div className="space-y-1">
                  <label className="text-[#00105B] font-bold">Gaya Kotak Catatan:</label>
                  <select
                    value={blockVariant}
                    onChange={(e) => setBlockVariant(e.target.value as any)}
                    className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2.5 text-[#00105B]"
                  >
                    <option value="info">Info (Teori / PBL)</option>
                    <option value="tip">Tips &amp; Analogi</option>
                    <option value="warning">Perhatian Konsep</option>
                    <option value="formula">Simbolik &amp; Rumus</option>
                  </select>
                </div>
              )}

              {blockType === 'fill_blank' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold">Kunci Jawaban:</label>
                    <input
                      type="text"
                      value={blockCorrectAnswer}
                      onChange={(e) => setBlockCorrectAnswer(e.target.value)}
                      className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold">Petunjuk (Hint):</label>
                    <input
                      type="text"
                      value={blockHint}
                      onChange={(e) => setBlockHint(e.target.value)}
                      className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2"
                    />
                  </div>
                </div>
              )}

              {blockType === 'experiment_cta' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="font-bold">Target Simulasi:</label>
                    <select
                      value={blockExpType}
                      onChange={(e) => setBlockExpType(e.target.value)}
                      className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2"
                    >
                      <option value="COLLISION_THEORY">Teori Tumbukan 2D</option>
                      <option value="FACTORS_REACTION">Faktor Laju Reaksi</option>
                      <option value="ACTIVATION_ENERGY">Energi Aktivasi &amp; Katalis</option>
                      <option value="RATE_LAW">Hukum Laju &amp; Orde</option>
                      <option value="INDUSTRIAL_KINETICS">Kinetika Industri</option>
                      <option value="CONCENTRATION_TIME">Konsentrasi vs Waktu</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="font-bold">Label Tombol:</label>
                    <input
                      type="text"
                      value={blockBtnLabel}
                      onChange={(e) => setBlockBtnLabel(e.target.value)}
                      className="w-full bg-[#FCF9EC] border-[1.5px] border-[#00105B] p-2"
                    />
                  </div>
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowBlockModal(false)}
                  className="px-3.5 py-2 bg-[#FCF9EC] border-[1.5px] border-[#00105B] text-[#00105B] font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#6061B6] hover:bg-[#00105B] text-[#FCF9EC] border-[1.5px] border-[#00105B] font-bold cursor-pointer"
                >
                  {editingBlock ? 'Simpan Perubahan' : 'Tambahkan Blok'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}