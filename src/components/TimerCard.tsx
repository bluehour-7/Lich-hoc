import {
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { TIMER_PRESETS, type TimerPreset } from '../data/studyPlan';

export interface TimerController {
  activePreset: TimerPreset;
  isRunning: boolean;
  isFinished: boolean;
  soundEnabled: boolean;
  progress: number;
  formattedTime: string;
  selectPreset: (preset: TimerPreset, autoStart?: boolean) => void;
  toggle: () => void;
  reset: () => void;
  toggleSound: () => void;
}

interface TimerCardProps {
  timer: TimerController;
  compact?: boolean;
}

export function TimerCard({ timer, compact = false }: TimerCardProps) {
  const size = compact ? 156 : 188;
  const strokeWidth = 7;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - timer.progress);

  const ringColor = timer.isFinished
    ? '#B92630'
    : timer.activePreset.id.includes('nap')
      ? '#B45309'
      : '#166543';

  return (
    <div className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-6 flex flex-col justify-between gap-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-[#141A21] dark:text-[#E8EDF2]">
            Đồng hồ phiên học
          </h2>
          <p className="text-sm text-[#5B6673] dark:text-[#98A4B3] mt-0.5">
            {timer.activePreset.description}
          </p>
        </div>
        <button
          type="button"
          onClick={timer.toggleSound}
          aria-label={timer.soundEnabled ? 'Tắt chuông báo' : 'Bật chuông báo'}
          title={timer.soundEnabled ? 'Đang bật chuông báo nhẹ' : 'Đang tắt chuông báo'}
          className="p-2 rounded-lg text-[#5B6673] dark:text-[#98A4B3] hover:bg-[#F2F4F7] dark:hover:bg-[#1B2633] transition-colors shrink-0 cursor-pointer"
        >
          {timer.soundEnabled ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Circular Countdown Ring */}
      <div className="flex flex-col items-center justify-center py-1">
        <div
          className="relative grid place-items-center"
          style={{ width: size, height: size }}
        >
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="-rotate-90"
            aria-hidden="true"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              className="stroke-[#ECEFF3] dark:stroke-[#222E3C]"
              strokeWidth={strokeWidth}
            />
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={ringColor}
              strokeWidth={strokeWidth}
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-300 ease-out dark:opacity-90"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
            <span className="font-mono text-3xl sm:text-4xl font-semibold tracking-tight tabular-nums text-[#141A21] dark:text-[#E8EDF2]">
              {timer.isFinished ? 'Xong!' : timer.formattedTime}
            </span>
            <span className="text-xs text-[#5B6673] dark:text-[#98A4B3] mt-1.5 leading-snug max-w-[126px]">
              {timer.activePreset.label}
            </span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        <div className="flex items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={timer.toggle}
            className="flex-1 max-w-[180px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#166543] dark:bg-[#47C18C] text-white dark:text-[#0B1117] text-sm font-semibold hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
          >
            {timer.isRunning ? (
              <>
                <Pause className="w-4 h-4" />
                <span>Tạm dừng</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4" />
                <span>{timer.isFinished ? 'Chạy lại' : 'Bắt đầu'}</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={timer.reset}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D8DEE6] dark:border-[#2C3A4B] bg-white dark:bg-[#131B24] text-[#374151] dark:text-[#CBD5E1] text-sm font-medium hover:bg-[#F2F4F7] dark:hover:bg-[#1B2633] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Đặt lại</span>
          </button>
        </div>

        {/* Presets */}
        <div className="pt-4 border-t border-[#E4E7EC] dark:border-[#222E3C]">
          <div className="flex flex-wrap justify-center gap-1.5">
            {TIMER_PRESETS.map((preset) => {
              const active = timer.activePreset.id === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => timer.selectPreset(preset)}
                  className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#141A21] text-white dark:bg-[#E8EDF2] dark:text-[#0B1117]'
                      : 'bg-[#F2F4F7] text-[#4B5563] hover:bg-[#E5E9EF] dark:bg-[#18222E] dark:text-[#A3AFBE] dark:hover:bg-[#223041]'
                  }`}
                >
                  {preset.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

interface TimerModalProps {
  open: boolean;
  onClose: () => void;
  timer: TimerController;
}

export function TimerModal({ open, onClose, timer }: TimerModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Đồng hồ phiên học"
    >
      <div
        className="fixed inset-0 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng đồng hồ"
          className="absolute -top-11 right-0 p-2 rounded-lg bg-white/95 dark:bg-[#131B24] text-[#374151] dark:text-[#E8EDF2] hover:bg-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
        <TimerCard timer={timer} />
      </div>
    </div>
  );
}
