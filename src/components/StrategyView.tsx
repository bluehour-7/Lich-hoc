import { Play } from 'lucide-react';
import {
  PHASES,
  STUDY_METHODS,
  STUDY_METHODS_NOTE,
  THREE_STEPS,
  THREE_STEPS_INTRO,
  THREE_STEPS_SUMMARY,
  WEEKLY_RHYTHM,
  WEEKLY_RHYTHM_INTRO,
  getTodayISO,
} from '../data/studyPlan';

interface StrategyViewProps {
  onStartMinutes: (minutes: number) => void;
}

export function StrategyView({ onStartMinutes }: StrategyViewProps) {
  const todayISO = getTodayISO();

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2]">
          Chiến lược ôn tập
        </h1>
        <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
          Tổng quan 4 giai đoạn, nhịp tuần tóm tắt, cách học từng môn và quy tắc làm mỗi câu theo 3 nấc.
        </p>
      </div>

      {/* 3-Step Problem Method — highlighted interactive tool */}
      <section className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-6 space-y-6">
        <div className="space-y-1.5 max-w-3xl">
          <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
            Làm mỗi câu theo 3 nấc
          </h2>
          <p className="text-sm text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
            {THREE_STEPS_INTRO}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {THREE_STEPS.map((item) => (
            <div
              key={item.step}
              className="p-5 rounded-xl bg-[#F7F8FA] dark:bg-[#0F161E] border border-[#ECEFF3] dark:border-[#1E2A38] flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs text-[#5B6673] dark:text-[#98A4B3]">
                  <span className="font-semibold text-[#166543] dark:text-[#47C18C]">
                    {item.step}
                  </span>
                  <span className="font-mono tabular-nums">{item.duration}</span>
                </div>
                <h3 className="text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#A3AFBE] leading-relaxed">
                  {item.detail}
                </p>
              </div>
              {item.presetMinutes && (
                <button
                  type="button"
                  onClick={() => onStartMinutes(item.presetMinutes!)}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D8DEE6] dark:border-[#2C3A4B] bg-white dark:bg-[#131B24] text-xs font-semibold text-[#141A21] dark:text-[#E8EDF2] hover:bg-[#EFF2F6] dark:hover:bg-[#1A2430] transition-colors cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 text-[#166543] dark:text-[#47C18C]" />
                  <span>Bấm giờ {item.presetMinutes} phút</span>
                </button>
              )}
            </div>
          ))}
        </div>

        <p className="text-sm text-[#374151] dark:text-[#CBD5E1] leading-relaxed pt-4 border-t border-[#ECEFF3] dark:border-[#1E2A38]">
          {THREE_STEPS_SUMMARY}
        </p>
      </section>

      {/* Study Methods by Subject */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
          Cách học từng môn
        </h2>
        <div className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl overflow-hidden">
          <div className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
            {STUDY_METHODS.map((method) => (
              <div
                key={method.subject}
                className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <div className="md:col-span-4 space-y-0.5">
                  <h3 className="text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                    {method.subject}
                  </h3>
                  <p className="text-xs text-[#5B6673] dark:text-[#98A4B3]">
                    {method.type}
                  </p>
                </div>
                <p className="md:col-span-8 text-sm text-[#374151] dark:text-[#CBD5E1] leading-relaxed">
                  {method.description}
                </p>
              </div>
            ))}
          </div>
          <div className="px-5 sm:px-6 py-4 bg-[#F7F8FA] dark:bg-[#0F161E] border-t border-[#E4E7EC] dark:border-[#222E3C]">
            <p className="text-xs sm:text-sm text-[#4B5563] dark:text-[#A3AFBE] leading-relaxed">
              {STUDY_METHODS_NOTE}
            </p>
          </div>
        </div>
      </section>

      {/* 4 Phases */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
          Bốn giai đoạn đến ngày thi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PHASES.map((phase, idx) => {
            const isCurrent =
              todayISO >= phase.startISO && todayISO <= phase.endISO;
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
                  <span>
                    {isCurrent ? 'Đang diễn ra' : phase.emphasis}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                  {`0${idx + 1}. ${phase.title}`}
                </h3>
                <p className="text-sm text-[#4B5563] dark:text-[#A3AFBE] leading-relaxed">
                  {phase.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Weekly Rhythm Summary */}
      <section className="space-y-4">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
            Nhịp tuần tóm tắt đến ngày thi
          </h2>
          <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
            {WEEKLY_RHYTHM_INTRO}
          </p>
        </div>

        <div className="space-y-5">
          {WEEKLY_RHYTHM.map((group) => (
            <div
              key={group.title}
              className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl overflow-hidden"
            >
              <div className="px-6 py-4 border-b border-[#E4E7EC] dark:border-[#222E3C] flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                  {group.title}
                </h3>
                <span className="text-xs text-[#5B6673] dark:text-[#98A4B3]">
                  {group.range}
                </span>
              </div>
              <div className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
                {group.rows.map((row) => (
                  <div
                    key={row.day}
                    className={`px-6 py-3 grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-1 sm:gap-4 items-baseline ${
                      row.isExam
                        ? 'bg-[#B92630]/[0.04] dark:bg-[#F87171]/[0.06]'
                        : ''
                    }`}
                  >
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        row.isExam
                          ? 'text-[#B92630] dark:text-[#F87171]'
                          : 'text-[#166543] dark:text-[#47C18C]'
                      }`}
                    >
                      {row.day}
                    </span>
                    <span className="text-sm text-[#1F2933] dark:text-[#E2E8F0] leading-relaxed">
                      {row.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
