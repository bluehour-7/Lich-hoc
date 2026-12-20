export type SubjectCode = 'NLM' | 'VLH' | 'SBVL' | 'KTCT' | 'REST' | 'EXAM';

export interface ExamItem {
  id: Exclude<SubjectCode, 'REST' | 'EXAM'>;
  name: string;
  shortName: string;
  dateISO: string;
  displayDate: string;
  format: string;
  note: string;
  priority: string;
}

export interface ScheduleSlot {
  time: string;
  activity: string;
  isFocus?: boolean;
  isNap?: boolean;
}

export interface DailySchedule {
  id: 'school' | 'off';
  title: string;
  daysLabel: string;
  summary: string;
  slots: ScheduleSlot[];
  note: string;
}

export interface NapTip {
  lead: string;
  body: string;
}

export interface PhaseItem {
  id: string;
  range: string;
  title: string;
  description: string;
  startISO: string;
  endISO: string;
  emphasis: string;
}

export interface RhythmRow {
  day: string;
  detail: string;
  isExam?: boolean;
}

export interface RhythmGroup {
  title: string;
  range: string;
  rows: RhythmRow[];
}

export interface StudyTask {
  id: string;
  text: string;
  time?: string;
  subjects: SubjectCode[];
}

export interface StudyDay {
  dateISO: string;
  title: string;
  tag: string;
  dayType: 'school' | 'off' | 'exam' | 'holiday' | 'check';
  tasks: StudyTask[];
}

export interface StudyWeek {
  id: string;
  number: number;
  title: string;
  range: string;
  startISO: string;
  endISO: string;
  summary: string;
  days: StudyDay[];
}

export interface StudyMethod {
  subject: string;
  type: string;
  description: string;
}

export interface ThreeStepItem {
  step: string;
  duration: string;
  title: string;
  detail: string;
  presetMinutes?: number;
}

export interface TimerPreset {
  id: string;
  minutes: number;
  shortLabel: string;
  label: string;
  description: string;
}

export const SUBJECT_LABELS: Record<SubjectCode, string> = {
  NLM: 'Nguyên lý máy',
  VLH: 'Vật liệu học',
  SBVL: 'Sức bền vật liệu',
  KTCT: 'Kinh tế chính trị',
  REST: 'Nghỉ ngơi',
  EXAM: 'Ngày thi',
};

export const SUBJECT_SHORT: Record<SubjectCode, string> = {
  NLM: 'NLM',
  VLH: 'VLH',
  SBVL: 'SBVL',
  KTCT: 'KTCT',
  REST: 'Nghỉ',
  EXAM: 'Thi',
};

export const EXAMS: ExamItem[] = [
  {
    id: 'NLM',
    name: 'Nguyên lý máy',
    shortName: 'NLM',
    dateISO: '2027-01-11',
    displayDate: '11/1',
    format: 'Trắc nghiệm',
    note: 'Yếu thứ 2.',
    priority: 'Ưu tiên cao',
  },
  {
    id: 'VLH',
    name: 'Vật liệu học',
    shortName: 'VLH',
    dateISO: '2027-01-13',
    displayDate: '13/1',
    format: 'Trắc nghiệm',
    note: 'Yếu nhất, thầy chưa gửi tài liệu.',
    priority: 'Ưu tiên cao nhất',
  },
  {
    id: 'SBVL',
    name: 'Sức bền vật liệu',
    shortName: 'SBVL',
    dateISO: '2027-01-19',
    displayDate: '19/1',
    format: 'Tự luận',
    note: 'Yếu thứ 3.',
    priority: 'Ưu tiên vừa',
  },
  {
    id: 'KTCT',
    name: 'Kinh tế chính trị Mác-Lênin',
    shortName: 'KTCT',
    dateISO: '2027-01-23',
    displayDate: '23/1',
    format: 'Tự luận',
    note: 'Chủ yếu học thuộc.',
    priority: 'Duy trì mỗi ngày',
  },
];

export const TIMER_PRESETS: TimerPreset[] = [
  {
    id: 'school-focus',
    minutes: 80,
    shortLabel: '80p',
    label: 'Khối học ngày đi học (80 phút)',
    description: 'Khung 15h10–16h30 sau giấc ngủ ngắn.',
  },
  {
    id: 'off-focus',
    minutes: 90,
    shortLabel: '90p',
    label: 'Khối học ngày nghỉ (90 phút)',
    description: '60 phút Nấc 1 và 30 phút Nấc 2–3.',
  },
  {
    id: 'school-nap',
    minutes: 20,
    shortLabel: '20p',
    label: 'Ngủ ngắn ngày đi học (20 phút)',
    description: 'Báo thức 14h50, dự phòng 15h05.',
  },
  {
    id: 'off-nap',
    minutes: 25,
    shortLabel: '25p',
    label: 'Ngủ trưa ngày nghỉ (25 phút)',
    description: 'Báo thức 12h55, dự phòng 13h10.',
  },
  {
    id: 'step-1',
    minutes: 5,
    shortLabel: '5p',
    label: 'Nấc 1 tự làm bài (5 phút)',
    description: 'Không mở tài liệu, hết giờ đánh dấu ✗.',
  },
  {
    id: 'step-2',
    minutes: 10,
    shortLabel: '10p',
    label: 'Nấc 2 xem lời giải (10 phút)',
    description: 'Đọc từ một nguồn duy nhất rồi tự làm lại.',
  },
  {
    id: 'ktct-daily',
    minutes: 20,
    shortLabel: '20p KTCT',
    label: 'KTCT mỗi tối (20 phút)',
    description: 'Khung 19h–19h20 từ 28/12 đến khi thi.',
  },
];

