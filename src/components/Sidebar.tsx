import {
  BookOpen,
  CalendarDays,
  Clock,
  Download,
  LayoutDashboard,
  Moon,
  NotebookPen,
  Printer,
  Sun,
  X,
} from 'lucide-react';
import type { ThemeMode } from '../hooks/usePersistentState';

export type ViewId =
  | 'overview'
  | 'weeks'
  | 'rhythm'
  | 'strategy'
  | 'wrong-notes';

interface SidebarProps {
  activeView: ViewId;
  onSelectView: (view: ViewId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  overallDone: number;
  overallTotal: number;
  dueWrongCount: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

const NAV_ITEMS: {
  id: ViewId;
  label: string;
  icon: typeof LayoutDashboard;
}[] = [
  { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'weeks', label: 'Lịch từng tuần', icon: CalendarDays },
  { id: 'rhythm', label: 'Nhịp sinh học', icon: Clock },
  { id: 'strategy', label: 'Chiến lược ôn', icon: BookOpen },
  { id: 'wrong-notes', label: 'Sổ câu sai', icon: NotebookPen },
];

export function Sidebar({
  activeView,
  onSelectView,
  theme,
  onToggleTheme,
  overallDone,
  overallTotal,
  dueWrongCount,
  mobileOpen,
  onCloseMobile,
}: SidebarProps) {
  const pct =
    overallTotal > 0 ? Math.round((overallDone / overallTotal) * 100) : 0;

  const content = (
    <div className="flex h-full flex-col justify-between bg-white dark:bg-[#111820] border-r border-[#E4E7EC] dark:border-[#222E3C]">
      <div>
        <div className="flex h-16 items-center justify-between px-6 border-b border-[#E4E7EC] dark:border-[#222E3C]">
          <button
            type="button"
            onClick={() => {
              onSelectView('overview');
              onCloseMobile();
            }}
            className="text-base font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Lộ trình ôn thi
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Đóng thanh điều hướng"
            className="lg:hidden p-1.5 rounded-lg text-[#5B6673] dark:text-[#98A4B3] hover:bg-[#F2F4F7] dark:hover:bg-[#1B2633] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav
          aria-label="Điều hướng chính"
          className="px-3 py-5 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  onSelectView(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#166543]/10 text-[#166543] dark:bg-[#47C18C]/15 dark:text-[#47C18C]'
                    : 'text-[#4B5563] dark:text-[#A3AFBE] hover:bg-[#F2F4F7] dark:hover:bg-[#18222E] hover:text-[#141A21] dark:hover:text-[#E8EDF2]'
                }`}
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{item.label}</span>
                </span>
                {item.id === 'wrong-notes' && dueWrongCount > 0 && (
                  <span className="font-mono text-xs font-semibold tabular-nums text-[#B92630] dark:text-[#F87171]">
                    {dueWrongCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-[#E4E7EC] dark:border-[#222E3C] space-y-4">
        <div className="px-2">
          <div className="flex items-center justify-between text-xs text-[#5B6673] dark:text-[#98A4B3] mb-2">
            <span>Tiến độ 6 tuần</span>
            <span className="font-mono tabular-nums font-medium text-[#141A21] dark:text-[#E8EDF2]">
              {overallDone}/{overallTotal}
            </span>
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#ECEFF3] dark:bg-[#222E3C] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#166543] dark:bg-[#47C18C] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          {typeof window !== 'undefined' &&
            window.location.protocol !== 'file:' &&
            !(window as unknown as { __STANDALONE_HTML__?: boolean })
              .__STANDALONE_HTML__ && (
              <a
                href="./ke-hoach-on-thi-thang-1-2027.html"
                download="ke-hoach-on-thi-thang-1-2027.html"
                className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold text-white dark:text-[#0B1117] bg-[#166543] dark:bg-[#47C18C] hover:opacity-92 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải file HTML (offline)</span>
              </a>
            )}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-[#374151] dark:text-[#CBD5E1] bg-[#F2F4F7] dark:bg-[#18222E] hover:bg-[#E7EBF0] dark:hover:bg-[#212E3D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Chế độ sáng</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Chế độ tối</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              title="In lộ trình"
              aria-label="In lộ trình"
              className="flex items-center justify-center p-2 rounded-lg text-[#374151] dark:text-[#CBD5E1] bg-[#F2F4F7] dark:bg-[#18222E] hover:bg-[#E7EBF0] dark:hover:bg-[#212E3D] transition-colors shrink-0 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <p className="px-2 text-xs text-[#6B7280] dark:text-[#7E8B9B]">
          Cập nhật 20/12/2026
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block lg:w-64 lg:shrink-0 lg:sticky lg:top-0 lg:h-screen no-print">
        {content}
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Menu điều hướng"
        >
          <div
            className="fixed inset-0 bg-black/40 transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-68 max-w-[82vw] h-full shadow-xl">
            {content}
          </aside>
        </div>
      )}
    </>
  );
}
