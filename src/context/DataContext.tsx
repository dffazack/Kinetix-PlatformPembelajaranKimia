'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  Lesson,
  Question,
  StudentResult,
  ContentBlock,
  LearningStage,
  QuestionTestType,
  LessonTab,
  DiscussionMessage,
  UserRole,
} from '@/lib/types';
import { PBL_LESSONS, PBL_QUESTIONS, INITIAL_STUDENT_RESULTS } from '@/lib/data/pblCurriculumData';
import { StorageService } from '@/lib/storage';

interface DataContextType {
  lessons: Lesson[];
  results: StudentResult[];
  questions: Question[];
  isLoading: boolean;
  getLesson: (idOrSlug: string) => Lesson | undefined;
  getQuestionsForLesson: (lessonId: string, testType?: QuestionTestType) => Question[];
  getStudentResultForLesson: (studentId: string, lessonId: string) => StudentResult | undefined;
  isStageUnlocked: (studentId: string | undefined, lessonId: string, stage: LearningStage) => boolean;
  submitPreTest: (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    answers: Record<string, string>
  ) => Promise<{ score: number; result: StudentResult }>;
  completePblOrientation: (studentId: string, lessonId: string) => Promise<void>;
  completeSimulation: (studentId: string, lessonId: string) => Promise<void>;
  submitPostTest: (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    answers: Record<string, string>
  ) => Promise<{ score: number; nGain: number; result: StudentResult }>;
  submitReflection: (
    studentId: string,
    lessonId: string,
    reflectionAnswers: Record<number, string>
  ) => Promise<void>;
  submitParagraphAnswer: (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    blockId: string,
    answerText: string
  ) => Promise<void>;
  getParagraphAnswer: (studentId: string, lessonId: string, blockId: string) => string;
  submitTeacherGrade: (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    teacherScore: number | null,
    teacherFeedback: string
  ) => Promise<void>;
  // Teacher KB management:
  addLesson: (lessonData: Partial<Lesson>) => Promise<Lesson>;
  deleteLesson: (lessonId: string) => Promise<void>;
  updateLesson: (lesson: Lesson) => Promise<void>;
  getLessonTabs: (lesson: Lesson) => LessonTab[];
  addLessonTab: (lessonId: string, tab: LessonTab) => Promise<void>;
  updateLessonTab: (lessonId: string, tab: LessonTab) => Promise<void>;
  deleteLessonTab: (lessonId: string, tabId: string) => Promise<void>;
  addContentBlock: (lessonId: string, block: ContentBlock, tabId?: string) => Promise<void>;
  updateContentBlock: (lessonId: string, block: ContentBlock, tabId?: string) => Promise<void>;
  deleteContentBlock: (lessonId: string, blockId: string, tabId?: string) => Promise<void>;
  moveContentBlock: (
    lessonId: string,
    blockId: string,
    direction: 'up' | 'down',
    tabId?: string
  ) => Promise<void>;
  saveQuestion: (question: Question) => Promise<void>;
  deleteQuestion: (questionId: string) => Promise<void>;
  // Discussion:
  discussions: Record<string, DiscussionMessage[]>;
  addDiscussionMessage: (
    lessonId: string,
    message: { userId: string; userName: string; userRole: UserRole; content: string }
  ) => void;
  getDiscussionsForLesson: (lessonId: string) => DiscussionMessage[];
  // Utility:
  saveFillBlankAnswer: (studentId: string, blankId: string, text: string) => void;
  getFillBlankAnswer: (studentId: string, blankId: string) => string;
  resetToDefault: () => void;
  refetchData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

function reorderAndNormalizeTabs(existingTabs: LessonTab[], targetTab: LessonTab): LessonTab[] {
  const others = existingTabs
    .filter((t) => t.id !== targetTab.id)
    .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));

  const desiredOrder = Number(targetTab.orderIndex) || others.length + 1;
  const insertIdx = Math.max(0, Math.min(others.length, desiredOrder - 1));

  const merged = [...others];
  merged.splice(insertIdx, 0, targetTab);

  return merged.map((t, idx) => ({
    ...t,
    orderIndex: idx + 1,
  }));
}

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [lessons, setLessons] = useState<Lesson[]>(PBL_LESSONS);
  const [results, setResults] = useState<StudentResult[]>(INITIAL_STUDENT_RESULTS);
  const [questions, setQuestions] = useState<Question[]>(PBL_QUESTIONS);
  const [isLoading, setIsLoading] = useState(true);

  const fetchDatabaseData = useCallback(async () => {
    try {
      const resLessons = await fetch('/api/lessons');
      if (resLessons.ok) {
        const data = await resLessons.json();
        if (data.success && data.lessons?.length > 0) {
          setLessons(data.lessons);
        }
      }

      const resQuestions = await fetch('/api/questions');
      if (resQuestions.ok) {
        const data = await resQuestions.json();
        if (data.success && data.questions?.length > 0) {
          setQuestions(data.questions);
        }
      }

      const resResults = await fetch('/api/results');
      if (resResults.ok) {
        const data = await resResults.json();
        if (data.success && data.results?.length > 0) {
          setResults(data.results);
        }
      }
    } catch (err) {
      console.warn('Database fetch failed, continuing with cached PBL curriculum:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDatabaseData();
  }, [fetchDatabaseData]);

  const getLesson = (idOrSlug: string): Lesson | undefined => {
    return lessons.find((l) => l.id === idOrSlug || l.slug === idOrSlug);
  };

  const getQuestionsForLesson = (lessonId: string, testType?: QuestionTestType): Question[] => {
    return questions.filter((q) => {
      const matchLesson = q.lessonId === lessonId;
      if (!testType) return matchLesson;
      return matchLesson && q.testType === testType;
    });
  };

  const getStudentResultForLesson = (
    studentId: string,
    lessonId: string
  ): StudentResult | undefined => {
    return results.find((r) => r.studentId === studentId && r.lessonId === lessonId);
  };

  const isStageUnlocked = (
    studentId: string | undefined,
    lessonId: string,
    stage: LearningStage
  ): boolean => {
    if (!studentId) {
      return stage === 'PRE_TEST';
    }
    const res = getStudentResultForLesson(studentId, lessonId);
    const stages = res?.stagesCompleted || [];

    switch (stage) {
      case 'PRE_TEST':
        return true;
      case 'ORIENTATION':
        return stages.includes('PRE_TEST');
      case 'SIMULATION':
        return stages.includes('ORIENTATION') && stages.includes('PRE_TEST');
      case 'POST_TEST':
        return stages.includes('SIMULATION') && stages.includes('PRE_TEST');
      case 'REFLECTION':
        return stages.includes('POST_TEST');
      default:
        return false;
    }
  };

  const submitPreTest = async (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    answers: Record<string, string>
  ) => {
    const preQuestions = getQuestionsForLesson(lessonId, 'PRE_TEST');
    let correct = 0;
    preQuestions.forEach((q) => {
      const studentAns = answers[q.id];
      if (studentAns && studentAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase()) {
        correct += 1;
      }
    });
    const calculatedScore =
      preQuestions.length > 0 ? Math.round((correct / preQuestions.length) * 100) : 0;

    let updatedResult: StudentResult = {
      id: `res-${Date.now()}`,
      studentId,
      studentName,
      studentEmail,
      lessonId,
      preTestScore: calculatedScore,
      postTestScore: 0,
      nGain: 0,
      score: 0,
      preAnswers: answers,
      postAnswers: {},
      reflectionAnswers: {},
      stagesCompleted: ['PRE_TEST'],
      completedAt: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SUBMIT_PRE_TEST',
          studentId,
          studentName,
          studentEmail,
          lessonId,
          answers,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.result) {
          updatedResult = data.result;
        }
      }
    } catch (e) {
      console.warn('Saving pre-test to server failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          preTestScore: calculatedScore,
          preAnswers: answers,
          stagesCompleted: Array.from(
            new Set([...(copy[idx].stagesCompleted || []), 'PRE_TEST' as LearningStage])
          ),
        };
        return copy;
      }
      return [updatedResult, ...prev];
    });

    return { score: calculatedScore, result: updatedResult };
  };

  const completePblOrientation = async (studentId: string, lessonId: string) => {
    try {
      await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'COMPLETE_ORIENTATION',
          studentId,
          lessonId,
        }),
      });
    } catch (e) {
      console.warn('Complete orientation sync failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        const stages = Array.from(
          new Set([...(copy[idx].stagesCompleted || []), 'ORIENTATION' as LearningStage])
        );
        copy[idx] = { ...copy[idx], stagesCompleted: stages };
        return copy;
      }
      return prev;
    });
  };

  const completeSimulation = async (studentId: string, lessonId: string) => {
    try {
      await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'COMPLETE_SIMULATION',
          studentId,
          lessonId,
        }),
      });
    } catch (e) {
      console.warn('Complete simulation sync failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        const stages = Array.from(
          new Set([...(copy[idx].stagesCompleted || []), 'SIMULATION' as LearningStage])
        );
        copy[idx] = { ...copy[idx], stagesCompleted: stages };
        return copy;
      }
      return prev;
    });
  };

  const submitPostTest = async (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    answers: Record<string, string>
  ) => {
    const postQuestions = getQuestionsForLesson(lessonId, 'POST_TEST');
    let correct = 0;
    postQuestions.forEach((q) => {
      const studentAns = answers[q.id];
      if (studentAns && studentAns.trim().toUpperCase() === q.correctAnswer.trim().toUpperCase()) {
        correct += 1;
      }
    });
    const calculatedPostScore =
      postQuestions.length > 0 ? Math.round((correct / postQuestions.length) * 100) : 0;

    const existing = getStudentResultForLesson(studentId, lessonId);
    const preScore = existing?.preTestScore ?? 0;

    let calculatedGain = 0;
    if (preScore >= 100) {
      calculatedGain = calculatedPostScore >= 100 ? 1 : 0;
    } else {
      calculatedGain = Math.round(((calculatedPostScore - preScore) / (100 - preScore)) * 100) / 100;
    }

    let updatedResult: StudentResult = {
      ...(existing || {
        id: `res-${Date.now()}`,
        studentId,
        studentName,
        studentEmail,
        lessonId,
        preTestScore: preScore,
        completedAt: new Date().toISOString(),
      }),
      postTestScore: calculatedPostScore,
      nGain: calculatedGain,
      score: calculatedPostScore,
      postAnswers: answers,
      stagesCompleted: Array.from(
        new Set([...(existing?.stagesCompleted || []), 'POST_TEST' as LearningStage])
      ),
    };

    try {
      const res = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SUBMIT_POST_TEST',
          studentId,
          studentName,
          studentEmail,
          lessonId,
          answers,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.result) {
          updatedResult = data.result;
        }
      }
    } catch (e) {
      console.warn('Saving post-test to server failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = updatedResult;
        return copy;
      }
      return [updatedResult, ...prev];
    });

    return { score: calculatedPostScore, nGain: calculatedGain, result: updatedResult };
  };

  const submitReflection = async (
    studentId: string,
    lessonId: string,
    reflectionAnswers: Record<number, string>
  ) => {
    try {
      await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SUBMIT_REFLECTION',
          studentId,
          lessonId,
          reflectionAnswers,
        }),
      });
    } catch (e) {
      console.warn('Saving reflection to server failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          reflectionAnswers,
          stagesCompleted: Array.from(
            new Set([...(copy[idx].stagesCompleted || []), 'REFLECTION' as LearningStage])
          ),
        };
        return copy;
      }
      return prev;
    });
  };

  const submitParagraphAnswer = async (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    blockId: string,
    answerText: string
  ) => {
    try {
      await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'SUBMIT_PARAGRAPH_ANSWER',
          studentId,
          studentName,
          studentEmail,
          lessonId,
          blockId,
          answerText,
        }),
      });
    } catch (e) {
      console.warn('Saving paragraph answer to server failed:', e);
    }

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = {
          ...copy[idx],
          paragraphAnswers: {
            ...(copy[idx].paragraphAnswers || {}),
            [blockId]: answerText,
          },
        };
        return copy;
      }
      const stub = {
        id: `res-para-${Date.now()}`,
        studentId,
        studentName,
        studentEmail,
        lessonId,
        preTestScore: 0,
        postTestScore: 0,
        nGain: 0,
        score: 0,
        stagesCompleted: [] as LearningStage[],
        paragraphAnswers: { [blockId]: answerText },
        completedAt: new Date().toISOString(),
      };
      return [stub, ...prev];
    });
  };

  const getParagraphAnswer = (studentId: string, lessonId: string, blockId: string): string => {
    const result = results.find((r) => r.studentId === studentId && r.lessonId === lessonId);
    return result?.paragraphAnswers?.[blockId] || '';
  };

  const submitTeacherGrade = async (
    studentId: string,
    studentName: string,
    studentEmail: string,
    lessonId: string,
    teacherScore: number | null,
    teacherFeedback: string
  ) => {
    let serverResult: StudentResult | null = null;
    try {
      const res = await fetch('/api/results', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'TEACHER_GRADE',
          studentId,
          studentName,
          studentEmail,
          lessonId,
          teacherScore,
          teacherFeedback,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.result) {
          serverResult = data.result;
        }
      }
    } catch (e) {
      console.warn('Saving teacher grade to server failed:', e);
    }

    const normalizedScore =
      teacherScore === null || Number.isNaN(teacherScore)
        ? undefined
        : Math.max(0, Math.min(100, Math.round(teacherScore * 100) / 100));
    const normalizedFeedback = teacherFeedback.trim() || undefined;

    setResults((prev) => {
      const idx = prev.findIndex((r) => r.studentId === studentId && r.lessonId === lessonId);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = serverResult || {
          ...copy[idx],
          teacherScore: normalizedScore,
          teacherFeedback: normalizedFeedback,
          updatedAt: new Date().toISOString(),
        };
        return copy;
      }
      return [
        serverResult || {
          id: `res-grade-${Date.now()}`,
          studentId,
          studentName,
          studentEmail,
          lessonId,
          preTestScore: 0,
          postTestScore: 0,
          nGain: 0,
          score: 0,
          teacherScore: normalizedScore,
          teacherFeedback: normalizedFeedback,
          stagesCompleted: [],
          completedAt: new Date().toISOString(),
        },
        ...prev,
      ];
    });
  };

  // Discussion state with realistic seed
  const INITIAL_DISCUSSIONS: Record<string, DiscussionMessage[]> = {
    'kb-1': [
      {
        id: 'd1',
        lessonId: 'kb-1',
        userId: 't-1',
        userName: 'Friska Farah Faridah',
        userRole: 'TEACHER',
        userAvatar: '👩‍🏫',
        content:
          'Selamat datang di forum diskusi KB 1! Coba diskusikan mengapa perkaratan besi butuh waktu berbulan-bulan, sedangkan ledakan debu terjadi dalam milidetik?',
        timestamp: '10:00 AM',
      },
      {
        id: 'd2',
        lessonId: 'kb-1',
        userId: 's-1',
        userName: 'Ahmad Fauzan',
        userRole: 'STUDENT',
        userAvatar: '👨‍🎓',
        content:
          'Izin Bu, menurut saya ini berkaitan dengan luas bidang sentuh partikel dan frekuensi tumbukan efektif partikel reaktan terhadap oksigen di udara!',
        timestamp: '10:05 AM',
      },
    ],
    'kb-2': [
      {
        id: 'd3',
        lessonId: 'kb-2',
        userId: 't-1',
        userName: 'Dra. Siti Rahmawati, M.Pd.',
        userRole: 'TEACHER',
        userAvatar: '👩‍🏫',
        content:
          'Pada KB 2 kita menguji marmer CaCO₃ vs HCl. Apa yang terjadi dengan frekuensi tumbukan ketika marmer ditumbuk menjadi serbuk halus?',
        timestamp: '09:15 AM',
      },
    ],
  };

  const [discussions, setDiscussions] = useState<Record<string, DiscussionMessage[]>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = localStorage.getItem('kinetix_discussions');
        if (saved) return JSON.parse(saved);
      } catch (e) {}
    }
    return INITIAL_DISCUSSIONS;
  });

  const addDiscussionMessage = (
    lessonId: string,
    message: { userId: string; userName: string; userRole: UserRole; content: string }
  ) => {
    const newMsg: DiscussionMessage = {
      id: `disc-${Date.now()}`,
      lessonId,
      userId: message.userId,
      userName: message.userName,
      userRole: message.userRole,
      userAvatar: message.userRole === 'TEACHER' ? '👩‍🏫' : '👨‍🎓',
      content: message.content,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setDiscussions((prev) => {
      const updated = {
        ...prev,
        [lessonId]: [...(prev[lessonId] || []), newMsg],
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('kinetix_discussions', JSON.stringify(updated));
      }
      return updated;
    });
  };

  const getDiscussionsForLesson = (lessonId: string): DiscussionMessage[] => {
    return discussions[lessonId] || INITIAL_DISCUSSIONS[lessonId] || [];
  };

  const getLessonTabs = (lesson: Lesson): LessonTab[] => {
    if (lesson.tabs && lesson.tabs.length > 0) {
      return [...lesson.tabs].sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
    }
    return [
      {
        id: 'tab-material',
        orderIndex: 1,
        title: 'Material',
        subtitle: 'Materi & Eksplorasi Konsep',
        type: 'MATERIAL',
        contentBlocks: lesson.contentBlocks,
      },
      {
        id: 'tab-discussion',
        orderIndex: 2,
        title: 'Discussion',
        subtitle: 'Ruang Diskusi & Tanya Jawab Kelas',
        type: 'DISCUSSION',
      },
      {
        id: 'tab-evaluation',
        orderIndex: 3,
        title: 'Evaluation',
        subtitle: 'Asesmen Formatif',
        type: 'EVALUATION',
      },
    ];
  };

  const addLesson = async (lessonData: Partial<Lesson>): Promise<Lesson> => {
    const nextOrder = lessons.length > 0 ? Math.max(...lessons.map((l) => l.orderNumber)) + 1 : 1;
    const newId = `kb-${nextOrder}`;
    const newLesson: Lesson = {
      id: newId,
      orderNumber: nextOrder,
      slug: `kb-${nextOrder}`,
      title: lessonData.title || `KB ${nextOrder}: Materi Kinetika Baru`,
      subtitle: lessonData.subtitle || 'Eksplorasi Konsep Kimia',
      description:
        lessonData.description || 'Pelajari konsep kinetika kimia melalui penyelidikan terstruktur.',
      duration: lessonData.duration || '90 Menit',
      videoUrl: lessonData.videoUrl,
      objectives: lessonData.objectives || [
        'Memahami konsep kinetika kimia',
        'Menganalisis data reaksi',
      ],
      pblProblem:
        lessonData.pblProblem || 'Orientasi Masalah: Diskusikan fenomena kinetika reaksi yang relevan.',
      simulationType: lessonData.simulationType || 'COLLISION_THEORY',
      hasSimulation: true,
      reflectionPrompts: [
        'Konsep baru apa yang Anda pelajari pada modul ini?',
        'Bagaimana keterkaitan konsep ini dengan fenomena sehari-hari?',
      ],
      contentBlocks: lessonData.contentBlocks || [
        {
          id: `b-init-${Date.now()}`,
          type: 'text',
          content: 'Tuliskan uraian materi pembelajaran di sini.',
        },
      ],
      tabs: [
        {
          id: 'tab-material',
          orderIndex: 1,
          title: 'Material',
          subtitle: 'Materi & Eksplorasi Konsep',
          type: 'MATERIAL',
        },
        {
          id: 'tab-discussion',
          orderIndex: 2,
          title: 'Discussion',
          subtitle: 'Ruang Diskusi & Tanya Jawab Kelas',
          type: 'DISCUSSION',
        },
        {
          id: 'tab-evaluation',
          orderIndex: 3,
          title: 'Evaluation',
          subtitle: 'Asesmen Formatif',
          type: 'EVALUATION',
        },
      ],
    };

    try {
      await fetch('/api/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newLesson),
      });
    } catch (e) {
      console.warn('API error saving new lesson:', e);
    }

    setLessons((prev) => [...prev, newLesson]);
    return newLesson;
  };

  const deleteLesson = async (lessonId: string) => {
    try {
      await fetch(`/api/lessons?id=${encodeURIComponent(lessonId)}`, {
        method: 'DELETE',
      });
    } catch (e) {
      console.warn('API error deleting lesson:', e);
    }
    setLessons((prev) => prev.filter((l) => l.id !== lessonId));
  };

  const addLessonTab = async (lessonId: string, tab: LessonTab) => {
    const target = lessons.find((l) => l.id === lessonId);
    if (!target) return;
    const currentTabs = getLessonTabs(target);
    const updatedTabs = reorderAndNormalizeTabs(currentTabs, tab);
    await updateLesson({ ...target, tabs: updatedTabs });
  };

  const updateLessonTab = async (lessonId: string, tab: LessonTab) => {
    const target = lessons.find((l) => l.id === lessonId);
    if (!target) return;
    const currentTabs = getLessonTabs(target);
    const updatedTabs = reorderAndNormalizeTabs(currentTabs, tab);
    await updateLesson({ ...target, tabs: updatedTabs });
  };

  const deleteLessonTab = async (lessonId: string, tabId: string) => {
    const target = lessons.find((l) => l.id === lessonId);
    if (!target) return;
    const currentTabs = getLessonTabs(target);
    if (currentTabs.length <= 1) return;

    const remaining = currentTabs
      .filter((t) => t.id !== tabId)
      .sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0))
      .map((t, idx) => ({ ...t, orderIndex: idx + 1 }));

    await updateLesson({ ...target, tabs: remaining });
  };

  // Teacher CRUD methods
  const updateLesson = async (updatedLesson: Lesson) => {
    try {
      await fetch('/api/lessons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedLesson),
      });
    } catch (e) {
      console.warn('Saving updated lesson to server failed:', e);
    }

    setLessons((prev) => prev.map((l) => (l.id === updatedLesson.id ? updatedLesson : l)));
  };

  const mutateLessonBlocks = async (
    lessonId: string,
    tabId: string | undefined,
    transform: (blocks: ContentBlock[]) => ContentBlock[]
  ) => {
    const target = lessons.find((l) => l.id === lessonId);
    if (!target) return;

    const currentTabs = getLessonTabs(target);
    const targetTab = tabId ? currentTabs.find((t) => t.id === tabId) : undefined;

    if (targetTab && targetTab.type !== 'MATERIAL') {
      const updatedTabs = currentTabs.map((t) =>
        t.id === tabId ? { ...t, contentBlocks: transform(t.contentBlocks || []) } : t
      );
      await updateLesson({ ...target, tabs: updatedTabs });
      return;
    }

    const nextMaterialBlocks = transform(target.contentBlocks);
    const updatedTabs = currentTabs.map((t) =>
      t.type === 'MATERIAL' ? { ...t, contentBlocks: nextMaterialBlocks } : t
    );

    await updateLesson({
      ...target,
      contentBlocks: nextMaterialBlocks,
      tabs: updatedTabs,
    });
  };

  const addContentBlock = async (lessonId: string, block: ContentBlock, tabId?: string) => {
    await mutateLessonBlocks(lessonId, tabId, (blocks) => [...blocks, block]);
  };

  const updateContentBlock = async (lessonId: string, block: ContentBlock, tabId?: string) => {
    await mutateLessonBlocks(lessonId, tabId, (blocks) =>
      blocks.map((b) => (b.id === block.id ? block : b))
    );
  };

  const deleteContentBlock = async (lessonId: string, blockId: string, tabId?: string) => {
    await mutateLessonBlocks(lessonId, tabId, (blocks) => blocks.filter((b) => b.id !== blockId));
  };

  const moveContentBlock = async (
    lessonId: string,
    blockId: string,
    direction: 'up' | 'down',
    tabId?: string
  ) => {
    await mutateLessonBlocks(lessonId, tabId, (blocks) => {
      const idx = blocks.findIndex((b) => b.id === blockId);
      if (idx < 0) return blocks;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= blocks.length) return blocks;
      const copy = [...blocks];
      const temp = copy[idx];
      copy[idx] = copy[targetIdx];
      copy[targetIdx] = temp;
      return copy;
    });
  };

  const saveQuestion = async (question: Question) => {
    try {
      await fetch('/api/questions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(question),
      });
    } catch (e) {
      console.warn('Saving question to server failed:', e);
    }

    setQuestions((prev) => {
      const idx = prev.findIndex((q) => q.id === question.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = question;
        return copy;
      }
      return [...prev, question];
    });
  };

  const deleteQuestion = async (questionId: string) => {
    try {
      await fetch(`/api/questions?id=${encodeURIComponent(questionId)}`, {
        method: 'DELETE',
      });
    } catch (e) {
      console.warn('Deleting question from server failed:', e);
    }

    setQuestions((prev) => prev.filter((q) => q.id !== questionId));
  };

  const saveFillBlankAnswer = (studentId: string, blankId: string, text: string) => {
    StorageService.saveFillBlankAnswer(studentId, blankId, text);
  };

  const getFillBlankAnswer = (studentId: string, blankId: string): string => {
    const map = StorageService.getFillBlankAnswers(studentId);
    return map[blankId] || '';
  };

  const resetToDefault = () => {
    StorageService.resetAll();
    setLessons(PBL_LESSONS);
    setQuestions(PBL_QUESTIONS);
    setResults(INITIAL_STUDENT_RESULTS);
  };

  return (
    <DataContext.Provider
      value={{
        lessons,
        results,
        questions,
        isLoading,
        getLesson,
        getQuestionsForLesson,
        getStudentResultForLesson,
        isStageUnlocked,
        submitPreTest,
        completePblOrientation,
        completeSimulation,
        submitPostTest,
        submitReflection,
        submitParagraphAnswer,
        getParagraphAnswer,
        submitTeacherGrade,
        addLesson,
        deleteLesson,
        updateLesson,
        getLessonTabs,
        addLessonTab,
        updateLessonTab,
        deleteLessonTab,
        addContentBlock,
        updateContentBlock,
        deleteContentBlock,
        moveContentBlock,
        saveQuestion,
        deleteQuestion,
        discussions,
        addDiscussionMessage,
        getDiscussionsForLesson,
        saveFillBlankAnswer,
        getFillBlankAnswer,
        resetToDefault,
        refetchData: fetchDatabaseData,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}