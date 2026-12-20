import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMER_PRESETS, type TimerPreset } from '../data/studyPlan';

function playGentleChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.14);
      gain.gain.setValueAtTime(0.001, now + idx * 0.14);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.14 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.14 + 0.55);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.14);
      osc.stop(now + idx * 0.14 + 0.6);
    });
  } catch {
    // Ignore audio context restrictions
  }
}

export function useTimer() {
  const [activePreset, setActivePreset] = useState<TimerPreset>(TIMER_PRESETS[0]);
  const [totalSeconds, setTotalSeconds] = useState<number>(
    TIMER_PRESETS[0].minutes * 60,
  );
  const [remaining, setRemaining] = useState<number>(
    TIMER_PRESETS[0].minutes * 60,
  );
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const endAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isRunning) {
      endAtRef.current = null;
      return;
    }

    endAtRef.current = Date.now() + remaining * 1000;

    const interval = window.setInterval(() => {
      if (endAtRef.current === null) return;
      const diff = Math.max(0, Math.round((endAtRef.current - Date.now()) / 1000));
      setRemaining(diff);
      if (diff === 0) {
        window.clearInterval(interval);
        endAtRef.current = null;
        setIsRunning(false);
        setIsFinished(true);
        if (soundEnabled) {
          playGentleChime();
        }
      }
    }, 250);

    return () => window.clearInterval(interval);
  }, [isRunning, soundEnabled]); // eslint-disable-line react-hooks/exhaustive-deps

  // Sync document title while running so user sees countdown across tabs
  useEffect(() => {
    const baseTitle = 'Kế hoạch ôn thi tháng 1/2027';
    if (isRunning) {
      const m = String(Math.floor(remaining / 60)).padStart(2, '0');
      const s = String(remaining % 60).padStart(2, '0');
      document.title = `${m}:${s} · ${activePreset.shortLabel} — ${baseTitle}`;
    } else if (isFinished) {
      document.title = `Xong! · ${baseTitle}`;
    } else {
      document.title = baseTitle;
    }
    return () => {
      document.title = baseTitle;
    };
  }, [isRunning, isFinished, remaining, activePreset.shortLabel]);

  const selectPreset = useCallback((preset: TimerPreset, autoStart = false) => {
    const secs = preset.minutes * 60;
    setIsRunning(false);
    setIsFinished(false);
    setActivePreset(preset);
    setTotalSeconds(secs);
    setRemaining(secs);
    if (autoStart) {
      window.setTimeout(() => setIsRunning(true), 20);
    }
  }, []);

  const selectMinutes = useCallback(
    (minutes: number, autoStart = false) => {
      const matched = TIMER_PRESETS.find((p) => p.minutes === minutes);
      if (matched) {
        selectPreset(matched, autoStart);
      }
    },
    [selectPreset],
  );

  const toggle = useCallback(() => {
    if (isFinished) {
      setIsFinished(false);
      setRemaining(totalSeconds);
      setIsRunning(true);
      return;
    }
    setIsRunning((prev) => !prev);
  }, [isFinished, totalSeconds]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsFinished(false);
    setRemaining(totalSeconds);
  }, [totalSeconds]);

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => !prev);
  }, []);

  const progress =
    totalSeconds > 0 ? Math.min(1, Math.max(0, 1 - remaining / totalSeconds)) : 0;

  const formattedTime = isFinished
    ? '00:00'
    : `${String(Math.floor(remaining / 60)).padStart(2, '0')}:${String(remaining % 60).padStart(2, '0')}`;

  return {
    activePreset,
    totalSeconds,
    remaining,
    isRunning,
    isFinished,
    soundEnabled,
    progress,
    formattedTime,
    selectPreset,
    selectMinutes,
    toggle,
    reset,
    toggleSound,
  };
}
