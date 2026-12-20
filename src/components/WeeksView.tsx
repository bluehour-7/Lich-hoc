import { useMemo, useState } from 'react';
import { Check, RotateCcw, Search, X } from 'lucide-react';
import {
  SUBJECT_SHORT,
  WEEKS,
  getTodayISO,
  type SubjectCode,
} from '../data/studyPlan';
import type { TaskChecks } from '../hooks/usePersistentState';

interface WeeksViewProps {
  checks: TaskChecks;
  onToggleTask: (taskId: string) => void;
  onResetWeek: (taskIds: string[]) => void;
  selectedWeekId: string;
  onSelectWeek: (weekId: string) => void;
}

const FILTER_OPTIONS: { id: 'ALL' | SubjectCode; label: string }[] = [
  { id: 'ALL', label: 'Tất cả' },
  { id: 'NLM', label: 'NLM' },
  { id: 'VLH', label: 'Vật liệu học' },
  { id: 'SBVL', label: 'SBVL' },
  { id: 'KTCT', label: 'KTCT' },
  { id: 'EXAM', label: 'Ngày thi' },
];

export function WeeksView({
  checks,
  onToggleTask,
  onResetWeek,
  selectedWeekId,
  onSelectWeek,
}: WeeksViewProps) {
  const [subjectFilter, setSubjectFilter] = useState<'ALL' | SubjectCode>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  const todayISO = getTodayISO();
  const activeWeek = WEEKS.find((w) => w.id === selectedWeekId) ?? WEEKS[0];

  const weekTaskIds = useMemo(
    () => activeWeek.days.flatMap((d) => d.tasks.map((t) => t.id)),
    [activeWeek],
  );
  const weekDoneCount = weekTaskIds.filter((id) => checks[id]).length;
  const weekPct =
    weekTaskIds.length > 0
      ? Math.round((weekDoneCount / weekTaskIds.length) * 100)
      : 0;

  const filteredDays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return activeWeek.days
      .map((day) => {
        const tasks = day.tasks.filter((task) => {
          const matchesSubject =
            subjectFilter === 'ALL' || task.subjects.includes(subjectFilter);
          const matchesQuery =
            !q ||
            task.text.toLowerCase().includes(q) ||
            day.title.toLowerCase().includes(q) ||
            day.tag.toLowerCase().includes(q) ||
            (task.time?.toLowerCase().includes(q) ?? false);
          return matchesSubject && matchesQuery;
        });
        return { ...day, tasks };
      })
      .filter((day) => day.tasks.length > 0);
  }, [activeWeek, subjectFilter, searchQuery]);

  const handleConfirmReset = () => {
    onResetWeek(weekTaskIds);
    setConfirmReset(false);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2]">
          Lịch từng tuần
        </h1>
        <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
          Đánh dấu hoàn thành cho cả 6 tuần. Tiến độ được tự động lưu trên trình duyệt của bạn.
        </p>
      </div>

      {/* Week Selector Tabs */}
      <div className="overflow-x-auto pb-1 -mx-1 px-1">
        <div
          className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#ECEFF3] dark:bg-[#161F2A] min-w-full sm:min-w-0"
          role="tablist"
          aria-label="Chọn tuần học"
        >
          {WEEKS.map((week) => {
            const ids = week.days.flatMap((d) => d.tasks.map((t) => t.id));
            const done = ids.filter((id) => checks[id]).length;
            const active = week.id === activeWeek.id;
            return (
              <button
                key={week.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  onSelectWeek(week.id);
                  setConfirmReset(false);
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                  active
                    ? 'bg-white dark:bg-[#0B1117] text-[#141A21] dark:text-[#E8EDF2] shadow-xs'
                    : 'text-[#5B6673] dark:text-[#98A4B3] hover:text-[#141A21] dark:hover:text-[#E8EDF2]'
                }`}
              >
                <span>{week.title}</span>
                <span className="font-mono text-[11px] tabular-nums opacity-75">
                  {done}/{ids.length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((opt) => {
            const active = subjectFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSubjectFilter(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#166543] text-white dark:bg-[#47C18C] dark:text-[#0B1117]'
                    : 'bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] text-[#4B5563] dark:text-[#A3AFBE] hover:bg-[#F2F4F7] dark:hover:bg-[#1A2430]'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-64 shrink-0">
          <Search className="w-4 h-4 text-[#6B7280] dark:text-[#7E8B9B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm trong tuần này..."
            className="w-full pl-9 pr-8 py-2 rounded-lg text-sm bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] text-[#141A21] dark:text-[#E8EDF2] placeholder:text-[#88929E] dark:placeholder:text-[#64748B]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Xóa từ khóa tìm kiếm"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#141A21] dark:hover:text-[#E8EDF2] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Main Week Sheet — flat single-elevation surface */}
      <section className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl overflow-hidden">
        {/* Week Header */}
        <div className="p-6 border-b border-[#E4E7EC] dark:border-[#222E3C] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="space-y-1.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B6673] dark:text-[#98A4B3]">
                <span className="font-mono tabular-nums">{activeWeek.range}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {weekDoneCount}/{weekTaskIds.length} mục xong ({weekPct}%)
                </span>
              </div>
              <h2 className="text-xl font-bold text-[#141A21] dark:text-[#E8EDF2]">
                {activeWeek.title}: {activeWeek.range}
              </h2>
              <p className="text-sm text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
                {activeWeek.summary}
              </p>
            </div>

            {weekDoneCount > 0 && (
              <div className="shrink-0">
                {confirmReset ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handleConfirmReset}
                      className="px-3 py-1.5 rounded-lg bg-[#B92630] text-white text-xs font-semibold hover:opacity-90 cursor-pointer whitespace-nowrap"
                    >
                      Xác nhận đặt lại
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-3 py-1.5 rounded-lg bg-[#F2F4F7] dark:bg-[#1C2633] text-[#374151] dark:text-[#CBD5E1] text-xs font-medium cursor-pointer whitespace-nowrap"
                    >
                      Hủy
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmReset(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#E4E7EC] dark:border-[#2C3A4B] text-xs font-medium text-[#5B6673] dark:text-[#98A4B3] hover:text-[#141A21] dark:hover:text-[#E8EDF2] hover:bg-[#F7F8FA] dark:hover:bg-[#1A2430] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Đặt lại {activeWeek.title}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="h-1.5 w-full rounded-full bg-[#ECEFF3] dark:bg-[#222E3C] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#166543] dark:bg-[#47C18C] transition-all duration-300"
              style={{ width: `${weekPct}%` }}
            />
          </div>
        </div>

        {/* Day List */}
        {filteredDays.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
              Không có mục nào khớp với bộ lọc hiện tại trong {activeWeek.title}.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubjectFilter('ALL');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg text-xs font-semibold bg-[#F2F4F7] dark:bg-[#1A2430] text-[#141A21] dark:text-[#E8EDF2] hover:bg-[#E5E9EF] dark:hover:bg-[#243242] cursor-pointer"
            >
              Xóa bộ lọc
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
            {filteredDays.map((day) => {
              const isToday = day.dateISO === todayISO;
              const isExam = day.dayType === 'exam';
              const isSpecial =
                day.dayType === 'holiday' || day.dayType === 'check';

              return (
                <div
                  key={day.dateISO}
                  className={`p-5 sm:p-6 transition-colors ${
                    isToday
                      ? 'bg-[#166543]/[0.04] dark:bg-[#47C18C]/[0.06]'
                      : isExam
                        ? 'bg-[#B92630]/[0.04] dark:bg-[#F87171]/[0.06]'
                        : ''
                  }`}
                >
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                    {/* Day Label Column */}
                    <div className="md:col-span-4 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3
                          className={`text-sm font-semibold ${
                            isExam
                              ? 'text-[#B92630] dark:text-[#F87171]'
                              : 'text-[#141A21] dark:text-[#E8EDF2]'
                          }`}
                        >
                          {day.title}
                        </h3>
                        {isToday && (
                          <span className="text-xs font-semibold text-[#166543] dark:text-[#47C18C]">
                            · Hôm nay
                          </span>
                        )}
                      </div>
                      <p
                        className={`text-xs ${
                          isExam
                            ? 'font-semibold text-[#B92630] dark:text-[#F87171]'
                            : isSpecial
                              ? 'font-medium text-[#B45309] dark:text-[#FBBF24]'
                              : 'text-[#5B6673] dark:text-[#98A4B3]'
                        }`}
                      >
                        {day.tag}
                      </p>
                    </div>

                    {/* Tasks Column */}
                    <ul className="md:col-span-8 space-y-3">
                      {day.tasks.map((task) => {
                        const done = Boolean(checks[task.id]);
                        return (
                          <li key={task.id}>
                            <label className="flex items-start gap-3 cursor-pointer group">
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
                                <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B6673] dark:text-[#98A4B3]">
                                  {task.time && (
                                    <span className="font-mono tabular-nums font-medium text-[#374151] dark:text-[#CBD5E1]">
                                      {task.time}
                                    </span>
                                  )}
                                  {task.time && <span aria-hidden="true">·</span>}
                                  <span>
                                    {task.subjects
                                      .map((s) => SUBJECT_SHORT[s])
                                      .join(' / ')}
                                  </span>
                                </div>
                                <p
                                  className={`text-sm leading-relaxed transition-colors ${
                                    done
                                      ? 'line-through text-[#88929E] dark:text-[#64748B]'
                                      : 'text-[#1F2933] dark:text-[#E2E8F0]'
                                  }`}
                                >
                                  {task.text}
                                </p>
                              </div>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
