import { ArrowRight, Check } from 'lucide-react';
import {
  EXAMS,
  PHASES,
  WEEKS,
  getDaysUntil,
  getTodayISO,
} from '../data/studyPlan';
import type { TaskChecks } from '../hooks/usePersistentState';
import { TimerCard, type TimerController } from './TimerCard';
import type { ViewId } from './Sidebar';

interface OverviewViewProps {
  checks: TaskChecks;
  onToggleTask: (taskId: string) => void;
  timer: TimerController;
  onNavigate: (view: ViewId, weekId?: string) => void;
  dueWrongCount: number;
}

export function OverviewView({
  checks,
  onToggleTask,
  timer,
  onNavigate,
  dueWrongCount,
}: OverviewViewProps) {
  const todayISO = getTodayISO();

  // Locate today's exact day block, or fall back to the next upcoming study day
  let currentDayInfo = WEEKS.flatMap((week) =>
    week.days.map((day) => ({ week, day })),
  ).find(({ day }) => day.dateISO === todayISO);

  let isExactToday = Boolean(currentDayInfo);

  if (!currentDayInfo) {
    currentDayInfo =
      WEEKS.flatMap((week) =>
        week.days.map((day) => ({ week, day })),
      ).find(({ day }) => day.dateISO > todayISO) ?? {
        week: WEEKS[0],
        day: WEEKS[0].days[WEEKS[0].days.length - 1],
      };
    isExactToday = false;
  }

  const activePhase =
    PHASES.find((p) => todayISO >= p.startISO && todayISO <= p.endISO) ??
    PHASES[0];

  const upcomingExam =
    EXAMS.map((exam) => ({ exam, days: getDaysUntil(exam.dateISO) })).find(
      (item) => item.days >= 0,
    ) ?? null;

  const weekTasks = currentDayInfo.week.days.flatMap((d) => d.tasks);
  const weekDone = weekTasks.filter((t) => checks[t.id]).length;

  return (
    <div className="space-y-8">
      {/* Greeting Header — subtle warm nod to original winter mascot */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#5B6673] dark:text-[#98A4B3]">
            <span>Giai đoạn hiện tại: {activePhase.title} ({activePhase.range})</span>
            <span aria-hidden="true">·</span>
            <span>
              {currentDayInfo.week.title}: {weekDone}/{weekTasks.length} mục xong
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2]">
            Kế hoạch ôn thi tháng 1/2027
          </h1>
          <p className="text-sm sm:text-base text-[#5B6673] dark:text-[#98A4B3]">
            {upcomingExam
              ? `Môn thi gần nhất là ${upcomingExam.exam.name} (${upcomingExam.exam.displayDate}), còn ${upcomingExam.days} ngày. Giữ nhịp đều đặn từng khối học nhỏ.`
              : 'Chúc mừng bạn đã hoàn thành trọn vẹn kỳ thi tháng 1/2027.'}
          </p>
        </div>

        {/* Minimal flat winter mascot SVG */}
        <div
          className="hidden sm:flex items-center gap-3 shrink-0"
          aria-hidden="true"
        >
          <div className="w-16 h-16 rounded-xl bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] grid place-items-center p-2">
            <svg
              width="48"
              height="48"
              viewBox="0 0 96 96"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M32 30 C25 22, 20 16, 22 10 M25 20 L18 18 M28 24 L33 17"
                stroke="#8c5832"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <path
                d="M64 30 C71 22, 76 16, 74 10 M71 20 L78 18 M68 24 L63 17"
                stroke="#8c5832"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
              <ellipse
                cx="24"
                cy="36"
                rx="7"
                ry="4.5"
                transform="rotate(-25 24 36)"
                fill="#b87a4b"
              />
              <ellipse
                cx="72"
                cy="36"
                rx="7"
                ry="4.5"
                transform="rotate(25 72 36)"
                fill="#b87a4b"
              />
              <circle cx="48" cy="46" r="22" fill="#c98b5b" />
              <ellipse cx="48" cy="53" rx="13" ry="10" fill="#f3d6bc" />
              <path
                d="M32 30 C35 14, 58 12, 65 28 Z"
                fill="#b92630"
              />
              <path
                d="M62 21 C70 22, 74 28, 72 33"
                stroke="#b92630"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <circle cx="73" cy="34" r="5" fill="#ffffff" />
              <rect x="29" y="27" width="38" height="7" rx="3.5" fill="#ffffff" />
              <circle cx="40" cy="43" r="2.6" fill="#1b2420" />
              <circle cx="56" cy="43" r="2.6" fill="#1b2420" />
              <circle cx="48" cy="50" r="4.2" fill="#d92b3a" />
              <path
                d="M44 56 Q48 59.5 52 56"
                stroke="#5c3820"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M24 72 L48 76 L72 72 L72 86 L48 90 L24 86 Z"
                fill="#166543"
              />
              <path
                d="M26 70 L48 74 L70 70 L70 83 L48 87 L26 83 Z"
                fill="#fffdf9"
              />
              <line
                x1="48"
                y1="74"
                x2="48"
                y2="87"
                stroke="#d49b2b"
                strokeWidth="2"
              />
            </svg>
          </div>
        </div>
      </section>

      {/* Full-width 4-Column Exam Countdown Strip */}
      <section aria-label="Đếm ngược ngày thi">
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {EXAMS.map((exam) => {
            const days = getDaysUntil(exam.dateISO);
            const isPast = days < 0;
            const isToday = days === 0;
            const isUrgent = days > 0 && days <= 7;
            return (
              <div
                key={exam.id}
                className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs text-[#5B6673] dark:text-[#98A4B3]">
                      {exam.format} · {exam.displayDate}
                    </p>
                    <h2 className="text-base font-semibold text-[#141A21] dark:text-[#E8EDF2] mt-1 leading-snug">
                      {exam.name}
                    </h2>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-3 pt-3 border-t border-[#ECEFF3] dark:border-[#1E2A38]">
                  <p className="text-xs text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
                    {exam.note}
                  </p>
                  <div className="text-right shrink-0">
                    <span
                      className={`block font-mono text-2xl font-bold leading-none tabular-nums ${
                        isPast
                          ? 'text-[#5B6673] dark:text-[#7E8B9B]'
                          : isToday || isUrgent
                            ? 'text-[#B92630] dark:text-[#F87171]'
                            : 'text-[#141A21] dark:text-[#E8EDF2]'
                      }`}
                    >
                      {isPast ? 'Xong' : isToday ? 'Nay' : days}
                    </span>
                    <span className="block text-xs text-[#5B6673] dark:text-[#98A4B3] mt-1">
                      {isPast ? 'đã qua' : isToday ? 'thi hôm nay' : 'ngày nữa'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main 2-Column Workspace Split */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-stretch">
        {/* Left: Today's Schedule & Weekly Actions */}
        <div className="xl:col-span-7 bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#166543] dark:text-[#47C18C]">
                  {isExactToday ? 'Hôm nay' : 'Ngày kế tiếp'} ·{' '}
                  {currentDayInfo.day.tag}
                </p>
                <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2] mt-1">
                  {currentDayInfo.day.title} ({currentDayInfo.week.title})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('weeks', currentDayInfo.week.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166543] dark:text-[#47C18C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Xem cả tuần</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <ul className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
              {currentDayInfo.day.tasks.map((task) => {
                const done = Boolean(checks[task.id]);
                return (
                  <li key={task.id} className="py-3.5 first:pt-0 last:pb-0">
                    <label className="flex items-start gap-3.5 cursor-pointer group">
                      <span className="mt-0.5 relative flex items-center justify-center shrink-0">
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() => onToggleTask(task.id)}
                          className="peer sr-only"
                        />
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
                            done
                              ? 'bg-[#166543] border-[#166543] dark:bg-[#47C18C] dark:border-[#47C18C]'
                              : 'bg-white dark:bg-[#0F161E] border-[#CBD2D9] dark:border-[#334155] group-hover:border-[#166543] dark:group-hover:border-[#47C18C]'
                          }`}
                        >
                          {done && (
                            <Check className="w-3.5 h-3.5 text-white dark:text-[#0B1117] stroke-[2.75]" />
                          )}
                        </span>
                      </span>
                      <div className="space-y-1 min-w-0">
                        {task.time && (
                          <span className="block font-mono text-xs text-[#5B6673] dark:text-[#98A4B3] tabular-nums">
                            {task.time}
                          </span>
                        )}
                        <span
                          className={`block text-sm leading-relaxed transition-colors ${
                            done
                              ? 'line-through text-[#88929E] dark:text-[#64748B]'
                              : 'text-[#1F2933] dark:text-[#E2E8F0]'
                          }`}
                        >
                          {task.text}
                        </span>
                      </div>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Quick Secondary Links Strip */}
          <div className="pt-5 border-t border-[#ECEFF3] dark:border-[#1E2A38] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onNavigate('rhythm')}
              className="text-left p-3.5 rounded-lg bg-[#F7F8FA] dark:bg-[#0F161E] hover:bg-[#EFF2F6] dark:hover:bg-[#17212C] transition-colors cursor-pointer"
            >
              <span className="block text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                Nhịp sinh học ngày nghỉ / đi học
              </span>
              <span className="block text-xs text-[#5B6673] dark:text-[#98A4B3] mt-1">
                Khung ngủ trưa 20–25 phút & lịch giờ cố định.
              </span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('wrong-notes')}
              className="text-left p-3.5 rounded-lg bg-[#F7F8FA] dark:bg-[#0F161E] hover:bg-[#EFF2F6] dark:hover:bg-[#17212C] transition-colors cursor-pointer"
            >
              <span className="block text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                Sổ câu sai (nhắc lại sau 3 ngày)
              </span>
              <span className="block text-xs text-[#5B6673] dark:text-[#98A4B3] mt-1">
                {dueWrongCount > 0
                  ? `${dueWrongCount} câu đã đến hạn làm lại.`
                  : 'Ghi câu ✗ để hệ thống tự hẹn ngày ôn lại.'}
              </span>
            </button>
          </div>
        </div>

        {/* Right: Circular Focus / Nap Timer */}
        <div className="xl:col-span-5 flex flex-col">
          <div className="flex-1 [&>div]:h-full">
            <TimerCard timer={timer} />
          </div>
        </div>
      </section>

      {/* Four Phases Roadmap Strip */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
            Bốn giai đoạn ôn tập
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('strategy')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166543] dark:text-[#47C18C] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Xem chiến lược</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {PHASES.map((phase, idx) => {
            const isCurrent = phase.id === activePhase.id;
            return (
              <div
                key={phase.id}
                className={`bg-white dark:bg-[#131B24] border rounded-xl p-5 space-y-2 ${
                  isCurrent
                    ? 'border-[#166543]/50 dark:border-[#47C18C]/50'
                    : 'border-[#E4E7EC] dark:border-[#222E3C]'
                }`}
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#5B6673] dark:text-[#98A4B3]">
                  <span className="font-mono tabular-nums">{phase.range}</span>
                  {isCurrent && (
                    <span className="font-medium text-[#166543] dark:text-[#47C18C]">
                      Hiện tại
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                  {`0${idx + 1}. ${phase.title}`}
                </h3>
                <p className="text-xs text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
