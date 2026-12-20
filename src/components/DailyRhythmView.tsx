import { useState } from 'react';
import { AlarmClock, Play } from 'lucide-react';
import {
  DAY_OFF_SCHEDULE,
  NAP_INTRO,
  NAP_NOTE,
  NAP_TIPS,
  SCHOOL_DAY_SCHEDULE,
  type DailySchedule,
} from '../data/studyPlan';

interface DailyRhythmViewProps {
  onStartMinutes: (minutes: number) => void;
}

export function DailyRhythmView({ onStartMinutes }: DailyRhythmViewProps) {
  const [mobileTab, setMobileTab] = useState<'school' | 'off'>('school');

  const renderScheduleCard = (schedule: DailySchedule) => (
    <section
      key={schedule.id}
      className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl overflow-hidden flex flex-col justify-between"
    >
      <div>
        <div className="p-6 border-b border-[#E4E7EC] dark:border-[#222E3C] space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2]">
              {schedule.title}
            </h2>
            <span className="text-xs text-[#5B6673] dark:text-[#98A4B3]">
              {schedule.daysLabel}
            </span>
          </div>
          <p className="text-sm text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
            {schedule.summary}
          </p>
        </div>

        <ul className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
          {schedule.slots.map((slot) => {
            const quickMinutes = slot.isNap
              ? schedule.id === 'school'
                ? 20
                : 25
              : slot.isFocus
                ? schedule.id === 'school'
                  ? 80
                  : 90
                : null;

            return (
              <li
                key={slot.time}
                className={`px-6 py-3.5 grid grid-cols-1 sm:grid-cols-[124px_1fr] gap-1.5 sm:gap-4 items-baseline ${
                  slot.isFocus
                    ? 'bg-[#166543]/[0.04] dark:bg-[#47C18C]/[0.06]'
                    : slot.isNap
                      ? 'bg-[#B45309]/[0.04] dark:bg-[#FBBF24]/[0.05]'
                      : ''
                }`}
              >
                <span
                  className={`font-mono text-xs font-semibold tabular-nums ${
                    slot.isFocus
                      ? 'text-[#166543] dark:text-[#47C18C]'
                      : slot.isNap
                        ? 'text-[#B45309] dark:text-[#FBBF24]'
                        : 'text-[#5B6673] dark:text-[#98A4B3]'
                  }`}
                >
                  {slot.time}
                </span>
                <div className="space-y-2">
                  <p className="text-sm text-[#1F2933] dark:text-[#E2E8F0] leading-relaxed">
                    {slot.activity}
                  </p>
                  {quickMinutes && (
                    <button
                      type="button"
                      onClick={() => onStartMinutes(quickMinutes)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#166543] dark:text-[#47C18C] hover:underline cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>Bấm giờ {quickMinutes} phút</span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="px-6 py-4 bg-[#F7F8FA] dark:bg-[#0F161E] border-t border-[#E4E7EC] dark:border-[#222E3C]">
        <p className="text-xs text-[#4B5563] dark:text-[#A3AFBE] leading-relaxed">
          Lưu ý: {schedule.note}
        </p>
      </div>
    </section>
  );

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2]">
          Nhịp sinh học hàng ngày
        </h1>
        <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
          Hai khung giờ cố định giúp giữ năng lượng ổn định và không học dồn vào buổi tối.
        </p>
      </div>

      {/* Mobile Tab Switcher */}
      <div className="flex xl:hidden items-center gap-1 p-1 rounded-xl bg-[#ECEFF3] dark:bg-[#161F2A]">
        <button
          type="button"
          onClick={() => setMobileTab('school')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            mobileTab === 'school'
              ? 'bg-white dark:bg-[#0B1117] text-[#141A21] dark:text-[#E8EDF2]'
              : 'text-[#5B6673] dark:text-[#98A4B3]'
          }`}
        >
          Ngày đi học (T2, 3, 6)
        </button>
        <button
          type="button"
          onClick={() => setMobileTab('off')}
          className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
            mobileTab === 'off'
              ? 'bg-white dark:bg-[#0B1117] text-[#141A21] dark:text-[#E8EDF2]'
              : 'text-[#5B6673] dark:text-[#98A4B3]'
          }`}
        >
          Ngày nghỉ (T4, 5, 7, CN)
        </button>
      </div>

      {/* Desktop Side-by-Side Comparison */}
      <div className="hidden xl:grid xl:grid-cols-2 gap-6 items-stretch">
        {renderScheduleCard(SCHOOL_DAY_SCHEDULE)}
        {renderScheduleCard(DAY_OFF_SCHEDULE)}
      </div>

      {/* Mobile Single Active Card */}
      <div className="xl:hidden">
        {mobileTab === 'school'
          ? renderScheduleCard(SCHOOL_DAY_SCHEDULE)
          : renderScheduleCard(DAY_OFF_SCHEDULE)}
      </div>

      {/* Nap Without Oversleeping Guide */}
      <section className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-6 space-y-5">
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1.5 max-w-3xl">
            <h2 className="text-lg font-semibold text-[#141A21] dark:text-[#E8EDF2] flex items-center gap-2.5">
              <AlarmClock className="w-5 h-5 text-[#B45309] dark:text-[#FBBF24] shrink-0" />
              <span>Ngủ trưa mà không ngủ quên</span>
            </h2>
            <p className="text-sm text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
              {NAP_INTRO}
            </p>
          </div>
        </div>

        <ol className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
          {NAP_TIPS.map((tip, idx) => (
            <li
              key={tip.lead}
              className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-4"
            >
              <span className="font-mono text-xs font-semibold tabular-nums text-[#5B6673] dark:text-[#98A4B3] mt-0.5 shrink-0 w-5">
                0{idx + 1}
              </span>
              <p className="text-sm text-[#1F2933] dark:text-[#E2E8F0] leading-relaxed">
                <strong className="font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                  {tip.lead}
                </strong>{' '}
                {tip.body}
              </p>
            </li>
          ))}
        </ol>

        <div className="p-4 rounded-lg bg-[#F7F8FA] dark:bg-[#0F161E] border border-[#E4E7EC] dark:border-[#222E3C]">
          <p className="text-sm text-[#374151] dark:text-[#CBD5E1] leading-relaxed">
            {NAP_NOTE}
          </p>
        </div>
      </section>
    </div>
  );
}
