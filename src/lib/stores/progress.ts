import { writable, get } from 'svelte/store';
import { browser } from '$app/environment';

const STORAGE_KEY = 'js-edu:progress:v1';

export interface QuizResult {
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
  answers: Record<string, number | string>;
}

export interface Progress {
  chaptersRead: Record<string, string>;
  quizzes: Record<string, QuizResult>;
}

const initial: Progress = { chaptersRead: {}, quizzes: {} };

function load(): Progress {
  if (!browser) return initial;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return initial;
    const parsed = JSON.parse(raw);
    return { ...initial, ...parsed };
  } catch {
    return initial;
  }
}

export const progress = writable<Progress>(load());

if (browser) {
  progress.subscribe((v) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(v));
    } catch {
      /* storage may be full or blocked; ignore */
    }
  });
}

export function markChapterRead(chapterId: string) {
  progress.update((p) => ({
    ...p,
    chaptersRead: { ...p.chaptersRead, [chapterId]: new Date().toISOString() }
  }));
}

export function saveQuizResult(result: QuizResult) {
  progress.update((p) => ({
    ...p,
    quizzes: { ...p.quizzes, [result.quizId]: result }
  }));
}

export function getQuizResult(quizId: string): QuizResult | undefined {
  return get(progress).quizzes[quizId];
}

export function clearProgress() {
  progress.set(initial);
}