export const SCHOOL_DAY_SCHEDULE: DailySchedule = {
  id: 'school',
  title: 'Ngày đi học',
  daysLabel: 'Thứ 2, 3, 6',
  summary:
    'Sáng ở lớp, về đến nhà lúc 14h. Việc học chính nằm sau giấc ngủ ngắn. Thể dục cuối chiều, đọc sách buổi tối.',
  slots: [
    {
      time: 'Sáng',
      activity:
        'Đi học. Giờ dậy tùy giờ lớp nhưng cố định mỗi ngày. Lớp sớm thì ngủ sớm hơn.',
    },
    {
      time: '14h–14h30',
      activity:
        'Về đến nhà, ăn trưa (nếu chưa ăn), nghỉ. Đừng nằm ngay sau khi ăn.',
    },
    {
      time: '14h30–14h50',
      activity:
        'Ngủ 20 phút. Báo thức 14h50 và dự phòng 15h05, điện thoại để trên bàn. Không ngủ muộn quá 15h để khỏi ảnh hưởng giấc ngủ đêm.',
      isNap: true,
    },
    {
      time: '14h50–15h10',
      activity: 'Uống nước, ra chỗ có ánh sáng.',
    },
    {
      time: '15h10–16h30',
      activity: 'Khối học chính, 80 phút (xem lịch từng ngày).',
      isFocus: true,
    },
    {
      time: '16h30–16h50',
      activity: 'Thể dục 15–20 phút.',
    },
    {
      time: '17h',
      activity: 'Nấu cơm. Tối là giờ nghỉ thật sự, không ôn.',
    },
    {
      time: '21h45–22h',
      activity: 'Đọc sách 15 phút, thay cho lướt điện thoại.',
    },
    {
      time: '23h30',
      activity: 'Điện thoại ra xa giường. 0h ngủ.',
    },
  ],
  note: 'Nếu hôm nào không buồn ngủ thì bỏ giấc ngủ ngắn, nghỉ 20 phút rồi vào khối học sớm hơn.',
};

export const DAY_OFF_SCHEDULE: DailySchedule = {
  id: 'off',
  title: 'Ngày nghỉ',
  daysLabel: 'Thứ 4, 5, 7, chủ nhật',
  summary: 'Thể dục buổi sáng, đọc sách ngay sau giấc ngủ trưa. Có hai khối học.',
  slots: [
    {
      time: '7h30',
      activity: 'Dậy, uống nước, mở rèm. Cố định cả cuối tuần.',
    },
    {
      time: '7h40–8h',
      activity: 'Thể dục 15–20 phút, giúp tỉnh hẳn.',
    },
    {
      time: '8h10–9h40',
      activity: 'Khối học sáng. Tắt thông báo điện thoại.',
      isFocus: true,
    },
    {
      time: '10h–12h',
      activity: 'Nấu cơm, ăn cơm. Sau ăn đi lại, đừng nằm ngay.',
    },
    {
      time: '12h30–12h55',
      activity: 'Ngủ trưa 25 phút, điện thoại để trên bàn.',
      isNap: true,
    },
    {
      time: '13h–13h30',
      activity: 'Uống nước, ra chỗ có ánh sáng.',
    },
    {
      time: '13h30–13h45',
      activity: 'Đọc sách 15 phút, việc nhẹ sau khi dậy.',
    },
    {
      time: '14h–15h30',
      activity: 'Khối học chiều.',
      isFocus: true,
    },
    {
      time: '15h30–17h',
      activity: 'Thời gian đệm: nghỉ không áy náy, hoặc học thêm nếu còn sức.',
    },
    {
      time: '17h',
      activity: 'Nấu cơm. Tối nghỉ thật sự.',
    },
    {
      time: '23h30',
      activity: 'Điện thoại ra xa giường. 0h ngủ.',
    },
  ],
  note: 'Chủ nhật: bỏ hai khối học, chỉ giữ 19h–19h45 chuẩn bị NLM cho thứ 2.',
};

export const NAP_INTRO =
  'Nguyên nhân gần như chắc chắn: điện thoại ở cạnh giường, tay tự bấm tắt báo thức khi còn mơ màng. Đêm ngủ 0h–9h là đủ, nên không phải thiếu ngủ.';

