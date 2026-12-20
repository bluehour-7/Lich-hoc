import { useCallback, useEffect, useState } from 'react';

const CHECKS_STORAGE_KEY = 'exam_plan_all_checks_v1';
const LEGACY_W1_KEY = 'exam_plan_w1_checks_v3';

export type TaskChecks = Record<string, boolean>;

export function useTaskChecks() {
  const [checks, setChecks] = useState<TaskChecks>(() => {
    try {
      const current = localStorage.getItem(CHECKS_STORAGE_KEY);
      if (current) {
        return JSON.parse(current) as TaskChecks;
      }
      // Migrate existing Week 1 checkboxes from the original standalone HTML file
      const legacy = localStorage.getItem(LEGACY_W1_KEY);
      if (legacy) {
        return JSON.parse(legacy) as TaskChecks;
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKS_STORAGE_KEY, JSON.stringify(checks));
    } catch {
      // Ignore storage quota errors
    }
  }, [checks]);

  const toggleTask = useCallback((taskId: string) => {
    setChecks((prev) => ({ ...prev, [taskId]: !prev[taskId] }));
  }, []);

  const resetWeek = useCallback((taskIds: string[]) => {
    setChecks((prev) => {
      const next = { ...prev };
      for (const id of taskIds) {
        delete next[id];
      }
      return next;
    });
  }, []);

  const resetAll = useCallback(() => {
    setChecks({});
    try {
      localStorage.removeItem(LEGACY_W1_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  return { checks, toggleTask, resetWeek, resetAll };
}

export type ThemeMode = 'light' | 'dark';

const THEME_KEY = 'exam_plan_theme_v1';

export function useTheme() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') {
        return saved;
      }
    } catch {
      // Ignore storage errors
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-color-scheme: dark)').matches
    ) {
      return 'dark';
    }
    return 'light';
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}

export interface WrongQuestion {
  id: string;
  subject: 'NLM' | 'VLH' | 'SBVL' | 'KTCT';
  title: string;
  note: string;
  createdISO: string;
  nextReviewISO: string;
  reviewCount: number;
  mastered: boolean;
}

const WRONG_QUESTIONS_KEY = 'exam_plan_wrong_questions_v1';

function addDaysISO(baseISO: string, days: number): string {
  const [y, m, d] = baseISO.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  const yy = dt.getFullYear();
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  const dd = String(dt.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

export function useWrongQuestions() {
  const [items, setItems] = useState<WrongQuestion[]>(() => {
    try {
      const saved = localStorage.getItem(WRONG_QUESTIONS_KEY);
      if (saved) {
        return JSON.parse(saved) as WrongQuestion[];
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(WRONG_QUESTIONS_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const addItem = useCallback(
    (subject: WrongQuestion['subject'], title: string, note: string) => {
      const now = new Date();
      const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const newItem: WrongQuestion = {
        id: `wq-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        subject,
        title: title.trim(),
        note: note.trim(),
        createdISO: todayISO,
        nextReviewISO: addDaysISO(todayISO, 3),
        reviewCount: 0,
        mastered: false,
      };
      setItems((prev) => [newItem, ...prev]);
    },
    [],
  );

  const markReviewed = useCallback((id: string) => {
    const now = new Date();
    const todayISO = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextCount = item.reviewCount + 1;
        // 3 days interval matching the study plan, then 7 days for longer retention
        const interval = nextCount === 1 ? 3 : 7;
        return {
          ...item,
          reviewCount: nextCount,
          nextReviewISO: addDaysISO(todayISO, interval),
        };
      }),
    );
  }, []);

  const toggleMastered = useCallback((id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, mastered: !item.mastered } : item,
      ),
    );
  }, []);

  const removeItem = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return { items, addItem, markReviewed, toggleMastered, removeItem };
}
