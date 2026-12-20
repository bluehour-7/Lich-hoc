import { useMemo, useState, type FormEvent } from 'react';
import { Check, Plus, RefreshCw, Trash2 } from 'lucide-react';
import { formatDateVN, getTodayISO } from '../data/studyPlan';
import type { WrongQuestion } from '../hooks/usePersistentState';

interface WrongQuestionsViewProps {
  items: WrongQuestion[];
  onAdd: (
    subject: WrongQuestion['subject'],
    title: string,
    note: string,
  ) => void;
  onMarkReviewed: (id: string) => void;
  onToggleMastered: (id: string) => void;
  onRemove: (id: string) => void;
}

const SUBJECTS: { id: WrongQuestion['subject']; label: string }[] = [
  { id: 'NLM', label: 'NLM' },
  { id: 'VLH', label: 'Vật liệu học' },
  { id: 'SBVL', label: 'SBVL' },
  { id: 'KTCT', label: 'KTCT' },
];

export function WrongQuestionsView({
  items,
  onAdd,
  onMarkReviewed,
  onToggleMastered,
  onRemove,
}: WrongQuestionsViewProps) {
  const [subject, setSubject] = useState<WrongQuestion['subject']>('VLH');
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  const [filterSubject, setFilterSubject] = useState<
    'ALL' | WrongQuestion['subject']
  >('ALL');
  const [filterMode, setFilterMode] = useState<'active' | 'due' | 'mastered'>(
    'active',
  );

  const todayISO = getTodayISO();

  const dueCount = useMemo(
    () =>
      items.filter((i) => !i.mastered && i.nextReviewISO <= todayISO).length,
    [items, todayISO],
  );
  const activeCount = useMemo(
    () => items.filter((i) => !i.mastered).length,
    [items],
  );
  const masteredCount = useMemo(
    () => items.filter((i) => i.mastered).length,
    [items],
  );

  const filtered = useMemo(() => {
    return items
      .filter((item) => {
        if (filterSubject !== 'ALL' && item.subject !== filterSubject) {
          return false;
        }
        if (filterMode === 'mastered') return item.mastered;
        if (filterMode === 'due') {
          return !item.mastered && item.nextReviewISO <= todayISO;
        }
        return !item.mastered;
      })
      .sort((a, b) => a.nextReviewISO.localeCompare(b.nextReviewISO));
  }, [items, filterSubject, filterMode, todayISO]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(subject, title, note);
    setTitle('');
    setNote('');
  };

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold tracking-tight text-[#141A21] dark:text-[#E8EDF2]">
          Sổ câu sai
        </h1>
        <p className="text-sm text-[#5B6673] dark:text-[#98A4B3]">
          Ghi lại các câu ✗ khi làm bài. Mỗi câu mới sẽ tự hẹn ngày làm lại sau 3 ngày (spaced repetition).
        </p>
      </div>

      {/* Add Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl p-6 space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-[160px_1fr] gap-4">
          <div className="space-y-1.5">
            <label
              htmlFor="wq-subject"
              className="block text-xs font-medium text-[#4B5563] dark:text-[#A3AFBE]"
            >
              Môn học
            </label>
            <select
              id="wq-subject"
              value={subject}
              onChange={(e) =>
                setSubject(e.target.value as WrongQuestion['subject'])
              }
              className="w-full px-3 py-2.5 rounded-lg text-sm bg-[#F7F8FA] dark:bg-[#0F161E] border border-[#E4E7EC] dark:border-[#2C3A4B] text-[#141A21] dark:text-[#E8EDF2]"
            >
              {SUBJECTS.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <label
              htmlFor="wq-title"
              className="block text-xs font-medium text-[#4B5563] dark:text-[#A3AFBE]"
            >
              Câu hỏi / dạng bài chưa làm được
            </label>
            <input
              id="wq-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ví dụ: NLM chương 2 câu 14 — tính bậc tự do cơ cấu phẳng"
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#F7F8FA] dark:bg-[#0F161E] border border-[#E4E7EC] dark:border-[#2C3A4B] text-[#141A21] dark:text-[#E8EDF2] placeholder:text-[#88929E] dark:placeholder:text-[#64748B]"
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
          <div className="flex-1 space-y-1.5">
            <label
              htmlFor="wq-note"
              className="block text-xs font-medium text-[#4B5563] dark:text-[#A3AFBE]"
            >
              Ghi chú ngắn / chỗ hay nhầm (không bắt buộc)
            </label>
            <input
              id="wq-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ví dụ: Quên trừ khớp thừa khi tính W"
              className="w-full px-3.5 py-2.5 rounded-lg text-sm bg-[#F7F8FA] dark:bg-[#0F161E] border border-[#E4E7EC] dark:border-[#2C3A4B] text-[#141A21] dark:text-[#E8EDF2] placeholder:text-[#88929E] dark:placeholder:text-[#64748B]"
            />
          </div>
          <button
            type="submit"
            disabled={!title.trim()}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#166543] dark:bg-[#47C18C] text-white dark:text-[#0B1117] text-sm font-semibold hover:opacity-92 disabled:opacity-40 transition-opacity whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-not-allowed"
          >
            <Plus className="w-4 h-4" />
            <span>Thêm vào sổ</span>
          </button>
        </div>
      </form>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#ECEFF3] dark:bg-[#161F2A] self-start">
          <button
            type="button"
            onClick={() => setFilterMode('active')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
              filterMode === 'active'
                ? 'bg-white dark:bg-[#0B1117] text-[#141A21] dark:text-[#E8EDF2]'
                : 'text-[#5B6673] dark:text-[#98A4B3]'
            }`}
          >
            Đang ôn ({activeCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('due')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
              filterMode === 'due'
                ? 'bg-white dark:bg-[#0B1117] text-[#B92630] dark:text-[#F87171]'
                : 'text-[#5B6673] dark:text-[#98A4B3]'
            }`}
          >
            Đến hạn ({dueCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterMode('mastered')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
              filterMode === 'mastered'
                ? 'bg-white dark:bg-[#0B1117] text-[#166543] dark:text-[#47C18C]'
                : 'text-[#5B6673] dark:text-[#98A4B3]'
            }`}
          >
            Đã vững ({masteredCount})
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFilterSubject('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
              filterSubject === 'ALL'
                ? 'bg-[#141A21] text-white dark:bg-[#E8EDF2] dark:text-[#0B1117]'
                : 'bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] text-[#4B5563] dark:text-[#A3AFBE]'
            }`}
          >
            Mọi môn
          </button>
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setFilterSubject(s.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
                filterSubject === s.id
                  ? 'bg-[#141A21] text-white dark:bg-[#E8EDF2] dark:text-[#0B1117]'
                  : 'bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] text-[#4B5563] dark:text-[#A3AFBE]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <section className="bg-white dark:bg-[#131B24] border border-[#E4E7EC] dark:border-[#222E3C] rounded-xl overflow-hidden">
        {filtered.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <p className="text-sm font-medium text-[#141A21] dark:text-[#E8EDF2]">
              {items.length === 0
                ? 'Chưa có câu sai nào được ghi lại'
                : 'Không có mục nào trong danh sách này'}
            </p>
            <p className="text-xs text-[#5B6673] dark:text-[#98A4B3] max-w-md mx-auto leading-relaxed">
              {items.length === 0
                ? 'Khi làm NLM, Vật liệu học hay SBVL gặp câu ✗, hãy thêm ở khung phía trên. Ứng dụng sẽ tự nhắc ôn lại sau 3 ngày.'
                : 'Thử chuyển sang mục khác hoặc chọn "Mọi môn" để xem các ghi chú đã lưu.'}
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-[#ECEFF3] dark:divide-[#1E2A38]">
            {filtered.map((item) => {
              const isDue = !item.mastered && item.nextReviewISO <= todayISO;
              return (
                <li
                  key={item.id}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#5B6673] dark:text-[#98A4B3]">
                      <span className="font-semibold text-[#141A21] dark:text-[#E8EDF2]">
                        {item.subject}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          isDue
                            ? 'font-semibold text-[#B92630] dark:text-[#F87171]'
                            : ''
                        }
                      >
                        {item.mastered
                          ? 'Đã làm vững'
                          : isDue
                            ? `Đến hạn ôn lại (${formatDateVN(item.nextReviewISO)})`
                            : `Hẹn ôn lại: ${formatDateVN(item.nextReviewISO)}`}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">
                        {item.reviewCount} lần ôn
                      </span>
                    </div>
                    <p
                      className={`text-sm font-medium leading-relaxed ${
                        item.mastered
                          ? 'line-through text-[#88929E] dark:text-[#64748B]'
                          : 'text-[#1F2933] dark:text-[#E2E8F0]'
                      }`}
                    >
                      {item.title}
                    </p>
                    {item.note && (
                      <p className="text-xs text-[#5B6673] dark:text-[#98A4B3] leading-relaxed">
                        {item.note}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {!item.mastered && (
                      <button
                        type="button"
                        onClick={() => onMarkReviewed(item.id)}
                        title="Đánh dấu đã ôn lần này và dời lịch sang lần tiếp theo"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F2F4F7] dark:bg-[#1A2430] text-xs font-medium text-[#141A21] dark:text-[#E8EDF2] hover:bg-[#E5E9EF] dark:hover:bg-[#233142] cursor-pointer whitespace-nowrap"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>Đã ôn lại</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => onToggleMastered(item.id)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium cursor-pointer whitespace-nowrap ${
                        item.mastered
                          ? 'bg-[#F2F4F7] dark:bg-[#1A2430] text-[#374151] dark:text-[#CBD5E1]'
                          : 'border border-[#D8DEE6] dark:border-[#2C3A4B] text-[#166543] dark:text-[#47C18C] hover:bg-[#166543]/10 dark:hover:bg-[#47C18C]/10'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{item.mastered ? 'Học lại' : 'Đã vững'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRemove(item.id)}
                      aria-label="Xóa ghi chú câu sai"
                      className="p-2 rounded-lg text-[#6B7280] hover:text-[#B92630] dark:hover:text-[#F87171] hover:bg-[#F2F4F7] dark:hover:bg-[#1A2430] cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