export const NAP_TIPS: NapTip[] = [
  {
    lead: '20–25 phút, tối đa 30.',
    body: 'Quá 30 phút là vào giấc sâu và dậy sẽ choáng.',
  },
  {
    lead: 'Hai báo thức:',
    body: 'Ngày nghỉ 12h55 và dự phòng 13h10. Ngày đi học 14h50 và dự phòng 15h05. Không đặt nhiều cái sát nhau, vì sẽ tập cho tay quen tắt (alarm fatigue).',
  },
  {
    lead: 'Để điện thoại trên bàn học,',
    body: 'cách giường ít nhất 3 bước chân. Phải đứng dậy mới tắt được.',
  },
  {
    lead: 'Tắt xong làm ngay:',
    body: 'uống một cốc nước, ra chỗ sáng. Không quay lại giường.',
  },
  {
    lead: 'Tư thế nghỉ:',
    body: 'Nằm ghế hoặc nằm tạm, không chui chăn.',
  },
];

export const NAP_NOTE =
  'Nếu vẫn tắt rồi nằm lại sau 3 ngày: dùng app báo thức bắt buộc làm việc nhỏ mới tắt được (quét mã hoặc giải phép tính).';

export const PHASES: PhaseItem[] = [
  {
    id: 'p1',
    range: '14/12 – 27/12',
    title: 'Nền tảng',
    startISO: '2026-12-14',
    endISO: '2026-12-27',
    emphasis: 'VLH & NLM',
    description:
      'Lấp chỗ hổng. Vật liệu học và NLM nhiều buổi nhất. Các mục đã làm thuyết trình (thép, nhôm, đồng, compozit) coi như đã đọc kỹ một lần, ưu tiên các chương còn lại.',
  },
  {
    id: 'p2',
    range: '28/12 – 10/1',
    title: 'Luyện đề NLM và Vật liệu học',
    startISO: '2026-12-28',
    endISO: '2027-01-10',
    emphasis: 'Luyện đề bấm giờ',
    description:
      'Làm ngân hàng đề NLM và bộ câu hỏi Vật liệu học có bấm giờ, ghi lại câu sai. SBVL giữ 2 buổi mỗi tuần. KTCT bắt đầu đọc 20 phút mỗi ngày.',
  },
  {
    id: 'p3',
    range: '11/1 – 18/1',
    title: 'Chuyển sang SBVL',
    startISO: '2027-01-11',
    endISO: '2027-01-18',
    emphasis: 'Thi NLM, VLH & dồn SBVL',
    description:
      '11/1 thi NLM, chiều nghỉ. 12/1 ôn nhanh Vật liệu học. 13/1 thi. Sau đó dồn cho SBVL: tập viết bài trọn vẹn, có bấm giờ.',
  },
  {
    id: 'p4',
    range: '19/1 – 22/1',
    title: 'KTCT',
    startISO: '2027-01-19',
    endISO: '2027-01-22',
    emphasis: 'Học thuộc & viết tự luận',
    description:
      'Dồn KTCT. Học thuộc mà để bốn ngày cuối là rủi ro, nên 20 phút mỗi ngày từ 28/12 là bắt buộc.',
  },
];

export const WEEKLY_RHYTHM_INTRO =
  'Ngày đi học: thứ 2, 3, 6. Ngày nghỉ: thứ 4, 5, 7, chủ nhật. Từ 28/12, mỗi tối thêm 19h–19h20 KTCT. Chi tiết từng ngày xem ở mục Lịch từng tuần (Tuần 2 đến Tuần 6).';

export const WEEKLY_RHYTHM: RhythmGroup[] = [
  {
    title: 'Tuần 2–4',
    range: '21/12 – 10/1 · Nhịp chuẩn',
    rows: [
      {
        day: 'Thứ 2',
        detail:
          'Sáng lớp NLM. Chiều NLM: làm lại bài lên bảng, ngân hàng đề có bấm giờ.',
      },
      {
        day: 'Thứ 3',
        detail:
          'Sáng lớp SBVL. Chiều SBVL: làm lại bài vừa học, thêm 1 bài bấm giờ.',
      },
      {
        day: 'Thứ 4',
        detail:
          'Sáng Vật liệu học (bộ câu hỏi tự soạn). Chiều NLM (tuần 4: đề giả lập).',
      },
      {
        day: 'Thứ 5',
        detail: 'Sáng SBVL 2 bài tự luận. Chiều Vật liệu học: làm lại câu sai.',
      },
      {
        day: 'Thứ 6',
        detail:
          'Sáng lớp Vật liệu học và KTCT. Chiều ôn câu sai Vật liệu học và NLM (tuần 2–3 có thêm KTCT ghi ý chính).',
      },
      {
        day: 'Thứ 7',
        detail:
          'Sáng NLM: câu ✗ hoặc đề giả lập. Chiều Vật liệu học: mini-test bấm giờ.',
      },
      {
        day: 'Chủ nhật',
        detail:
          'Nghỉ, trừ 19h–19h45 NLM chuẩn bị cho thứ 2 (tuần 4: xem lại câu sai).',
      },
    ],
  },
  {
    title: 'Tuần 5',
    range: '11/1 – 17/1 · Thi rồi chuyển sang SBVL',
    rows: [
      { day: '11/1', detail: 'Thi NLM. Chiều nghỉ.', isExam: true },
      {
        day: '12/1',
        detail: 'Ôn nhanh Vật liệu học: chỉ xem câu sai và ghi chú.',
      },
      { day: '13/1', detail: 'Thi Vật liệu học. Chiều nghỉ.', isExam: true },
      {
        day: '14–17/1',
        detail:
          'Dồn SBVL: tổng hợp dạng bài, đề bấm giờ, đề giả lập đủ thời lượng, chữa bài sai.',
      },
    ],
  },
  {
    title: 'Tuần 6',
    range: '18/1 – 23/1 · Thi SBVL rồi dồn KTCT',
    rows: [
      {
        day: '18/1',
        detail:
          'Ôn nhẹ SBVL (bài sai, công thức). Tối bắt đầu KTCT flashcard.',
      },
      { day: '19/1', detail: 'Thi SBVL. Chiều nghỉ, tối KTCT nhẹ.', isExam: true },
      {
        day: '20–22/1',
        detail:
          'KTCT: flashcard, tự viết lại ý chính, luyện viết trả lời tự luận bấm giờ. 22/1 chuẩn bị đồ thi, ngủ sớm.',
      },
      { day: '23/1', detail: 'Thi KTCT. Xong kỳ thi.', isExam: true },
    ],
  },
];

