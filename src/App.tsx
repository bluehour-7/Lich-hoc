import { useMemo, useState } from 'react';
import { Menu, Timer } from 'lucide-react';
import { DailyRhythmView } from './components/DailyRhythmView';
import { OverviewView } from './components/OverviewView';
import { Sidebar, type ViewId } from './components/Sidebar';
import { StrategyView } from './components/StrategyView';
import { TimerModal } from './components/TimerCard';
import { WeeksView } from './components/WeeksView';
import { WrongQuestionsView } from './components/WrongQuestionsView';
import { WEEKS, getTodayISO } from './data/studyPlan';
import {
  useTaskChecks,
  useTheme,
  useWrongQuestions,
} from './hooks/usePersistentState';
import { useTimer } from './hooks/useTimer';
import { downloadStandaloneHtml } from './utils/exportStandaloneHtml';

const VIEW_TITLES: Record<ViewId, string> = {
  overview: 'Tổng quan',
  weeks: 'Lịch từng tuần',
  rhythm: 'Nhịp sinh học',
  strategy: 'Chiến lược ôn',
  'wrong-notes': 'Sổ câu sai',
};

function getInitialWeekId(): string {
  const todayISO = getTodayISO();
  const current = WEEKS.find(
    (w) => todayISO >= w.startISO && todayISO <= w.endISO,
  );
  return current?.id ?? WEEKS[0].id;
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('overview');
  const [selectedWeekId, setSelectedWeekId] = useState<string>(getInitialWeekId);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [timerModalOpen, setTimerModalOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { checks, toggleTask, resetWeek } = useTaskChecks();
  const wrongQuestions = useWrongQuestions();
  const timer = useTimer();

  const todayISO = getTodayISO();

  const allTaskIds = useMemo(
    () => WEEKS.flatMap((w) => w.days.flatMap((d) => d.tasks.map((t) => t.id))),
    [],
  );
  const overallDone = useMemo(
    () => allTaskIds.filter((id) => checks[id]).length,
    [allTaskIds, checks],
  );

  const dueWrongCount = useMemo(
    () =>
      wrongQuestions.items.filter(
        (i) => !i.mastered && i.nextReviewISO <= todayISO,
      ).length,
    [wrongQuestions.items, todayISO],
  );

  const handleNavigate = (view: ViewId, weekId?: string) => {
    setActiveView(view);
    if (weekId) {
      setSelectedWeekId(weekId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMinutes = (minutes: number) => {
    timer.selectMinutes(minutes, true);
    setTimerModalOpen(true);
  };

  return (
    <div className="min-h-screen flex bg-[#F7F8FA] dark:bg-[#0B1117] text-[#141A21] dark:text-[#E8EDF2]">
      <Sidebar
        activeView={activeView}
        onSelectView={(v) => handleNavigate(v)}
        theme={theme}
        onToggleTheme={toggleTheme}
        overallDone={overallDone}
        overallTotal={allTaskIds.length}
        dueWrongCount={dueWrongCount}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onDownloadHtml={() =>
          downloadStandaloneHtml({
            checks,
            wrongQuestions: wrongQuestions.items,
            theme,
          })
        }
      />

      <div className="flex-1 min-w-0 flex flex-col">
        {/* Single-row top bar */}
        <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-[#111820]/95 backdrop-blur-sm border-b border-[#E4E7EC] dark:border-[#222E3C] px-4 sm:px-8 flex items-center justify-between gap-4 no-print">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Mở menu điều hướng"
              className="lg:hidden p-2 -ml-2 rounded-lg text-[#374151] dark:text-[#CBD5E1] hover:bg-[#F2F4F7] dark:hover:bg-[#1B2633] shrink-0 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-sm min-w-0">
              <span className="hidden sm:inline text-[#6B7280] dark:text-[#7E8B9B] whitespace-nowrap">
                Tháng 1/2027
              </span>
              <span
                className="hidden sm:inline text-[#CBD2D9] dark:text-[#334155]"
                aria-hidden="true"
              >
                /
              </span>
              <span className="font-semibold text-[#141A21] dark:text-[#E8EDF2] truncate">
                {VIEW_TITLES[activeView]}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setTimerModalOpen(true)}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              timer.isRunning
                ? 'bg-[#166543] dark:bg-[#47C18C] text-white dark:text-[#0B1117]'
                : 'border border-[#D8DEE6] dark:border-[#2C3A4B] bg-white dark:bg-[#131B24] text-[#141A21] dark:text-[#E8EDF2] hover:bg-[#F2F4F7] dark:hover:bg-[#1B2633]'
            }`}
          >
            <Timer className="w-4 h-4 shrink-0" />
            <span className={timer.isRunning ? 'font-mono tabular-nums' : ''}>
              {timer.isRunning
                ? `${timer.formattedTime} · ${timer.activePreset.shortLabel}`
                : timer.isFinished
                  ? 'Hết giờ!'
                  : 'Đồng hồ học'}
            </span>
          </button>
        </header>

        {/* Main Workspace Canvas */}
        <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-8 py-8">
          {activeView === 'overview' && (
            <OverviewView
              checks={checks}
              onToggleTask={toggleTask}
              timer={timer}
              onNavigate={handleNavigate}
              dueWrongCount={dueWrongCount}
            />
          )}

          {activeView === 'weeks' && (
            <WeeksView
              checks={checks}
              onToggleTask={toggleTask}
              onResetWeek={resetWeek}
              selectedWeekId={selectedWeekId}
              onSelectWeek={setSelectedWeekId}
            />
          )}

          {activeView === 'rhythm' && (
            <DailyRhythmView onStartMinutes={handleStartMinutes} />
          )}

          {activeView === 'strategy' && (
            <StrategyView onStartMinutes={handleStartMinutes} />
          )}

          {activeView === 'wrong-notes' && (
            <WrongQuestionsView
              items={wrongQuestions.items}
              onAdd={wrongQuestions.addItem}
              onMarkReviewed={wrongQuestions.markReviewed}
              onToggleMastered={wrongQuestions.toggleMastered}
              onRemove={wrongQuestions.removeItem}
            />
          )}

          <footer className="mt-14 pt-6 border-t border-[#E4E7EC] dark:border-[#222E3C] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B7280] dark:text-[#7E8B9B]">
            <p>
              Chúc bạn giữ nhịp ôn tập đều đặn và mùa thi tháng 1 thật suôn sẻ!
            </p>
            <p className="tabular-nums">4 môn thi · 11/1 – 23/1/2027</p>
          </footer>
        </main>
      </div>

      <TimerModal
        open={timerModalOpen}
        onClose={() => setTimerModalOpen(false)}
        timer={timer}
      />
    </div>
  );
}
