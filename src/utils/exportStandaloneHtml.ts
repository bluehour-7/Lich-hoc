import {
  DAY_OFF_SCHEDULE,
  EXAMS,
  NAP_INTRO,
  NAP_NOTE,
  NAP_TIPS,
  PHASES,
  SCHOOL_DAY_SCHEDULE,
  STUDY_METHODS,
  STUDY_METHODS_NOTE,
  SUBJECT_SHORT,
  THREE_STEPS,
  THREE_STEPS_INTRO,
  THREE_STEPS_SUMMARY,
  TIMER_PRESETS,
  WEEKS,
  WEEKLY_RHYTHM,
  WEEKLY_RHYTHM_INTRO,
} from '../data/studyPlan';
import type {
  TaskChecks,
  ThemeMode,
  WrongQuestion,
} from '../hooks/usePersistentState';

function safeJsonForScript(data: unknown): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

export function buildStandaloneHtml(options: {
  checks: TaskChecks;
  wrongQuestions: WrongQuestion[];
  theme: ThemeMode;
}): string {
  const payload = safeJsonForScript({
    exams: EXAMS,
    timerPresets: TIMER_PRESETS,
    schoolDay: SCHOOL_DAY_SCHEDULE,
    dayOff: DAY_OFF_SCHEDULE,
    napIntro: NAP_INTRO,
    napTips: NAP_TIPS,
    napNote: NAP_NOTE,
    phases: PHASES,
    weeklyRhythmIntro: WEEKLY_RHYTHM_INTRO,
    weeklyRhythm: WEEKLY_RHYTHM,
    weeks: WEEKS,
    studyMethods: STUDY_METHODS,
    studyMethodsNote: STUDY_METHODS_NOTE,
    threeStepsIntro: THREE_STEPS_INTRO,
    threeSteps: THREE_STEPS,
    threeStepsSummary: THREE_STEPS_SUMMARY,
    subjectShort: SUBJECT_SHORT,
    initialChecks: options.checks,
    initialWrong: options.wrongQuestions,
    initialTheme: options.theme,
  });

  const htmlClass = options.theme === 'dark' ? ' class="dark"' : '';

  return `<!doctype html>
<html lang="vi"${htmlClass}>
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Kế hoạch ôn thi tháng 1/2027</title>
<meta name="description" content="Lộ trình ôn thi tháng 1/2027 gồm đếm ngược 4 môn thi, đồng hồ bấm giờ phiên học và nghỉ trưa, checklist tương tác 6 tuần và sổ theo dõi câu sai.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root{
  --bg:#F7F8FA;
  --surface:#FFFFFF;
  --surface-alt:#F2F4F7;
  --surface-subtle:#F7F8FA;
  --ink:#141A21;
  --ink-2:#374151;
  --mute:#5B6673;
  --mute-2:#6B7280;
  --line:#E4E7EC;
  --line-soft:#ECEFF3;
  --pine:#166543;
  --pine-fg:#FFFFFF;
  --pine-soft:rgba(22,101,67,.09);
  --pine-wash:rgba(22,101,67,.04);
  --crimson:#B92630;
  --crimson-soft:rgba(185,38,48,.05);
  --amber:#B45309;
  --amber-soft:rgba(180,83,9,.05);
  --btn-dark:#141A21;
  --btn-dark-fg:#FFFFFF;
}
html.dark{
  --bg:#0B1117;
  --surface:#131B24;
  --surface-alt:#18222E;
  --surface-subtle:#0F161E;
  --ink:#E8EDF2;
  --ink-2:#CBD5E1;
  --mute:#98A4B3;
  --mute-2:#7E8B9B;
  --line:#222E3C;
  --line-soft:#1E2A38;
  --pine:#47C18C;
  --pine-fg:#0B1117;
  --pine-soft:rgba(71,193,140,.14);
  --pine-wash:rgba(71,193,140,.06);
  --crimson:#F87171;
  --crimson-soft:rgba(248,113,113,.07);
  --amber:#FBBF24;
  --amber-soft:rgba(251,191,36,.06);
  --btn-dark:#E8EDF2;
  --btn-dark-fg:#0B1117;
}
*,*::before,*::after{box-sizing:border-box}
html,body{margin:0;padding:0;min-height:100%}
body{
  font-family:"Plus Jakarta Sans",ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;
  background:var(--bg);
  color:var(--ink);
  font-size:15px;
  line-height:1.55;
  -webkit-font-smoothing:antialiased;
  transition:background .2s ease,color .2s ease;
}
.mono{font-family:"JetBrains Mono",ui-monospace,SFMono-Regular,Menlo,monospace;font-variant-numeric:tabular-nums}
.tabular{font-variant-numeric:tabular-nums}
button,input,select{font:inherit;color:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--pine);outline-offset:2px}
.app{display:flex;min-height:100vh}

/* Sidebar */
.sidebar{
  width:256px;flex:0 0 256px;
  background:var(--surface);
  border-right:1px solid var(--line);
  display:flex;flex-direction:column;justify-content:space-between;
  position:sticky;top:0;height:100vh;z-index:40;
}
.brand{
  height:64px;padding:0 24px;
  display:flex;align-items:center;justify-content:space-between;
  border-bottom:1px solid var(--line);
}
.brand-btn{
  background:none;border:0;padding:0;
  font-size:16px;font-weight:700;letter-spacing:-.015em;color:var(--ink);
}
.nav{padding:20px 12px;display:flex;flex-direction:column;gap:4px}
.nav-btn{
  width:100%;border:0;background:transparent;
  display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding:10px 14px;border-radius:8px;
  font-size:14px;font-weight:500;color:var(--ink-2);
  text-align:left;transition:background .15s ease,color .15s ease;
}
.nav-btn:hover{background:var(--surface-alt);color:var(--ink)}
.nav-btn.active{background:var(--pine-soft);color:var(--pine);font-weight:600}
.nav-badge{font-size:12px;font-weight:700;color:var(--crimson)}
.side-foot{padding:16px;border-top:1px solid var(--line);display:flex;flex-direction:column;gap:12px}
.prog-head{display:flex;justify-content:space-between;font-size:12px;color:var(--mute);margin-bottom:6px;padding:0 4px}
.prog-bar{height:6px;background:var(--line-soft);border-radius:999px;overflow:hidden}
.prog-fill{height:100%;background:var(--pine);border-radius:999px;transition:width .25s ease}
.side-actions{display:flex;gap:6px}
.btn-soft{
  background:var(--surface-alt);border:0;border-radius:8px;
  padding:8px 12px;font-size:12px;font-weight:500;color:var(--ink-2);
  transition:opacity .15s ease,background .15s ease;
}
.btn-soft:hover{opacity:.88}
.btn-primary{
  background:var(--pine);color:var(--pine-fg);border:0;border-radius:8px;
  padding:9px 16px;font-size:13px;font-weight:600;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  transition:opacity .15s ease;
}
.btn-primary:hover{opacity:.92}
.btn-primary:disabled{opacity:.4;cursor:not-allowed}
.btn-outline{
  background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:8px;
  padding:8px 14px;font-size:13px;font-weight:500;
  display:inline-flex;align-items:center;justify-content:center;gap:6px;
  transition:background .15s ease;
}
.btn-outline:hover{background:var(--surface-alt)}
.btn-danger{
  background:var(--crimson);color:#fff;border:0;border-radius:8px;
  padding:7px 12px;font-size:12px;font-weight:600;
}
.close-mob{display:none;background:none;border:0;font-size:20px;color:var(--mute);padding:4px 8px}

/* Mobile drawer */
.drawer-backdrop{display:none;position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:35}
.drawer-backdrop.open{display:block}

/* Main Column */
.content-col{flex:1;min-width:0;display:flex;flex-direction:column}
.topbar{
  position:sticky;top:0;z-index:25;height:64px;
  background:color-mix(in srgb,var(--surface) 94%,transparent);
  backdrop-filter:blur(8px);
  border-bottom:1px solid var(--line);
  padding:0 32px;
  display:flex;align-items:center;justify-content:space-between;gap:16px;
}
.top-left{display:flex;align-items:center;gap:10px;min-width:0;font-size:14px}
.menu-btn{display:none;background:none;border:0;font-size:20px;color:var(--ink-2);padding:6px 8px;margin-left:-8px;border-radius:8px}
.crumb-root{color:var(--mute-2);white-space:nowrap}
.crumb-sep{color:var(--line)}
.crumb-cur{font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.top-timer{
  display:inline-flex;align-items:center;gap:8px;
  padding:8px 14px;border-radius:8px;font-size:13px;font-weight:600;
  border:1px solid var(--line);background:var(--surface);color:var(--ink);
  white-space:nowrap;flex-shrink:0;
}
.top-timer.running{background:var(--pine);color:var(--pine-fg);border-color:var(--pine)}

main{flex:1;width:100%;max-width:1152px;margin:0 auto;padding:32px}
.stack-lg{display:flex;flex-direction:column;gap:28px}
.stack-md{display:flex;flex-direction:column;gap:18px}
.card{
  background:var(--surface);
  border:1px solid var(--line);
  border-radius:12px;
  overflow:hidden;
}
.card-pad{padding:24px}
.h1{font-size:28px;font-weight:700;letter-spacing:-.02em;margin:0;line-height:1.25}
.h2{font-size:18px;font-weight:600;margin:0;line-height:1.35}
.h3{font-size:15px;font-weight:600;margin:0;line-height:1.35}
.sub{font-size:14px;color:var(--mute);margin:0;line-height:1.6}
.meta{font-size:12px;color:var(--mute);display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.link-btn{background:none;border:0;padding:0;color:var(--pine);font-size:12px;font-weight:600;white-space:nowrap}
.link-btn:hover{text-decoration:underline}

/* Hero Overview */
.hero{display:flex;align-items:center;justify-content:space-between;gap:24px}
.mascot{
  width:64px;height:64px;border-radius:12px;
  background:var(--surface);border:1px solid var(--line);
  display:grid;place-items:center;flex-shrink:0;
}

/* Grids */
.grid-4{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}
.grid-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}
.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
.grid-split{display:grid;grid-template-columns:7fr 5fr;gap:24px;align-items:stretch}

.exam-card{
  background:var(--surface);border:1px solid var(--line);border-radius:12px;
  padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;
}
.exam-foot{
  display:flex;align-items:flex-end;justify-content:space-between;gap:12px;
  padding-top:12px;border-top:1px solid var(--line-soft);
}
.exam-num{font-size:26px;font-weight:700;line-height:1;display:block;text-align:right}
.exam-num.urgent{color:var(--crimson)}
.exam-num.done{color:var(--mute-2)}

/* Checklist */
.list-div{list-style:none;margin:0;padding:0}
.list-div > li{border-top:1px solid var(--line-soft)}
.list-div > li:first-child{border-top:0}
.task-row{display:flex;align-items:flex-start;gap:12px;cursor:pointer;padding:12px 0}
.task-row input{position:absolute;opacity:0;pointer-events:none}
.chk{
  width:20px;height:20px;flex:0 0 20px;margin-top:2px;
  border-radius:6px;border:1.5px solid var(--line);background:var(--surface-subtle);
  display:grid;place-items:center;font-size:12px;font-weight:800;color:transparent;
  transition:background .15s ease,border-color .15s ease;
}
.task-row:hover .chk{border-color:var(--pine)}
.task-row.done .chk{background:var(--pine);border-color:var(--pine);color:var(--pine-fg)}
.task-row.done .task-txt{text-decoration:line-through;color:var(--mute-2)}
.task-txt{font-size:14px;line-height:1.55;margin:2px 0 0}

/* Timer */
.timer-wrap{display:flex;flex-direction:column;justify-content:space-between;gap:20px;height:100%}
.ring-box{position:relative;width:184px;height:184px;margin:0 auto;display:grid;place-items:center}
.ring-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16px}
.ring-time{font-size:32px;font-weight:700;letter-spacing:-.02em;line-height:1}
.ring-label{font-size:11px;color:var(--mute);margin-top:6px;max-width:128px;line-height:1.35}
.presets{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;padding-top:16px;border-top:1px solid var(--line)}
.preset-btn{
  border:0;border-radius:6px;padding:6px 11px;font-size:12px;font-weight:500;
  background:var(--surface-alt);color:var(--ink-2);
}
.preset-btn.active{background:var(--btn-dark);color:var(--btn-dark-fg)}

/* Tabs & Filters */
.tab-bar{
  display:inline-flex;flex-wrap:wrap;gap:4px;padding:4px;
  border-radius:10px;background:var(--surface-alt);
}
.tab-btn{
  border:0;background:transparent;border-radius:8px;
  padding:8px 14px;font-size:13px;font-weight:500;color:var(--mute);
  display:inline-flex;align-items:center;gap:6px;white-space:nowrap;
}
.tab-btn.active{background:var(--surface);color:var(--ink);font-weight:600}
.filters{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px}
.chip-row{display:flex;flex-wrap:wrap;gap:6px}
.chip-btn{
  border:1px solid var(--line);background:var(--surface);color:var(--ink-2);
  border-radius:8px;padding:6px 12px;font-size:12px;font-weight:500;white-space:nowrap;
}
.chip-btn.active{background:var(--pine);border-color:var(--pine);color:var(--pine-fg)}
.chip-btn.dark-active{background:var(--btn-dark);border-color:var(--btn-dark);color:var(--btn-dark-fg)}
.input,.select{
  background:var(--surface-subtle);border:1px solid var(--line);border-radius:8px;
  padding:9px 12px;font-size:14px;color:var(--ink);width:100%;
}
.search-input{width:240px;background:var(--surface)}

/* Day block */
.day-block{padding:20px 24px;border-top:1px solid var(--line-soft);display:grid;grid-template-columns:220px 1fr;gap:16px;align-items:start}
.day-block:first-child{border-top:0}
.day-block.today{background:var(--pine-wash)}
.day-block.exam{background:var(--crimson-soft)}
.day-tag{font-size:12px;color:var(--mute);margin:4px 0 0}
.day-tag.exam{color:var(--crimson);font-weight:600}
.day-tag.special{color:var(--amber);font-weight:500}

/* Schedule rows */
.sched-row{padding:13px 24px;border-top:1px solid var(--line-soft);display:grid;grid-template-columns:120px 1fr;gap:12px;align-items:baseline}
.sched-row:first-child{border-top:0}
.sched-row.focus{background:var(--pine-wash)}
.sched-row.nap{background:var(--amber-soft)}
.sched-time{font-size:12px;font-weight:600;color:var(--mute)}
.sched-row.focus .sched-time{color:var(--pine)}
.sched-row.nap .sched-time{color:var(--amber)}

/* Phase & Step Cards */
.phase-card{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:20px}
.phase-card.current{border-color:color-mix(in srgb,var(--pine) 55%,var(--line))}
.step-card{
  background:var(--surface-subtle);border:1px solid var(--line-soft);border-radius:12px;
  padding:20px;display:flex;flex-direction:column;justify-content:space-between;gap:16px;
}

/* Form layout */
.form-row-top{display:grid;grid-template-columns:160px 1fr;gap:14px}
.form-row-bot{display:flex;gap:12px;align-items:flex-end}
.field label{display:block;font-size:12px;font-weight:500;color:var(--ink-2);margin-bottom:6px}
.wq-row{padding:18px 24px;border-top:1px solid var(--line-soft);display:flex;align-items:center;justify-content:space-between;gap:16px}
.wq-row:first-child{border-top:0}
.wq-actions{display:flex;gap:6px;flex-shrink:0;align-items:center}

/* Modal */
.modal{display:none;position:fixed;inset:0;z-index:60;align-items:center;justify-content:center;padding:16px}
.modal.open{display:flex}
.modal-bg{position:fixed;inset:0;background:rgba(0,0,0,.48)}
.modal-box{position:relative;z-index:1;width:100%;max-width:440px}
.modal-close{position:absolute;top:-44px;right:0;background:var(--surface);border:1px solid var(--line);border-radius:8px;padding:6px 12px;font-size:13px;font-weight:600}

footer{
  margin-top:48px;padding-top:20px;border-top:1px solid var(--line);
  display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;
  font-size:12px;color:var(--mute-2);
}

@media (max-width:1100px){
  .grid-4{grid-template-columns:repeat(2,minmax(0,1fr))}
  .grid-split{grid-template-columns:1fr}
  .grid-2{grid-template-columns:1fr}
}
@media (max-width:900px){
  .sidebar{position:fixed;left:0;top:0;transform:translateX(-100%);transition:transform .2s ease;box-shadow:0 16px 40px rgba(0,0,0,.25)}
  .sidebar.open{transform:translateX(0)}
  .close-mob,.menu-btn{display:inline-flex;align-items:center}
  .topbar{padding:0 16px}
  main{padding:20px 16px}
  .day-block{grid-template-columns:1fr;padding:16px}
  .grid-3{grid-template-columns:1fr}
}
@media (max-width:600px){
  .grid-4{grid-template-columns:1fr}
  .mascot,.crumb-root,.crumb-sep{display:none}
  .form-row-top{grid-template-columns:1fr}
  .form-row-bot{flex-direction:column;align-items:stretch}
  .search-input{width:100%}
  .sched-row{grid-template-columns:1fr;gap:4px}
  .wq-row{flex-direction:column;align-items:flex-start}
}
@media print{
  .sidebar,.topbar,.modal,.no-print{display:none!important}
  main{max-width:100%;padding:0}
  body{background:#fff;color:#000}
}
</style>
</head>
<body>
<div class="app">
  <div class="drawer-backdrop" id="drawerBackdrop"></div>
  <aside class="sidebar" id="sidebar">
    <div>
      <div class="brand">
        <button type="button" class="brand-btn" data-nav="overview">Lộ trình ôn thi</button>
        <button type="button" class="close-mob" id="closeSidebar" aria-label="Đóng menu">×</button>
      </div>
      <nav class="nav" id="sideNav" aria-label="Điều hướng chính">
        <button type="button" class="nav-btn active" data-nav="overview"><span>Tổng quan</span></button>
        <button type="button" class="nav-btn" data-nav="weeks"><span>Lịch từng tuần</span></button>
        <button type="button" class="nav-btn" data-nav="rhythm"><span>Nhịp sinh học</span></button>
        <button type="button" class="nav-btn" data-nav="strategy"><span>Chiến lược ôn</span></button>
        <button type="button" class="nav-btn" data-nav="wrong-notes"><span>Sổ câu sai</span><span class="nav-badge mono" id="dueBadge" hidden></span></button>
      </nav>
    </div>
    <div class="side-foot">
      <div>
        <div class="prog-head"><span>Tiến độ 6 tuần</span><span class="mono" id="overallLabel">0/0</span></div>
        <div class="prog-bar"><div class="prog-fill" id="overallFill" style="width:0%"></div></div>
      </div>
      <div class="side-actions">
        <button type="button" class="btn-soft" style="flex:1" id="themeBtn">Chế độ tối</button>
        <button type="button" class="btn-soft" id="printBtn" title="In lộ trình">In</button>
      </div>
      <button type="button" class="btn-soft" id="saveCopyBtn" style="width:100%">Lưu bản sao kèm tiến độ</button>
      <div style="font-size:12px;color:var(--mute-2);padding:0 4px">Cập nhật 20/12/2026</div>
    </div>
  </aside>

  <div class="content-col">
    <header class="topbar no-print">
      <div class="top-left">
        <button type="button" class="menu-btn" id="openSidebar" aria-label="Mở menu">☰</button>
        <span class="crumb-root">Tháng 1/2027</span>
        <span class="crumb-sep">/</span>
        <span class="crumb-cur" id="topTitle">Tổng quan</span>
      </div>
      <button type="button" class="top-timer" id="openTimerBtn">Đồng hồ học</button>
    </header>
    <main>
      <div id="viewRoot"></div>
      <footer>
        <span>Chúc bạn giữ nhịp ôn tập đều đặn và mùa thi tháng 1 thật suôn sẻ!</span>
        <span class="tabular">4 môn thi · 11/1 – 23/1/2027</span>
      </footer>
    </main>
  </div>
</div>

<div class="modal no-print" id="timerModal" role="dialog" aria-modal="true" aria-label="Đồng hồ phiên học">
  <div class="modal-bg" id="timerModalBg"></div>
  <div class="modal-box">
    <button type="button" class="modal-close" id="closeTimerBtn">Đóng</button>
    <div class="card card-pad" id="timerModalHost"></div>
  </div>
</div>

<script id="plan-data" type="application/json">${payload}</script>
<script>
(function(){
  "use strict";
  var DATA = JSON.parse(document.getElementById("plan-data").textContent);
  var CHECKS_KEY = "exam_plan_all_checks_v1";
  var LEGACY_KEY = "exam_plan_w1_checks_v3";
  var WRONG_KEY = "exam_plan_wrong_questions_v1";
  var THEME_KEY = "exam_plan_theme_v1";

  var state = {
    view: "overview",
    weekId: null,
    subjectFilter: "ALL",
    search: "",
    confirmReset: false,
    rhythmTab: "school",
    wqFilterMode: "active",
    wqFilterSubject: "ALL",
    checks: loadChecks(),
    wrong: loadWrong(),
    theme: loadTheme(),
    timer: {
      preset: DATA.timerPresets[0],
      total: DATA.timerPresets[0].minutes * 60,
      remaining: DATA.timerPresets[0].minutes * 60,
      running: false,
      finished: false,
      sound: true,
      endAt: null,
      interval: null
    }
  };

  function loadChecks(){
    try {
      var cur = localStorage.getItem(CHECKS_KEY);
      if (cur) return JSON.parse(cur);
      var leg = localStorage.getItem(LEGACY_KEY);
      if (leg) return JSON.parse(leg);
    } catch(e){}
    return Object.assign({}, DATA.initialChecks || {});
  }
  function saveChecks(){
    try { localStorage.setItem(CHECKS_KEY, JSON.stringify(state.checks)); } catch(e){}
  }
  function loadWrong(){
    try {
      var s = localStorage.getItem(WRONG_KEY);
      if (s) return JSON.parse(s);
    } catch(e){}
    return Array.isArray(DATA.initialWrong) ? DATA.initialWrong.slice() : [];
  }
  function saveWrong(){
    try { localStorage.setItem(WRONG_KEY, JSON.stringify(state.wrong)); } catch(e){}
  }
  function loadTheme(){
    try {
      var t = localStorage.getItem(THEME_KEY);
      if (t === "light" || t === "dark") return t;
    } catch(e){}
    return DATA.initialTheme === "dark" ? "dark" : "light";
  }
  function applyTheme(){
    if (state.theme === "dark") document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
    var btn = document.getElementById("themeBtn");
    if (btn) btn.textContent = state.theme === "dark" ? "Chế độ sáng" : "Chế độ tối";
    try { localStorage.setItem(THEME_KEY, state.theme); } catch(e){}
  }

  function esc(str){
    return String(str == null ? "" : str)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function todayISO(){
    var n = new Date();
    return n.getFullYear() + "-" + String(n.getMonth()+1).padStart(2,"0") + "-" + String(n.getDate()).padStart(2,"0");
  }
  function daysUntil(iso){
    var n = new Date();
    var t = new Date(n.getFullYear(), n.getMonth(), n.getDate());
    var p = iso.split("-").map(Number);
    var d = new Date(p[0], p[1]-1, p[2]);
    return Math.round((d.getTime() - t.getTime()) / 86400000);
  }
  function addDays(iso, days){
    var p = iso.split("-").map(Number);
    var d = new Date(p[0], p[1]-1, p[2]);
    d.setDate(d.getDate() + days);
    return d.getFullYear() + "-" + String(d.getMonth()+1).padStart(2,"0") + "-" + String(d.getDate()).padStart(2,"0");
  }
  function fmtDate(iso){
    var p = iso.split("-");
    return Number(p[2]) + "/" + Number(p[1]) + "/" + p[0];
  }
  function fmtClock(sec){
    var m = Math.floor(sec/60), s = sec%60;
    return String(m).padStart(2,"0") + ":" + String(s).padStart(2,"0");
  }
  function chime(){
    if (!state.timer.sound) return;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      var ctx = new AC(), now = ctx.currentTime;
      [523.25, 659.25, 783.99].forEach(function(freq, i){
        var o = ctx.createOscillator(), g = ctx.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(freq, now + i*0.14);
        g.gain.setValueAtTime(0.001, now + i*0.14);
        g.gain.exponentialRampToValueAtTime(0.11, now + i*0.14 + 0.03);
        g.gain.exponentialRampToValueAtTime(0.0001, now + i*0.14 + 0.55);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + i*0.14); o.stop(now + i*0.14 + 0.6);
      });
    } catch(e){}
  }

  function setInitialWeek(){
    var t = todayISO();
    var found = DATA.weeks.find(function(w){ return t >= w.startISO && t <= w.endISO; });
    state.weekId = found ? found.id : DATA.weeks[0].id;
  }
  setInitialWeek();

  function allTaskIds(){
    var out = [];
    DATA.weeks.forEach(function(w){ w.days.forEach(function(d){ d.tasks.forEach(function(t){ out.push(t.id); }); }); });
    return out;
  }
  function dueWrongCount(){
    var t = todayISO();
    return state.wrong.filter(function(i){ return !i.mastered && i.nextReviewISO <= t; }).length;
  }
  function updateChrome(){
    var ids = allTaskIds();
    var done = ids.filter(function(id){ return !!state.checks[id]; }).length;
    var pct = ids.length ? Math.round(done/ids.length*100) : 0;
    document.getElementById("overallLabel").textContent = done + "/" + ids.length;
    document.getElementById("overallFill").style.width = pct + "%";

    var due = dueWrongCount();
    var badge = document.getElementById("dueBadge");
    if (due > 0) { badge.hidden = false; badge.textContent = String(due); }
    else { badge.hidden = true; }

    var titles = { overview:"Tổng quan", weeks:"Lịch từng tuần", rhythm:"Nhịp sinh học", strategy:"Chiến lược ôn", "wrong-notes":"Sổ câu sai" };
    document.getElementById("topTitle").textContent = titles[state.view] || "Tổng quan";
    document.querySelectorAll("#sideNav .nav-btn").forEach(function(b){
      b.classList.toggle("active", b.dataset.nav === state.view);
    });
    updateTimerUI();
  }

  function timerMarkup(){
    var tm = state.timer;
    var size = 184, sw = 7, r = (size - sw)/2, c = 2*Math.PI*r;
    var prog = tm.total > 0 ? Math.min(1, Math.max(0, 1 - tm.remaining/tm.total)) : 0;
    var off = c * (1 - prog);
    var col = tm.finished ? "#B92630" : tm.preset.id.indexOf("nap") >= 0 ? "#B45309" : (state.theme === "dark" ? "#47C18C" : "#166543");
    var presets = DATA.timerPresets.map(function(p){
      return '<button type="button" class="preset-btn' + (p.id === tm.preset.id ? ' active' : '') + '" data-preset="' + esc(p.id) + '">' + esc(p.shortLabel) + '</button>';
    }).join("");
    return '<div class="timer-wrap">' +
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px">' +
        '<div><h2 class="h2">Đồng hồ phiên học</h2><p class="sub" style="margin-top:4px">' + esc(tm.preset.description) + '</p></div>' +
        '<button type="button" class="btn-soft" data-sound-toggle="1">' + (tm.sound ? 'Chuông: Bật' : 'Chuông: Tắt') + '</button>' +
      '</div>' +
      '<div class="ring-box">' +
        '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" style="transform:rotate(-90deg)" aria-hidden="true">' +
          '<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="var(--line-soft)" stroke-width="'+sw+'"/>' +
          '<circle cx="'+(size/2)+'" cy="'+(size/2)+'" r="'+r+'" fill="none" stroke="'+col+'" stroke-width="'+sw+'" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+off+'" style="transition:stroke-dashoffset .25s ease"/>' +
        '</svg>' +
        '<div class="ring-center">' +
          '<span class="ring-time mono">' + (tm.finished ? 'Xong!' : fmtClock(tm.remaining)) + '</span>' +
          '<span class="ring-label">' + esc(tm.preset.label) + '</span>' +
        '</div>' +
      '</div>' +
      '<div>' +
        '<div style="display:flex;justify-content:center;gap:8px;margin-bottom:16px">' +
          '<button type="button" class="btn-primary" style="min-width:140px" data-timer-toggle="1">' + (tm.running ? 'Tạm dừng' : tm.finished ? 'Chạy lại' : 'Bắt đầu') + '</button>' +
          '<button type="button" class="btn-outline" data-timer-reset="1">Đặt lại</button>' +
        '</div>' +
        '<div class="presets">' + presets + '</div>' +
      '</div>' +
    '</div>';
  }

  function updateTimerUI(){
    var tm = state.timer;
    var btn = document.getElementById("openTimerBtn");
    if (tm.running) {
      btn.classList.add("running");
      btn.textContent = fmtClock(tm.remaining) + " · " + tm.preset.shortLabel;
      document.title = fmtClock(tm.remaining) + " · " + tm.preset.shortLabel + " — Kế hoạch ôn thi tháng 1/2027";
    } else if (tm.finished) {
      btn.classList.remove("running");
      btn.textContent = "Hết giờ!";
      document.title = "Xong! · Kế hoạch ôn thi tháng 1/2027";
    } else {
      btn.classList.remove("running");
      btn.textContent = "Đồng hồ học";
      document.title = "Kế hoạch ôn thi tháng 1/2027";
    }
    var inlineHost = document.getElementById("overviewTimerHost");
    if (inlineHost) inlineHost.innerHTML = timerMarkup();
    var modalHost = document.getElementById("timerModalHost");
    if (modalHost && document.getElementById("timerModal").classList.contains("open")) {
      modalHost.innerHTML = timerMarkup();
    }
  }

  function startTimerLoop(){
    var tm = state.timer;
    if (tm.interval) clearInterval(tm.interval);
    tm.endAt = Date.now() + tm.remaining * 1000;
    tm.running = true;
    tm.finished = false;
    tm.interval = setInterval(function(){
      var diff = Math.max(0, Math.round((tm.endAt - Date.now()) / 1000));
      tm.remaining = diff;
      if (diff === 0) {
        clearInterval(tm.interval);
        tm.interval = null;
        tm.running = false;
        tm.finished = true;
        chime();
      }
      updateTimerUI();
    }, 250);
    updateTimerUI();
  }
  function pauseTimer(){
    var tm = state.timer;
    if (tm.interval) { clearInterval(tm.interval); tm.interval = null; }
    tm.running = false;
    tm.endAt = null;
    updateTimerUI();
  }
  function selectPreset(id, autoStart){
    var p = DATA.timerPresets.find(function(x){ return x.id === id; });
    if (!p) return;
    pauseTimer();
    state.timer.preset = p;
    state.timer.total = p.minutes * 60;
    state.timer.remaining = p.minutes * 60;
    state.timer.finished = false;
    if (autoStart) startTimerLoop();
    else updateTimerUI();
  }
  function startMinutes(mins){
    var p = DATA.timerPresets.find(function(x){ return x.minutes === mins; });
    if (p) {
      selectPreset(p.id, true);
      document.getElementById("timerModal").classList.add("open");
      document.getElementById("timerModalHost").innerHTML = timerMarkup();
    }
  }

  function mascotSVG(){
    return '<div class="mascot" aria-hidden="true"><svg width="46" height="46" viewBox="0 0 96 96" fill="none">' +
      '<path d="M32 30 C25 22,20 16,22 10 M25 20 L18 18 M28 24 L33 17" stroke="#8c5832" stroke-width="3.5" stroke-linecap="round"/>' +
      '<path d="M64 30 C71 22,76 16,74 10 M71 20 L78 18 M68 24 L63 17" stroke="#8c5832" stroke-width="3.5" stroke-linecap="round"/>' +
      '<ellipse cx="24" cy="36" rx="7" ry="4.5" transform="rotate(-25 24 36)" fill="#b87a4b"/>' +
      '<ellipse cx="72" cy="36" rx="7" ry="4.5" transform="rotate(25 72 36)" fill="#b87a4b"/>' +
      '<circle cx="48" cy="46" r="22" fill="#c98b5b"/><ellipse cx="48" cy="53" rx="13" ry="10" fill="#f3d6bc"/>' +
      '<path d="M32 30 C35 14,58 12,65 28 Z" fill="#b92630"/><path d="M62 21 C70 22,74 28,72 33" stroke="#b92630" stroke-width="6" stroke-linecap="round"/>' +
      '<circle cx="73" cy="34" r="5" fill="#fff"/><rect x="29" y="27" width="38" height="7" rx="3.5" fill="#fff"/>' +
      '<circle cx="40" cy="43" r="2.6" fill="#1b2420"/><circle cx="56" cy="43" r="2.6" fill="#1b2420"/>' +
      '<circle cx="48" cy="50" r="4.2" fill="#d92b3a"/><path d="M44 56 Q48 59.5 52 56" stroke="#5c3820" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M24 72 L48 76 L72 72 L72 86 L48 90 L24 86 Z" fill="#166543"/>' +
      '<path d="M26 70 L48 74 L70 70 L70 83 L48 87 L26 83 Z" fill="#fffdf9"/>' +
      '<line x1="48" y1="74" x2="48" y2="87" stroke="#d49b2b" stroke-width="2"/></svg></div>';
  }

  function renderOverview(){
    var t = todayISO();
    var info = null, isExact = false;
    DATA.weeks.forEach(function(w){
      w.days.forEach(function(d){
        if (d.dateISO === t) { info = { week:w, day:d }; isExact = true; }
      });
    });
    if (!info) {
      DATA.weeks.forEach(function(w){
        w.days.forEach(function(d){
          if (!info && d.dateISO > t) info = { week:w, day:d };
        });
      });
    }
    if (!info) {
      var lw = DATA.weeks[0];
      info = { week:lw, day:lw.days[lw.days.length-1] };
    }
    var phase = DATA.phases.find(function(p){ return t >= p.startISO && t <= p.endISO; }) || DATA.phases[0];
    var upcoming = DATA.exams.map(function(e){ return { e:e, days:daysUntil(e.dateISO) }; }).find(function(x){ return x.days >= 0; });
    var wTasks = [];
    info.week.days.forEach(function(d){ d.tasks.forEach(function(tk){ wTasks.push(tk); }); });
    var wDone = wTasks.filter(function(tk){ return !!state.checks[tk.id]; }).length;
    var due = dueWrongCount();

    var examCards = DATA.exams.map(function(e){
      var d = daysUntil(e.dateISO);
      var cls = d < 0 ? "done" : d <= 7 ? "urgent" : "";
      var num = d < 0 ? "Xong" : d === 0 ? "Nay" : String(d);
      var lbl = d < 0 ? "đã qua" : d === 0 ? "thi hôm nay" : "ngày nữa";
      return '<div class="exam-card">' +
        '<div><div class="meta">' + esc(e.format) + ' · ' + esc(e.displayDate) + '</div><h2 class="h3" style="margin-top:6px">' + esc(e.name) + '</h2></div>' +
        '<div class="exam-foot"><span style="font-size:12px;color:var(--mute)">' + esc(e.note) + '</span>' +
        '<div><span class="exam-num mono ' + cls + '">' + num + '</span><span style="display:block;font-size:11px;color:var(--mute);text-align:right;margin-top:4px">' + lbl + '</span></div></div>' +
      '</div>';
    }).join("");

    var dayTasks = info.day.tasks.map(function(tk){
      var done = !!state.checks[tk.id];
      return '<li><label class="task-row' + (done ? ' done' : '') + '">' +
        '<input type="checkbox" data-task="' + esc(tk.id) + '"' + (done ? ' checked' : '') + '>' +
        '<span class="chk">' + (done ? '✓' : '') + '</span>' +
        '<div>' + (tk.time ? '<div class="mono" style="font-size:12px;color:var(--mute)">' + esc(tk.time) + '</div>' : '') +
        '<p class="task-txt">' + esc(tk.text) + '</p></div></label></li>';
    }).join("");

    var phaseCards = DATA.phases.map(function(p, i){
      var cur = p.id === phase.id;
      return '<div class="phase-card' + (cur ? ' current' : '') + '">' +
        '<div class="meta" style="justify-content:space-between"><span class="mono">' + esc(p.range) + '</span>' + (cur ? '<span style="color:var(--pine);font-weight:600">Hiện tại</span>' : '') + '</div>' +
        '<h3 class="h3" style="margin:8px 0 6px">0' + (i+1) + '. ' + esc(p.title) + '</h3>' +
        '<p class="sub" style="font-size:12px">' + esc(p.description) + '</p></div>';
    }).join("");

    return '<div class="stack-lg">' +
      '<section class="hero">' +
        '<div><div class="meta"><span>Giai đoạn hiện tại: ' + esc(phase.title) + ' (' + esc(phase.range) + ')</span><span>·</span><span>' + esc(info.week.title) + ': ' + wDone + '/' + wTasks.length + ' mục xong</span></div>' +
        '<h1 class="h1" style="margin:8px 0">Kế hoạch ôn thi tháng 1/2027</h1>' +
        '<p class="sub">' + (upcoming ? 'Môn thi gần nhất là ' + esc(upcoming.e.name) + ' (' + esc(upcoming.e.displayDate) + '), còn ' + upcoming.days + ' ngày. Giữ nhịp đều đặn từng khối học nhỏ.' : 'Chúc mừng bạn đã hoàn thành trọn vẹn kỳ thi tháng 1/2027.') + '</p></div>' +
        mascotSVG() +
      '</section>' +
      '<section class="grid-4">' + examCards + '</section>' +
      '<section class="grid-split">' +
        '<div class="card card-pad" style="display:flex;flex-direction:column;justify-content:space-between;gap:20px">' +
          '<div><div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;margin-bottom:14px">' +
            '<div><div style="font-size:12px;font-weight:600;color:var(--pine)">' + (isExact ? 'Hôm nay' : 'Ngày kế tiếp') + ' · ' + esc(info.day.tag) + '</div>' +
            '<h2 class="h2" style="margin-top:4px">' + esc(info.day.title) + ' (' + esc(info.week.title) + ')</h2></div>' +
            '<button type="button" class="link-btn" data-nav="weeks" data-week="' + esc(info.week.id) + '">Xem cả tuần →</button></div>' +
            '<ul class="list-div">' + dayTasks + '</ul></div>' +
          '<div class="grid-2" style="padding-top:16px;border-top:1px solid var(--line-soft);gap:12px">' +
            '<button type="button" data-nav="rhythm" style="text-align:left;background:var(--surface-subtle);border:0;border-radius:10px;padding:14px">' +
              '<div class="h3" style="font-size:14px">Nhịp sinh học ngày nghỉ / đi học</div>' +
              '<div style="font-size:12px;color:var(--mute);margin-top:4px">Khung ngủ trưa 20–25 phút & giờ cố định.</div></button>' +
            '<button type="button" data-nav="wrong-notes" style="text-align:left;background:var(--surface-subtle);border:0;border-radius:10px;padding:14px">' +
              '<div class="h3" style="font-size:14px">Sổ câu sai (nhắc sau 3 ngày)</div>' +
              '<div style="font-size:12px;color:var(--mute);margin-top:4px">' + (due > 0 ? due + ' câu đã đến hạn làm lại.' : 'Ghi câu ✗ để tự hẹn ngày ôn lại.') + '</div></button>' +
          '</div>' +
        '</div>' +
        '<div class="card card-pad" id="overviewTimerHost">' + timerMarkup() + '</div>' +
      '</section>' +
      '<section class="stack-md">' +
        '<div style="display:flex;justify-content:space-between;align-items:center"><h2 class="h2">Bốn giai đoạn ôn tập</h2>' +
        '<button type="button" class="link-btn" data-nav="strategy">Xem chiến lược →</button></div>' +
        '<div class="grid-4">' + phaseCards + '</div>' +
      '</section>' +
    '</div>';
  }

  function renderWeeks(){
    var week = DATA.weeks.find(function(w){ return w.id === state.weekId; }) || DATA.weeks[0];
    var ids = [];
    week.days.forEach(function(d){ d.tasks.forEach(function(t){ ids.push(t.id); }); });
    var doneCount = ids.filter(function(id){ return !!state.checks[id]; }).length;
    var pct = ids.length ? Math.round(doneCount / ids.length * 100) : 0;
    var t = todayISO();

    var tabs = DATA.weeks.map(function(w){
      var wIds = [];
      w.days.forEach(function(d){ d.tasks.forEach(function(tk){ wIds.push(tk.id); }); });
      var wDone = wIds.filter(function(id){ return !!state.checks[id]; }).length;
      return '<button type="button" class="tab-btn' + (w.id === week.id ? ' active' : '') + '" data-select-week="' + esc(w.id) + '">' +
        esc(w.title) + ' <span class="mono" style="font-size:11px;opacity:.75">' + wDone + '/' + wIds.length + '</span></button>';
    }).join("");

    var filters = [
      ["ALL","Tất cả"],["NLM","NLM"],["VLH","Vật liệu học"],["SBVL","SBVL"],["KTCT","KTCT"],["EXAM","Ngày thi"]
    ].map(function(f){
      return '<button type="button" class="chip-btn' + (state.subjectFilter === f[0] ? ' active' : '') + '" data-sub-filter="' + f[0] + '">' + f[1] + '</button>';
    }).join("");

    var q = state.search.trim().toLowerCase();
    var daysHtml = week.days.map(function(day){
      var tasks = day.tasks.filter(function(tk){
        var okSub = state.subjectFilter === "ALL" || tk.subjects.indexOf(state.subjectFilter) >= 0;
        var okQ = !q || tk.text.toLowerCase().indexOf(q) >= 0 || day.title.toLowerCase().indexOf(q) >= 0 || day.tag.toLowerCase().indexOf(q) >= 0 || (tk.time && tk.time.toLowerCase().indexOf(q) >= 0);
        return okSub && okQ;
      });
      if (!tasks.length) return "";
      var isToday = day.dateISO === t;
      var isExam = day.dayType === "exam";
      var isSpecial = day.dayType === "holiday" || day.dayType === "check";
      var list = tasks.map(function(tk){
        var done = !!state.checks[tk.id];
        var subs = tk.subjects.map(function(s){ return DATA.subjectShort[s] || s; }).join(" / ");
        return '<li style="border:0"><label class="task-row' + (done ? ' done' : '') + '" style="padding:6px 0">' +
          '<input type="checkbox" data-task="' + esc(tk.id) + '"' + (done ? ' checked' : '') + '>' +
          '<span class="chk">' + (done ? '✓' : '') + '</span>' +
          '<div><div class="meta">' + (tk.time ? '<span class="mono" style="color:var(--ink-2)">' + esc(tk.time) + '</span><span>·</span>' : '') + '<span>' + esc(subs) + '</span></div>' +
          '<p class="task-txt">' + esc(tk.text) + '</p></div></label></li>';
      }).join("");
      return '<div class="day-block' + (isToday ? ' today' : isExam ? ' exam' : '') + '">' +
        '<div><div class="h3" style="font-size:14px;' + (isExam ? 'color:var(--crimson)' : '') + '">' + esc(day.title) + (isToday ? ' <span style="color:var(--pine);font-size:12px">· Hôm nay</span>' : '') + '</div>' +
        '<p class="day-tag' + (isExam ? ' exam' : isSpecial ? ' special' : '') + '">' + esc(day.tag) + '</p></div>' +
        '<ul class="list-div">' + list + '</ul></div>';
    }).join("");

    var resetArea = "";
    if (doneCount > 0) {
      resetArea = state.confirmReset
        ? '<div style="display:flex;gap:8px"><button type="button" class="btn-danger" data-reset-confirm="1">Xác nhận đặt lại</button><button type="button" class="btn-soft" data-reset-cancel="1">Hủy</button></div>'
        : '<button type="button" class="btn-outline" style="font-size:12px;padding:6px 12px" data-reset-ask="1">Đặt lại ' + esc(week.title) + '</button>';
    }

    return '<div class="stack-md">' +
      '<div><h1 class="h1" style="font-size:24px">Lịch từng tuần</h1><p class="sub" style="margin-top:4px">Đánh dấu hoàn thành cho cả 6 tuần. Tiến độ được tự động lưu trên trình duyệt của bạn.</p></div>' +
      '<div style="overflow-x:auto"><div class="tab-bar">' + tabs + '</div></div>' +
      '<div class="filters"><div class="chip-row">' + filters + '</div>' +
      '<input class="input search-input" id="weekSearch" type="text" placeholder="Tìm trong tuần này..." value="' + esc(state.search) + '"></div>' +
      '<section class="card">' +
        '<div class="card-pad" style="border-bottom:1px solid var(--line)">' +
          '<div style="display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:12px;margin-bottom:14px">' +
            '<div style="max-width:720px"><div class="meta"><span class="mono">' + esc(week.range) + '</span><span>·</span><span class="mono">' + doneCount + '/' + ids.length + ' mục xong (' + pct + '%)</span></div>' +
            '<h2 class="h2" style="margin:6px 0">' + esc(week.title) + ': ' + esc(week.range) + '</h2>' +
            '<p class="sub">' + esc(week.summary) + '</p></div>' +
            resetArea +
          '</div>' +
          '<div class="prog-bar"><div class="prog-fill" style="width:' + pct + '%"></div></div>' +
        '</div>' +
        (daysHtml || '<div class="card-pad" style="text-align:center"><p class="sub">Không có mục nào khớp với bộ lọc hiện tại.</p></div>') +
      '</section></div>';
  }

  function renderScheduleCard(sched){
    var rows = sched.slots.map(function(s){
      var qm = s.isNap ? (sched.id === "school" ? 20 : 25) : s.isFocus ? (sched.id === "school" ? 80 : 90) : null;
      return '<div class="sched-row' + (s.isFocus ? ' focus' : s.isNap ? ' nap' : '') + '">' +
        '<span class="sched-time mono">' + esc(s.time) + '</span>' +
        '<div><div style="font-size:14px">' + esc(s.activity) + '</div>' +
        (qm ? '<button type="button" class="link-btn" style="margin-top:6px" data-start-mins="' + qm + '">▶ Bấm giờ ' + qm + ' phút</button>' : '') +
        '</div></div>';
    }).join("");
    return '<section class="card" style="display:flex;flex-direction:column;justify-content:space-between">' +
      '<div><div class="card-pad" style="border-bottom:1px solid var(--line)">' +
      '<div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px"><h2 class="h2">' + esc(sched.title) + '</h2><span style="font-size:12px;color:var(--mute)">' + esc(sched.daysLabel) + '</span></div>' +
      '<p class="sub" style="margin-top:6px">' + esc(sched.summary) + '</p></div>' + rows + '</div>' +
      '<div style="padding:14px 24px;background:var(--surface-subtle);border-top:1px solid var(--line);font-size:12px;color:var(--ink-2)">Lưu ý: ' + esc(sched.note) + '</div></section>';
  }

  function renderRhythm(){
    var tips = DATA.napTips.map(function(tp, i){
      return '<li style="padding:12px 0;display:flex;gap:14px;align-items:flex-start">' +
        '<span class="mono" style="font-size:12px;color:var(--mute);margin-top:2px">0' + (i+1) + '</span>' +
        '<div style="font-size:14px"><strong>' + esc(tp.lead) + '</strong> ' + esc(tp.body) + '</div></li>';
    }).join("");
    return '<div class="stack-lg">' +
      '<div><h1 class="h1" style="font-size:24px">Nhịp sinh học hàng ngày</h1><p class="sub" style="margin-top:4px">Hai khung giờ cố định giúp giữ năng lượng ổn định và không học dồn vào buổi tối.</p></div>' +
      '<div class="grid-2">' + renderScheduleCard(DATA.schoolDay) + renderScheduleCard(DATA.dayOff) + '</div>' +
      '<section class="card card-pad stack-md">' +
        '<div><h2 class="h2">Ngủ trưa mà không ngủ quên</h2><p class="sub" style="margin-top:6px">' + esc(DATA.napIntro) + '</p></div>' +
        '<ul class="list-div">' + tips + '</ul>' +
        '<div style="padding:14px 16px;background:var(--surface-subtle);border:1px solid var(--line);border-radius:8px;font-size:14px;color:var(--ink-2)">' + esc(DATA.napNote) + '</div>' +
      '</section></div>';
  }

  function renderStrategy(){
    var t = todayISO();
    var steps = DATA.threeSteps.map(function(st){
      return '<div class="step-card"><div>' +
        '<div class="meta" style="justify-content:space-between"><span style="color:var(--pine);font-weight:600">' + esc(st.step) + '</span><span class="mono">' + esc(st.duration) + '</span></div>' +
        '<h3 class="h3" style="margin:8px 0 6px">' + esc(st.title) + '</h3>' +
        '<p class="sub" style="font-size:13px">' + esc(st.detail) + '</p></div>' +
        (st.presetMinutes ? '<button type="button" class="btn-outline" style="width:100%;font-size:12px" data-start-mins="' + st.presetMinutes + '">▶ Bấm giờ ' + st.presetMinutes + ' phút</button>' : '') +
      '</div>';
    }).join("");

    var methods = DATA.studyMethods.map(function(m){
      return '<div class="day-block" style="grid-template-columns:220px 1fr"><div><div class="h3" style="font-size:14px">' + esc(m.subject) + '</div><div class="day-tag">' + esc(m.type) + '</div></div><p class="sub" style="color:var(--ink-2)">' + esc(m.description) + '</p></div>';
    }).join("");

    var phases = DATA.phases.map(function(p, i){
      var cur = t >= p.startISO && t <= p.endISO;
      return '<div class="phase-card' + (cur ? ' current' : '') + '">' +
        '<div class="meta" style="justify-content:space-between"><span class="mono">' + esc(p.range) + '</span><span>' + (cur ? 'Đang diễn ra' : esc(p.emphasis)) + '</span></div>' +
        '<h3 class="h3" style="margin:8px 0 6px">0' + (i+1) + '. ' + esc(p.title) + '</h3>' +
        '<p class="sub">' + esc(p.description) + '</p></div>';
    }).join("");

    var rhythm = DATA.weeklyRhythm.map(function(g){
      var rows = g.rows.map(function(r){
        return '<div class="sched-row" style="' + (r.isExam ? 'background:var(--crimson-soft)' : '') + '">' +
          '<span class="sched-time mono" style="' + (r.isExam ? 'color:var(--crimson)' : 'color:var(--pine)') + '">' + esc(r.day) + '</span>' +
          '<span style="font-size:14px">' + esc(r.detail) + '</span></div>';
      }).join("");
      return '<div class="card"><div style="padding:14px 24px;border-bottom:1px solid var(--line);display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px">' +
        '<strong style="font-size:14px">' + esc(g.title) + '</strong><span style="font-size:12px;color:var(--mute)">' + esc(g.range) + '</span></div>' + rows + '</div>';
    }).join("");

    return '<div class="stack-lg">' +
      '<div><h1 class="h1" style="font-size:24px">Chiến lược ôn tập</h1><p class="sub" style="margin-top:4px">Tổng quan 4 giai đoạn, nhịp tuần tóm tắt, cách học từng môn và quy tắc làm mỗi câu theo 3 nấc.</p></div>' +
      '<section class="card card-pad stack-md">' +
        '<div><h2 class="h2">Làm mỗi câu theo 3 nấc</h2><p class="sub" style="margin-top:6px">' + esc(DATA.threeStepsIntro) + '</p></div>' +
        '<div class="grid-3">' + steps + '</div>' +
        '<p class="sub" style="padding-top:16px;border-top:1px solid var(--line-soft);color:var(--ink-2)">' + esc(DATA.threeStepsSummary) + '</p>' +
      '</section>' +
      '<section class="stack-md"><h2 class="h2">Cách học từng môn</h2><div class="card">' + methods +
        '<div style="padding:14px 24px;background:var(--surface-subtle);border-top:1px solid var(--line);font-size:13px;color:var(--ink-2)">' + esc(DATA.studyMethodsNote) + '</div></div></section>' +
      '<section class="stack-md"><h2 class="h2">Bốn giai đoạn đến ngày thi</h2><div class="grid-2">' + phases + '</div></section>' +
      '<section class="stack-md"><div><h2 class="h2">Nhịp tuần tóm tắt đến ngày thi</h2><p class="sub" style="margin-top:4px">' + esc(DATA.weeklyRhythmIntro) + '</p></div>' + rhythm + '</section>' +
    '</div>';
  }

  function renderWrongNotes(){
    var t = todayISO();
    var activeN = state.wrong.filter(function(i){ return !i.mastered; }).length;
    var dueN = state.wrong.filter(function(i){ return !i.mastered && i.nextReviewISO <= t; }).length;
    var mastN = state.wrong.filter(function(i){ return i.mastered; }).length;
    var list = state.wrong.filter(function(i){
      if (state.wqFilterSubject !== "ALL" && i.subject !== state.wqFilterSubject) return false;
      if (state.wqFilterMode === "mastered") return i.mastered;
      if (state.wqFilterMode === "due") return !i.mastered && i.nextReviewISO <= t;
      return !i.mastered;
    }).sort(function(a,b){ return a.nextReviewISO.localeCompare(b.nextReviewISO); });

    var rows = list.map(function(item){
      var isDue = !item.mastered && item.nextReviewISO <= t;
      var status = item.mastered ? "Đã làm vững" : isDue ? "Đến hạn ôn lại (" + fmtDate(item.nextReviewISO) + ")" : "Hẹn ôn lại: " + fmtDate(item.nextReviewISO);
      return '<div class="wq-row"><div>' +
        '<div class="meta"><strong style="color:var(--ink)">' + esc(item.subject) + '</strong><span>·</span>' +
        '<span style="' + (isDue ? 'color:var(--crimson);font-weight:600' : '') + '">' + esc(status) + '</span><span>·</span>' +
        '<span class="mono">' + item.reviewCount + ' lần ôn</span></div>' +
        '<div style="font-size:14px;font-weight:500;margin-top:4px;' + (item.mastered ? 'text-decoration:line-through;color:var(--mute-2)' : '') + '">' + esc(item.title) + '</div>' +
        (item.note ? '<div style="font-size:12px;color:var(--mute);margin-top:3px">' + esc(item.note) + '</div>' : '') +
      '</div><div class="wq-actions">' +
        (!item.mastered ? '<button type="button" class="btn-soft" data-wq-rev="' + esc(item.id) + '">Đã ôn lại</button>' : '') +
        '<button type="button" class="btn-outline" style="font-size:12px;padding:6px 10px" data-wq-mast="' + esc(item.id) + '">' + (item.mastered ? 'Học lại' : 'Đã vững') + '</button>' +
        '<button type="button" class="btn-soft" style="color:var(--crimson)" data-wq-del="' + esc(item.id) + '" aria-label="Xóa">Xóa</button>' +
      '</div></div>';
    }).join("");

    var subBtns = [["ALL","Mọi môn"],["NLM","NLM"],["VLH","Vật liệu học"],["SBVL","SBVL"],["KTCT","KTCT"]].map(function(s){
      return '<button type="button" class="chip-btn' + (state.wqFilterSubject === s[0] ? ' dark-active' : '') + '" data-wq-sub="' + s[0] + '">' + s[1] + '</button>';
    }).join("");

    return '<div class="stack-md">' +
      '<div><h1 class="h1" style="font-size:24px">Sổ câu sai</h1><p class="sub" style="margin-top:4px">Ghi lại các câu ✗ khi làm bài. Mỗi câu mới sẽ tự hẹn ngày làm lại sau 3 ngày (spaced repetition).</p></div>' +
      '<form class="card card-pad stack-md" id="wqForm">' +
        '<div class="form-row-top">' +
          '<div class="field"><label for="wqSub">Môn học</label><select class="select" id="wqSub"><option value="NLM">NLM</option><option value="VLH" selected>Vật liệu học</option><option value="SBVL">SBVL</option><option value="KTCT">KTCT</option></select></div>' +
          '<div class="field"><label for="wqTitle">Câu hỏi / dạng bài chưa làm được</label><input class="input" id="wqTitle" type="text" placeholder="Ví dụ: NLM chương 2 câu 14 — tính bậc tự do cơ cấu phẳng"></div>' +
        '</div>' +
        '<div class="form-row-bot">' +
          '<div class="field" style="flex:1"><label for="wqNote">Ghi chú ngắn / chỗ hay nhầm (không bắt buộc)</label><input class="input" id="wqNote" type="text" placeholder="Ví dụ: Quên trừ khớp thừa khi tính W"></div>' +
          '<button type="submit" class="btn-primary">Thêm vào sổ</button>' +
        '</div>' +
      '</form>' +
      '<div class="filters">' +
        '<div class="tab-bar">' +
          '<button type="button" class="tab-btn' + (state.wqFilterMode==="active"?" active":"") + '" data-wq-mode="active">Đang ôn ('+activeN+')</button>' +
          '<button type="button" class="tab-btn' + (state.wqFilterMode==="due"?" active":"") + '" data-wq-mode="due">Đến hạn ('+dueN+')</button>' +
          '<button type="button" class="tab-btn' + (state.wqFilterMode==="mastered"?" active":"") + '" data-wq-mode="mastered">Đã vững ('+mastN+')</button>' +
        '</div>' +
        '<div class="chip-row">' + subBtns + '</div>' +
      '</div>' +
      '<section class="card">' +
        (rows || '<div class="card-pad" style="text-align:center"><p class="h3" style="font-size:14px">' + (state.wrong.length ? 'Không có mục nào trong danh sách này' : 'Chưa có câu sai nào được ghi lại') + '</p><p class="sub" style="font-size:12px;margin-top:6px">Khi gặp câu ✗, hãy thêm ở khung phía trên. Ứng dụng sẽ tự hẹn ôn lại sau 3 ngày.</p></div>') +
      '</section></div>';
  }

  function render(){
    applyTheme();
    updateChrome();
    var root = document.getElementById("viewRoot");
    if (state.view === "overview") root.innerHTML = renderOverview();
    else if (state.view === "weeks") root.innerHTML = renderWeeks();
    else if (state.view === "rhythm") root.innerHTML = renderRhythm();
    else if (state.view === "strategy") root.innerHTML = renderStrategy();
    else if (state.view === "wrong-notes") root.innerHTML = renderWrongNotes();

    var sInput = document.getElementById("weekSearch");
    if (sInput) {
      sInput.addEventListener("input", function(e){
        var pos = e.target.selectionStart;
        state.search = e.target.value;
        render();
        var next = document.getElementById("weekSearch");
        if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch(err){} }
      });
    }
    var wqForm = document.getElementById("wqForm");
    if (wqForm) {
      wqForm.addEventListener("submit", function(e){
        e.preventDefault();
        var sub = document.getElementById("wqSub").value;
        var title = document.getElementById("wqTitle").value.trim();
        var note = document.getElementById("wqNote").value.trim();
        if (!title) return;
        var t = todayISO();
        state.wrong.unshift({
          id: "wq-" + Date.now() + "-" + Math.random().toString(36).slice(2,6),
          subject: sub, title: title, note: note,
          createdISO: t, nextReviewISO: addDays(t, 3),
          reviewCount: 0, mastered: false
        });
        saveWrong();
        render();
      });
    }
  }

  function closeMobile(){
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("drawerBackdrop").classList.remove("open");
  }

  document.addEventListener("click", function(e){
    var el = e.target.closest("button, [data-nav]");
    if (!el) return;
    if (el.dataset.nav) {
      state.view = el.dataset.nav;
      if (el.dataset.week) state.weekId = el.dataset.week;
      state.confirmReset = false;
      closeMobile();
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (el.dataset.selectWeek) {
      state.weekId = el.dataset.selectWeek;
      state.confirmReset = false;
      render();
    } else if (el.dataset.subFilter) {
      state.subjectFilter = el.dataset.subFilter;
      render();
    } else if (el.dataset.resetAsk) {
      state.confirmReset = true;
      render();
    } else if (el.dataset.resetCancel) {
      state.confirmReset = false;
      render();
    } else if (el.dataset.resetConfirm) {
      var w = DATA.weeks.find(function(x){ return x.id === state.weekId; });
      if (w) w.days.forEach(function(d){ d.tasks.forEach(function(tk){ delete state.checks[tk.id]; }); });
      saveChecks();
      state.confirmReset = false;
      render();
    } else if (el.dataset.preset) {
      selectPreset(el.dataset.preset, false);
    } else if (el.dataset.timerToggle) {
      if (state.timer.running) pauseTimer();
      else if (state.timer.finished) { state.timer.remaining = state.timer.total; startTimerLoop(); }
      else startTimerLoop();
    } else if (el.dataset.timerReset) {
      pauseTimer();
      state.timer.remaining = state.timer.total;
      state.timer.finished = false;
      updateTimerUI();
    } else if (el.dataset.soundToggle) {
      state.timer.sound = !state.timer.sound;
      updateTimerUI();
    } else if (el.dataset.startMins) {
      startMinutes(Number(el.dataset.startMins));
    } else if (el.dataset.wqMode) {
      state.wqFilterMode = el.dataset.wqMode;
      render();
    } else if (el.dataset.wqSub) {
      state.wqFilterSubject = el.dataset.wqSub;
      render();
    } else if (el.dataset.wqRev) {
      var t = todayISO();
      state.wrong = state.wrong.map(function(i){
        if (i.id !== el.dataset.wqRev) return i;
        var nc = i.reviewCount + 1;
        return Object.assign({}, i, { reviewCount: nc, nextReviewISO: addDays(t, nc === 1 ? 3 : 7) });
      });
      saveWrong(); render();
    } else if (el.dataset.wqMast) {
      state.wrong = state.wrong.map(function(i){
        return i.id === el.dataset.wqMast ? Object.assign({}, i, { mastered: !i.mastered }) : i;
      });
      saveWrong(); render();
    } else if (el.dataset.wqDel) {
      state.wrong = state.wrong.filter(function(i){ return i.id !== el.dataset.wqDel; });
      saveWrong(); render();
    }
  });

  document.addEventListener("change", function(e){
    if (e.target && e.target.dataset && e.target.dataset.task) {
      var id = e.target.dataset.task;
      state.checks[id] = !!e.target.checked;
      saveChecks();
      render();
    }
  });

  document.getElementById("themeBtn").addEventListener("click", function(){
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme();
    updateTimerUI();
  });
  document.getElementById("printBtn").addEventListener("click", function(){ window.print(); });
  document.getElementById("saveCopyBtn").addEventListener("click", function(){
    var clone = document.documentElement.cloneNode(true);
    var dataNode = clone.querySelector("#plan-data");
    if (dataNode) {
      var nextData = Object.assign({}, DATA, { initialChecks: state.checks, initialWrong: state.wrong, initialTheme: state.theme });
      dataNode.textContent = JSON.stringify(nextData).replace(/</g,"\\\\u003c").replace(/>/g,"\\\\u003e");
    }
    var blob = new Blob(["<!doctype html>\\n" + clone.outerHTML], { type: "text/html;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url; a.download = "ke-hoach-on-thi-thang-1-2027.html";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function(){ URL.revokeObjectURL(url); }, 1000);
  });
  document.getElementById("openSidebar").addEventListener("click", function(){
    document.getElementById("sidebar").classList.add("open");
    document.getElementById("drawerBackdrop").classList.add("open");
  });
  document.getElementById("closeSidebar").addEventListener("click", closeMobile);
  document.getElementById("drawerBackdrop").addEventListener("click", closeMobile);
  document.getElementById("openTimerBtn").addEventListener("click", function(){
    document.getElementById("timerModal").classList.add("open");
    document.getElementById("timerModalHost").innerHTML = timerMarkup();
  });
  function closeTimer(){ document.getElementById("timerModal").classList.remove("open"); }
  document.getElementById("closeTimerBtn").addEventListener("click", closeTimer);
  document.getElementById("timerModalBg").addEventListener("click", closeTimer);

  render();
})();
</script>
</body>
</html>`;
}

export function downloadStandaloneHtml(options: {
  checks: TaskChecks;
  wrongQuestions: WrongQuestion[];
  theme: ThemeMode;
}): void {
  const html = buildStandaloneHtml(options);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ke-hoach-on-thi-thang-1-2027.html';
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