export const WEEKS: StudyWeek[] = [
  {
    id: 'w1',
    number: 1,
    title: 'Tuần 1',
    range: '13/12 – 20/12',
    startISO: '2026-12-13',
    endISO: '2026-12-20',
    summary:
      'Tuần nhẹ có chủ đích: mục tiêu là vào nhịp, chưa phải cày. Ngày đi học thêm thể dục 16h30–16h50 và đọc sách 21h45–22h. Khối học ngày đi học là 15h10–16h30. Ngày nghỉ thêm thể dục 7h40 và đọc sách 13h30.',
    days: [
      {
        dateISO: '2026-12-13',
        title: 'Chủ nhật 13/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w1-1',
            time: '19h–19h45',
            text: 'NLM: giải 2–3 bài từ buổi học trước, nói thành tiếng từng bước.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-14',
        title: 'Thứ 2 14/12',
        tag: 'ngày đi học, sáng lớp NLM',
        dayType: 'school',
        tasks: [
          {
            id: 'w1-2',
            time: '15h10–16h30',
            text: 'NLM: làm lại bài thầy gọi lên bảng và bài chưa hiểu.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-15',
        title: 'Thứ 3 15/12',
        tag: 'ngày đi học, sáng lớp SBVL',
        dayType: 'school',
        tasks: [
          {
            id: 'w1-3',
            time: '15h10–16h30',
            text: 'SBVL: làm lại bài vừa học, không nhìn lời giải.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2026-12-16',
        title: 'Thứ 4 16/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w1-4',
            time: '8h10–9h40',
            text: 'Vật liệu học: hỏi phạm vi thi, rồi soạn câu hỏi cho 1 mục đã đọc kỹ (4.3 hoặc 4.5), tự trả lời không nhìn sách.',
            subjects: ['VLH'],
          },
          {
            id: 'w1-5',
            time: '14h–15h30',
            text: 'NLM: bài tập, ưu tiên dạng hay gặp.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-17',
        title: 'Thứ 5 17/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w1-6',
            time: '8h10–9h40',
            text: 'SBVL: 2 bài tự luận làm từ đầu đến cuối.',
            subjects: ['SBVL'],
          },
          {
            id: 'w1-7',
            time: '14h–15h30',
            text: 'Vật liệu học: trả lời lại bộ câu hỏi soạn hôm thứ 4, đánh dấu câu sai.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-18',
        title: 'Thứ 6 18/12',
        tag: 'ngày đi học, sáng lớp Vật liệu học và KTCT',
        dayType: 'school',
        tasks: [
          {
            id: 'w1-8',
            time: '15h10–15h50',
            text: 'KTCT: viết lại ý chính buổi học bằng lời của mình.',
            subjects: ['KTCT'],
          },
          {
            id: 'w1-9',
            time: '15h50–16h30',
            text: 'Vật liệu học: ôn nhanh.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-19',
        title: 'Thứ 7 19/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w1-10',
            time: '8h10–9h40',
            text: 'NLM bài tập.',
            subjects: ['NLM'],
          },
          {
            id: 'w1-11',
            time: '14h–15h30',
            text: 'Vật liệu học: tự trả lời bộ câu hỏi đã soạn, có bấm giờ.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-20',
        title: 'Chủ nhật 20/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w1-12',
            time: '19h–19h45',
            text: 'Nghỉ, trừ 19h–19h45 NLM chuẩn bị cho thứ 2.',
            subjects: ['REST', 'NLM'],
          },
        ],
      },
    ],
  },
  {
    id: 'w2',
    number: 2,
    title: 'Tuần 2',
    range: '21/12 – 27/12',
    startISO: '2026-12-21',
    endISO: '2026-12-27',
    summary:
      'Vẫn là giai đoạn nền tảng. Cuối tuần ghi lại làm được mấy câu mỗi buổi để chỉnh tốc độ thật. Mục tiêu: xong bộ câu hỏi Vật liệu học cho các mục đã đọc kỹ.',
    days: [
      {
        dateISO: '2026-12-21',
        title: 'Thứ 2 21/12',
        tag: 'ngày đi học, sáng lớp NLM',
        dayType: 'school',
        tasks: [
          {
            id: 'w2-1',
            time: '15h10–16h30',
            text: 'NLM: làm lại bài thầy gọi lên bảng, rồi Nấc 1 với 10 câu ngân hàng đề (5 phút mỗi câu).',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-22',
        title: 'Thứ 3 22/12',
        tag: 'ngày đi học, sáng lớp SBVL',
        dayType: 'school',
        tasks: [
          {
            id: 'w2-2',
            time: '15h10–16h30',
            text: 'SBVL: làm lại bài vừa học không nhìn lời giải, rồi 1 bài tự luận mới.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2026-12-23',
        title: 'Thứ 4 23/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w2-3',
            time: '8h10–9h40',
            text: 'Vật liệu học: soạn câu hỏi cho 1 mục mới (4.6 hoặc 8.4, hoặc chương theo phạm vi thi nếu đã biết), tự trả lời không nhìn sách.',
            subjects: ['VLH'],
          },
          {
            id: 'w2-4',
            time: '14h–15h30',
            text: 'NLM: ngân hàng đề, Nấc 1 khoảng 15 câu rồi Nấc 2 cho câu ✗.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-24',
        title: 'Thứ 5 24/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w2-5',
            time: '8h10–9h40',
            text: 'SBVL: 2 bài tự luận từ đầu đến cuối.',
            subjects: ['SBVL'],
          },
          {
            id: 'w2-6',
            time: '14h–15h30',
            text: 'Vật liệu học: trả lời lại bộ câu hỏi đã soạn, đánh dấu câu sai.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-25',
        title: 'Thứ 6 25/12',
        tag: 'ngày đi học, sáng lớp Vật liệu học và KTCT',
        dayType: 'school',
        tasks: [
          {
            id: 'w2-7',
            time: '15h10–15h50',
            text: 'KTCT: viết lại ý chính buổi học bằng lời của mình.',
            subjects: ['KTCT'],
          },
          {
            id: 'w2-8',
            time: '15h50–16h30',
            text: 'Vật liệu học: làm lại các câu sai của tuần.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-26',
        title: 'Thứ 7 26/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w2-9',
            time: '8h10–9h40',
            text: 'NLM: làm lại các câu ✗ trong tuần.',
            subjects: ['NLM'],
          },
          {
            id: 'w2-10',
            time: '14h–15h30',
            text: 'Vật liệu học: tự kiểm tra bộ câu hỏi, bấm giờ.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2026-12-27',
        title: 'Chủ nhật 27/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w2-11',
            time: '19h–19h45',
            text: 'Nghỉ, trừ 19h–19h45 NLM chuẩn bị cho thứ 2.',
            subjects: ['REST', 'NLM'],
          },
        ],
      },
    ],
  },
  {
    id: 'w3',
    number: 3,
    title: 'Tuần 3',
    range: '28/12 – 3/1',
    startISO: '2026-12-28',
    endISO: '2027-01-03',
    summary:
      'Chuyển sang luyện đề có bấm giờ. Từ tuần này thêm mỗi tối 19h–19h20 KTCT (flashcard hoặc tự viết lại ý chính). Thứ 6 ngày 1/1 là lễ, lịch lớp có thể khác.',
    days: [
      {
        dateISO: '2026-12-28',
        title: 'Thứ 2 28/12',
        tag: 'ngày đi học, sáng lớp NLM',
        dayType: 'school',
        tasks: [
          {
            id: 'w3-1',
            time: '15h10–16h30',
            text: 'NLM: mini-test 20 câu ngân hàng đề trong 40 phút, câu sai vào danh sách.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-29',
        title: 'Thứ 3 29/12',
        tag: 'ngày đi học, sáng lớp SBVL',
        dayType: 'school',
        tasks: [
          {
            id: 'w3-2',
            time: '15h10–16h30',
            text: 'SBVL: 1 bài bấm giờ (tối đa 25 phút), rồi đối chiếu lời giải.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2026-12-30',
        title: 'Thứ 4 30/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w3-3',
            time: '8h10–9h40',
            text: 'Vật liệu học: soạn câu hỏi cho mục tiếp theo và tự trả lời.',
            subjects: ['VLH'],
          },
          {
            id: 'w3-4',
            time: '14h–15h30',
            text: 'NLM: chương tiếp theo của ngân hàng đề.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2026-12-31',
        title: 'Thứ 5 31/12',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w3-5',
            time: '8h10–9h40',
            text: 'SBVL: 2 bài tự luận.',
            subjects: ['SBVL'],
          },
          {
            id: 'w3-6',
            time: '14h–15h30',
            text: 'Vật liệu học: làm lại câu sai (cách 3 ngày so với lần trước).',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2027-01-01',
        title: 'Thứ 6 1/1',
        tag: 'lễ dương lịch',
        dayType: 'holiday',
        tasks: [
          {
            id: 'w3-7',
            time: 'Nếu lớp học',
            text: '15h10–15h50 KTCT, 15h50–16h30 Vật liệu học.',
            subjects: ['KTCT', 'VLH'],
          },
          {
            id: 'w3-8',
            time: 'Nếu lớp nghỉ',
            text: 'Dùng khung ngày nghỉ, sáng Vật liệu học, chiều NLM câu sai.',
            subjects: ['VLH', 'NLM'],
          },
        ],
      },
      {
        dateISO: '2027-01-02',
        title: 'Thứ 7 2/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w3-9',
            time: '8h10–9h40',
            text: 'NLM: Nấc 2 cho các câu ✗.',
            subjects: ['NLM'],
          },
          {
            id: 'w3-10',
            time: '14h–15h30',
            text: 'Vật liệu học: mini-test 20 câu bấm giờ.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2027-01-03',
        title: 'Chủ nhật 3/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w3-11',
            time: '19h–19h45',
            text: 'Nghỉ, trừ 19h–19h45 NLM chuẩn bị cho thứ 2.',
            subjects: ['REST', 'NLM'],
          },
        ],
      },
    ],
  },
  {
    id: 'w4',
    number: 4,
    title: 'Tuần 4',
    range: '4/1 – 10/1',
    startISO: '2027-01-04',
    endISO: '2027-01-10',
    summary:
      'Nước rút cho NLM (11/1) và Vật liệu học (13/1). Làm đề giả lập đúng thời lượng thi (hỏi thầy hoặc xem lịch thi trên app). Ngày 7/1 lịch app của bạn ghi 2 ca học, hãy kiểm tra lại.',
    days: [
      {
        dateISO: '2027-01-04',
        title: 'Thứ 2 4/1',
        tag: 'ngày đi học, sáng lớp NLM',
        dayType: 'school',
        tasks: [
          {
            id: 'w4-1',
            time: '15h10–16h30',
            text: 'NLM: mini-test 30 câu bấm giờ, chữa câu sai.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2027-01-05',
        title: 'Thứ 3 5/1',
        tag: 'ngày đi học, sáng lớp SBVL',
        dayType: 'school',
        tasks: [
          {
            id: 'w4-2',
            time: '15h10–16h30',
            text: 'SBVL: 1 bài bấm giờ và các dạng hay sai.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2027-01-06',
        title: 'Thứ 4 6/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w4-3',
            time: '8h10–9h40',
            text: 'Vật liệu học: gom toàn bộ câu sai từ đầu, làm lại.',
            subjects: ['VLH'],
          },
          {
            id: 'w4-4',
            time: '14h–15h30',
            text: 'NLM: đề giả lập 1 bộ, bấm giờ, rồi chữa.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2027-01-07',
        title: 'Thứ 5 7/1',
        tag: 'kiểm tra lịch',
        dayType: 'check',
        tasks: [
          {
            id: 'w4-5',
            time: 'Nếu có lớp',
            text: '15h10–16h30 SBVL 1 bài.',
            subjects: ['SBVL'],
          },
          {
            id: 'w4-6',
            time: 'Nếu trống',
            text: '8h10–9h40 SBVL 2 bài, 14h–15h30 Vật liệu học mini-test.',
            subjects: ['SBVL', 'VLH'],
          },
        ],
      },
      {
        dateISO: '2027-01-08',
        title: 'Thứ 6 8/1',
        tag: 'ngày đi học, sáng lớp Vật liệu học và KTCT',
        dayType: 'school',
        tasks: [
          {
            id: 'w4-7',
            time: '15h10–15h50',
            text: 'Vật liệu học: câu sai.',
            subjects: ['VLH'],
          },
          {
            id: 'w4-8',
            time: '15h50–16h30',
            text: 'NLM: câu sai.',
            subjects: ['NLM'],
          },
        ],
      },
      {
        dateISO: '2027-01-09',
        title: 'Thứ 7 9/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w4-9',
            time: '8h10–9h40',
            text: 'NLM: đề giả lập lần 2, rồi chữa.',
            subjects: ['NLM'],
          },
          {
            id: 'w4-10',
            time: '14h–15h30',
            text: 'Vật liệu học: tự kiểm tra toàn phạm vi lần cuối.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2027-01-10',
        title: 'Chủ nhật 10/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w4-11',
            time: '19h–19h45',
            text: 'Nghỉ. Xem lại danh sách câu sai NLM, không học nội dung mới.',
            subjects: ['REST', 'NLM'],
          },
          {
            id: 'w4-12',
            time: 'Tối',
            text: 'Chuẩn bị đồ thi (thẻ, bút, giấy tờ) và ngủ trước 23h30.',
            subjects: ['EXAM'],
          },
        ],
      },
    ],
  },
  {
    id: 'w5',
    number: 5,
    title: 'Tuần 5',
    range: '11/1 – 17/1',
    startISO: '2027-01-11',
    endISO: '2027-01-17',
    summary:
      'Hai kỳ thi đầu tuần, sau đó chuyển hẳn sang SBVL. Giờ thi hãy xem trên lịch thi của app.',
    days: [
      {
        dateISO: '2027-01-11',
        title: 'Thứ 2 11/1',
        tag: 'Thi NLM',
        dayType: 'exam',
        tasks: [
          {
            id: 'w5-1',
            time: 'Cả ngày',
            text: 'Sáng đọc lướt danh sách câu sai 20 phút, không học nội dung mới. Sau thi nghỉ hẳn, tối ngủ đủ.',
            subjects: ['EXAM', 'NLM'],
          },
        ],
      },
      {
        dateISO: '2027-01-12',
        title: 'Thứ 3 12/1',
        tag: 'ngày nghỉ, ôn nhanh',
        dayType: 'off',
        tasks: [
          {
            id: 'w5-2',
            time: 'Nhẹ',
            text: 'Vật liệu học: chỉ xem lại danh sách câu sai và ghi chú, không học nội dung mới. Ngủ trước 23h30.',
            subjects: ['VLH'],
          },
        ],
      },
      {
        dateISO: '2027-01-13',
        title: 'Thứ 4 13/1',
        tag: 'Thi Vật liệu học',
        dayType: 'exam',
        tasks: [
          {
            id: 'w5-3',
            time: 'Cả ngày',
            text: 'Sau thi nghỉ chiều, tối thư giãn.',
            subjects: ['EXAM', 'VLH', 'REST'],
          },
        ],
      },
      {
        dateISO: '2027-01-14',
        title: 'Thứ 5 14/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w5-4',
            time: '8h10–9h40',
            text: 'SBVL: tổng hợp dạng bài và công thức.',
            subjects: ['SBVL'],
          },
          {
            id: 'w5-5',
            time: '14h–15h30',
            text: 'SBVL: 1 bài tự luận bấm giờ.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2027-01-15',
        title: 'Thứ 6 15/1',
        tag: 'SBVL',
        dayType: 'school',
        tasks: [
          {
            id: 'w5-6',
            time: 'Trong ngày',
            text: 'Sáng 8h10–9h40 làm đề bấm giờ, chiều 14h–15h30 chữa và làm lại câu sai. Nếu có lớp thì chỉ khối 15h10–16h30.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2027-01-16',
        title: 'Thứ 7 16/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w5-7',
            time: '8h10–9h40',
            text: 'SBVL: đề giả lập đủ thời lượng thi.',
            subjects: ['SBVL'],
          },
          {
            id: 'w5-8',
            time: '14h–15h30',
            text: 'Chữa đề và làm lại bài sai.',
            subjects: ['SBVL'],
          },
        ],
      },
      {
        dateISO: '2027-01-17',
        title: 'Chủ nhật 17/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w5-9',
            time: '19h–19h45',
            text: 'Nghỉ nhẹ. Xem lại bài sai SBVL. Ngủ trước 23h30.',
            subjects: ['REST', 'SBVL'],
          },
        ],
      },
    ],
  },
  {
    id: 'w6',
    number: 6,
    title: 'Tuần 6',
    range: '18/1 – 23/1',
    startISO: '2027-01-18',
    endISO: '2027-01-23',
    summary:
      'Thi SBVL (19/1) rồi dồn KTCT (23/1). KTCT là học thuộc nên cần nhắc lại nhiều lần.',
    days: [
      {
        dateISO: '2027-01-18',
        title: 'Thứ 2 18/1',
        tag: 'ôn nhẹ SBVL',
        dayType: 'off',
        tasks: [
          {
            id: 'w6-1',
            time: 'Trong ngày',
            text: 'Sáng hoặc 15h10–16h30: chỉ xem lại bài sai và công thức, không làm bài mới. Tối 19h–19h45 bắt đầu KTCT flashcard.',
            subjects: ['SBVL', 'KTCT'],
          },
        ],
      },
      {
        dateISO: '2027-01-19',
        title: 'Thứ 3 19/1',
        tag: 'Thi SBVL',
        dayType: 'exam',
        tasks: [
          {
            id: 'w6-2',
            time: 'Cả ngày',
            text: 'Sau thi nghỉ chiều. Tối 19h–19h45 KTCT nhẹ.',
            subjects: ['EXAM', 'SBVL', 'KTCT'],
          },
        ],
      },
      {
        dateISO: '2027-01-20',
        title: 'Thứ 4 20/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w6-3',
            time: '8h10–9h40',
            text: 'KTCT: flashcard toàn bộ nội dung.',
            subjects: ['KTCT'],
          },
          {
            id: 'w6-4',
            time: '14h–15h30',
            text: 'KTCT: tự viết lại ý chính từ trí nhớ.',
            subjects: ['KTCT'],
          },
        ],
      },
      {
        dateISO: '2027-01-21',
        title: 'Thứ 5 21/1',
        tag: 'ngày nghỉ',
        dayType: 'off',
        tasks: [
          {
            id: 'w6-5',
            time: '8h10–9h40',
            text: 'KTCT: viết câu trả lời tự luận từ ngân hàng đề, bấm giờ.',
            subjects: ['KTCT'],
          },
          {
            id: 'w6-6',
            time: '14h–15h30',
            text: 'Chữa và học lại chỗ còn thiếu.',
            subjects: ['KTCT'],
          },
        ],
      },
      {
        dateISO: '2027-01-22',
        title: 'Thứ 6 22/1',
        tag: 'ôn cuối',
        dayType: 'school',
        tasks: [
          {
            id: 'w6-7',
            time: 'Trong ngày',
            text: 'KTCT: ôn lại phần chưa thuộc và câu sai (khung ngày nghỉ, hoặc 15h10–16h30 nếu có lớp). Chuẩn bị đồ thi, ngủ trước 23h30.',
            subjects: ['KTCT', 'EXAM'],
          },
        ],
      },
      {
        dateISO: '2027-01-23',
        title: 'Thứ 7 23/1',
        tag: 'Thi KTCT',
        dayType: 'exam',
        tasks: [
          {
            id: 'w6-8',
            time: 'Cả ngày',
            text: 'Sau thi là xong kỳ thi. Nghỉ ngơi thật sự.',
            subjects: ['EXAM', 'KTCT', 'REST'],
          },
        ],
      },
    ],
  },
];

export const STUDY_METHODS: StudyMethod[] = [
  {
    subject: 'Vật liệu học và NLM',
    type: 'Trắc nghiệm',
    description:
      'Làm câu hỏi trước, đọc lại sau (active recall). Câu sai ghi vào danh sách riêng, làm lại sau 3 ngày (spaced repetition).',
  },
  {
    subject: 'SBVL',
    type: 'Tự luận',
    description:
      'Làm bài từ đầu, không nhìn lời giải, rồi mới đối chiếu. Mỗi tuần một lần làm trọn một đề có bấm giờ.',
  },
  {
    subject: 'KTCT',
    type: 'Học thuộc',
    description:
      'Flashcard hoặc tự viết lại ý chính từ trí nhớ, 20 phút mỗi ngày.',
  },
  {
    subject: 'Ngân hàng đề thi',
    type: 'NLM, SBVL, KTCT',
    description:
      'Dùng như đề cũ: làm có bấm giờ, câu sai vào danh sách riêng.',
  },
];

export const STUDY_METHODS_NOTE =
  'Học xen kẽ nhiều môn (interleaving) thay vì học tuần tự từng môn. NLM và Vật liệu học thi cách nhau 2 ngày, nên không thể đợi thi xong môn này mới học môn kia.';

export const THREE_STEPS_INTRO =
  'Vấn đề: kế hoạch ghi 40 câu trong 90 phút (khoảng 2 phút mỗi câu), nhưng tốc độ thật là 10–15 câu, tức 6–9 phút mỗi câu. Hãy lên kế hoạch theo thời gian, không theo số câu.';

export const THREE_STEPS: ThreeStepItem[] = [
  {
    step: 'Nấc 1',
    duration: '0–5 phút',
    title: 'Tự làm, không tra cứu',
    detail:
      'Tự làm, không mở tài liệu, không tra cứu. Ra thì ✓. Chưa ra thì đánh dấu ✗ và đi tiếp. ✗ nghĩa là hoãn, không phải bỏ.',
    presetMinutes: 5,
  },
  {
    step: 'Nấc 2',
    duration: 'Tối đa 10 phút / câu ✗',
    title: 'Xem một nguồn duy nhất',
    detail:
      'Xem lời giải từ một nguồn duy nhất (đề cương hoặc bài giải của thầy). Hiểu xong thì che lại và tự làm lại từ đầu.',
    presetMinutes: 10,
  },
  {
    step: 'Nấc 3',
    duration: 'Cuối buổi',
    title: 'Ghi câu hỏi tồn đọng',
    detail:
      'Chỗ vẫn chưa hiểu ghi vào danh sách hỏi thầy hoặc bạn. Đọc lý thuyết cũng dồn vào đây, theo dạng bài.',
  },
];

export const THREE_STEPS_SUMMARY =
  'Một buổi 90 phút: 60 phút Nấc 1 (hẹn giờ từng câu), 30 phút Nấc 2–3. Ước tính 15–20 câu mỗi buổi, nên 40 câu chương 2 NLM là khoảng 2–3 buổi. Đo thực tế 2–3 buổi rồi chỉnh lại.';

export function getTodayISO(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDaysUntil(targetISO: string): number {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const [y, m, d] = targetISO.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  return Math.round((target.getTime() - today.getTime()) / 86_400_000);
}

export function formatDateVN(iso: string): string {
  const [y, m, d] = iso.split('-');
  return `${Number(d)}/${Number(m)}/${y}`;
}
