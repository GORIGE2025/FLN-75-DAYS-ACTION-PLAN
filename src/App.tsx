import React, { useState, useMemo } from 'react';
import {
  Calendar,
  FileText,
  Clock,
  Award,
  Search,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Calculator,
  Languages,
  GraduationCap,
  Layers,
  CheckCircle2,
  Sparkles,
  FileDown,
  Filter,
} from 'lucide-react';
import { BranchId } from './types/fln';
import { BRANCH_METADATA, GRADE_1_2_DAYS, GRADE_3_5_DAYS } from './data/flnData';
import { PracticeSheetStudio } from './components/PracticeSheetStudio';
import { SurveyReportCard } from './components/SurveyReportCard';

type ActiveTab = 'schedule' | 'practice_studio' | 'timetable_kpis' | 'report_card';

export default function App() {
  const [branch, setBranch] = useState<BranchId>('grade1_2');
  const [activeTab, setActiveTab] = useState<ActiveTab>('schedule');
  const [selectedDayNum, setSelectedDayNum] = useState<number>(1);
  const [monthFilter, setMonthFilter] = useState<string>('ALL');
  const [dayTypeFilter, setDayTypeFilter] = useState<'ALL' | 'CORE' | 'SPECIAL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [completedDays, setCompletedDays] = useState<Record<string, boolean>>({
    'grade1_2-1': true,
    'grade3_5-1': true,
  });

  const currentDays = branch === 'grade1_2' ? GRADE_1_2_DAYS : GRADE_3_5_DAYS;
  const branchMeta = BRANCH_METADATA[branch];

  const selectedDayPlan = useMemo(
    () => currentDays.find((d) => d.day === selectedDayNum) || currentDays[0],
    [currentDays, selectedDayNum]
  );

  const filteredDays = useMemo(() => {
    return currentDays.filter((item) => {
      if (monthFilter !== 'ALL' && item.monthLabel !== monthFilter) return false;
      if (dayTypeFilter === 'CORE' && item.isGamificationOrSurveyDay) return false;
      if (dayTypeFilter === 'SPECIAL' && !item.isGamificationOrSurveyDay) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const combined = `${item.day} ${item.date} ${item.english.topic} ${item.english.activityName} ${item.math.topic} ${item.math.activityName} ${item.telugu.topic} ${item.telugu.activityName}`.toLowerCase();
        if (!combined.includes(q)) return false;
      }
      return true;
    });
  }, [currentDays, monthFilter, dayTypeFilter, searchQuery]);

  const toggleDayCompleted = (dayNum: number) => {
    const key = `${branch}-${dayNum}`;
    setCompletedDays((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCountForBranch = useMemo(() => {
    return currentDays.filter((d) => completedDays[`${branch}-${d.day}`]).length;
  }, [currentDays, completedDays, branch]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] pb-20 lg:pb-10">
      {/* 3-ZONE STICKY TOP HEADER (Compact <= 56px on Mobile to respect 15% sticky surface cap) */}
      <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-3 sm:px-6 flex items-center justify-between gap-3 no-print">
        {/* ZONE 1: Official Govt of AP Brand Identity */}
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-9 h-9 rounded-xl bg-[#0F172A] text-white flex flex-col items-center justify-center shrink-0 font-mono-tabular">
            <span className="text-[10px] font-bold leading-none text-sky-400">AP</span>
            <span className="text-xs font-extrabold leading-tight">2.0</span>
          </div>
          <div className="truncate">
            <div className="flex items-center gap-1.5">
              <span className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 truncate">
                G-FLN 2.0 Andhra Pradesh
              </span>
              <span className="hidden md:inline text-xs text-slate-400">·</span>
              <span className="hidden md:inline text-xs font-semibold text-[#0284C7]">
                Dept. of School Education (SCERT-AP & LEAP)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 truncate font-telugu">
              75-Day Guaranteed FLN Action Plan (01-12-2026 to 31-03-2027)
            </p>
          </div>
        </div>

        {/* ZONE 2: Desktop Primary Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/70">
          {[
            { id: 'schedule' as const, label: '75-Day Schedule', icon: Calendar },
            { id: 'practice_studio' as const, label: 'Practice Sheet Studio', icon: FileText },
            { id: 'timetable_kpis' as const, label: 'Timetable & KPIs', icon: Clock },
            { id: 'report_card' as const, label: 'Survey Report Card', icon: Award },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`h-9 px-3.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>

        {/* ZONE 3: Two-Branch Switcher (Grades 1–2 vs Grades 3–5) */}
        <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl border border-slate-200 shrink-0">
          <button
            type="button"
            onClick={() => setBranch('grade1_2')}
            className={`min-h-[36px] px-2.5 sm:px-3.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              branch === 'grade1_2'
                ? 'bg-[#0F172A] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Grades 1–2</span>
          </button>
          <button
            type="button"
            onClick={() => setBranch('grade3_5')}
            className={`min-h-[36px] px-2.5 sm:px-3.5 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
              branch === 'grade3_5'
                ? 'bg-[#0284C7] text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <span>Grades 3–5</span>
          </button>
        </div>
      </header>

      {/* MAIN RESPONSIVE WORKSPACE CONTAINER (max-w-7xl on Desktop, Touch-Ergonomic on Android/Mobile) */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-6">
        {/* Official Branch Status Banner (Hidden on Print) */}
        <section className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#0284C7]">
              <span>OFFICIAL AP GOVT PRIMARY SYLLABUS 2026–27</span>
              <span>·</span>
              <span className="font-mono-tabular text-slate-700">{branchMeta.classesLabel}</span>
              <span>·</span>
              <span className="font-mono-tabular text-emerald-700">
                {branchMeta.timingsSummary}
              </span>
            </div>
            <h1 className="text-lg sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {branchMeta.title} — {branchMeta.subtitle}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 font-telugu">
              {branchMeta.teluguTitle} · మూడు అభ్యసన స్థాయిలు: ప్రవాహం (Stream) / పర్వతం (Mountain) / ఆకాశం (Sky)
            </p>
          </div>

          {/* Quick Branch Actions & Progress */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-xs">
              <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                Action Plan Progress
              </div>
              <div className="font-mono-tabular font-bold text-slate-900 mt-0.5">
                {completedCountForBranch} / 75 Days Delivered
              </div>
            </div>

            <a
              href={branchMeta.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-800 flex items-center gap-2 transition-colors"
            >
              <FileDown className="w-4 h-4 text-[#0284C7]" />
              <span>Official {branchMeta.classesLabel} PDF</span>
            </a>

            <button
              type="button"
              onClick={() =>
                setActiveTab(activeTab === 'practice_studio' ? 'schedule' : 'practice_studio')
              }
              className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-semibold flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>
                {activeTab === 'practice_studio'
                  ? 'Back to 75-Day Schedule'
                  : `Customize Day ${selectedDayPlan.day} Practice Sheet`}
              </span>
            </button>
          </div>
        </section>

        {/* VIEW 1: 75-DAY SCHEDULE & DIFFERENTIATED SYLLABUS EXPLORER */}
        {activeTab === 'schedule' && (
          <div className="space-y-5">
            {/* Android-Style Horizontal Day Scroller + Filter Strip */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3.5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                {/* Search Input */}
                <div className="relative flex-1 max-w-md">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search day, date, letters, Telugu guninthalu, math topic..."
                    className="w-full h-10 pl-9 pr-3 rounded-xl border border-slate-200 bg-slate-50 text-xs font-medium text-slate-900 focus:outline-none focus:bg-white focus:border-[#0284C7]"
                  />
                </div>

                {/* Month & Day-Type Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex items-center gap-1 text-xs text-slate-500 mr-1">
                    <Filter className="w-3.5 h-3.5" />
                    <span className="font-semibold">Month:</span>
                  </div>
                  {['ALL', 'December 2026', 'January 2027', 'February 2027', 'March 2027'].map(
                    (m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setMonthFilter(m)}
                        className={`min-h-[36px] px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          monthFilter === m
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {m === 'ALL' ? 'All 75 Days' : m}
                      </button>
                    )
                  )}

                  <select
                    value={dayTypeFilter}
                    onChange={(e) => setDayTypeFilter(e.target.value as 'ALL' | 'CORE' | 'SPECIAL')}
                    className="h-9 px-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700"
                  >
                    <option value="ALL">All Session Types</option>
                    <option value="CORE">Core TLM / Story Days</option>
                    <option value="SPECIAL">
                      {branch === 'grade1_2'
                        ? 'Gamification & TaRL Deck Days'
                        : 'FLN Survey Practice Paper Days'}
                    </option>
                  </select>
                </div>
              </div>

              {/* Touch-Friendly Horizontal 75-Day Carousel */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1 scrollbar-thin">
                {filteredDays.map((item) => {
                  const isSelected = item.day === selectedDayPlan.day;
                  const isDone = completedDays[`${branch}-${item.day}`];
                  return (
                    <button
                      key={item.day}
                      type="button"
                      onClick={() => setSelectedDayNum(item.day)}
                      className={`min-w-[86px] min-h-[58px] px-3 py-2 rounded-2xl border text-left shrink-0 transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-[#0F172A] text-white border-[#0F172A] shadow-sm'
                          : item.isGamificationOrSurveyDay
                          ? 'bg-amber-50/70 text-slate-900 border-amber-200 hover:border-amber-300'
                          : 'bg-slate-50/80 text-slate-800 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold font-mono-tabular">
                          Day {item.day}
                        </span>
                        {isDone && (
                          <CheckCircle2
                            className={`w-3.5 h-3.5 ${
                              isSelected ? 'text-emerald-400' : 'text-emerald-600'
                            }`}
                          />
                        )}
                      </div>
                      <div
                        className={`text-[11px] font-mono-tabular mt-0.5 ${
                          isSelected ? 'text-slate-300' : 'text-slate-500'
                        }`}
                      >
                        {item.date.slice(0, 5)}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* SELECTED DAY MASTER WORKSPACE */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 8 Columns: Differentiated English, Math & Telugu Plans */}
              <div className="lg:col-span-8 space-y-5">
                {/* Day Header Card with Prev/Next Navigation */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular text-slate-500">
                      <span className="font-bold text-[#0284C7]">
                        DAY {selectedDayPlan.day} OF 75
                      </span>
                      <span>·</span>
                      <span className="font-semibold text-slate-800">
                        {selectedDayPlan.date} ({selectedDayPlan.weekday})
                      </span>
                      <span>·</span>
                      <span className="text-amber-700 font-semibold">
                        {selectedDayPlan.badgeLabel}
                      </span>
                    </div>
                    <h2 className="text-xl font-extrabold text-slate-900 mt-1">
                      Day {selectedDayPlan.day} Daily Schedule & Differentiated Syllabus
                    </h2>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => toggleDayCompleted(selectedDayPlan.day)}
                      className={`min-h-[42px] px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                        completedDays[`${branch}-${selectedDayPlan.day}`]
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>
                        {completedDays[`${branch}-${selectedDayPlan.day}`]
                          ? 'Completed'
                          : 'Mark Delivered'}
                      </span>
                    </button>

                    <button
                      type="button"
                      disabled={selectedDayPlan.day <= 1}
                      onClick={() => setSelectedDayNum((d) => Math.max(1, d - 1))}
                      className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center cursor-pointer"
                      title="Previous Day"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      disabled={selectedDayPlan.day >= 75}
                      onClick={() => setSelectedDayNum((d) => Math.min(75, d + 1))}
                      className="min-h-[42px] min-w-[42px] rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-40 flex items-center justify-center cursor-pointer"
                      title="Next Day"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* SUBJECT 1: ENGLISH */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-sky-50 border border-sky-200 text-[#0284C7] flex items-center justify-center">
                        <BookOpen className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                          Period 1 · English Literacy ({selectedDayPlan.english.durationMins} Mins)
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {selectedDayPlan.english.topic}
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                      {selectedDayPlan.english.timing}
                    </div>
                  </div>

                  <div className="text-xs text-slate-700 flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900">Classroom Activity / Game:</span>
                    <span className="font-semibold text-[#0284C7]">
                      {selectedDayPlan.english.activityName}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="font-bold text-slate-900">TLM:</span>
                    <span>{selectedDayPlan.english.tlm.join(' · ')}</span>
                  </div>

                  {/* 3-Column Differentiated Stream / Mountain / Sky Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Stream · ప్రవాహం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-slate-500">
                          GROUP 1
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.english.stream}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Mountain · పర్వతం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-[#0284C7]">
                          GROUP 2
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.english.mountain}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Sky · ఆకాశం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-emerald-700">
                          GROUP 3
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.english.sky}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SUBJECT 2: MATHEMATICS */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center">
                        <Calculator className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                          Period 2 · Mathematics Numeracy ({selectedDayPlan.math.durationMins} Mins)
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900">
                          {selectedDayPlan.math.topic}
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                      {selectedDayPlan.math.timing}
                    </div>
                  </div>

                  <div className="text-xs text-slate-700 flex flex-wrap items-center gap-2">
                    <span className="font-bold text-slate-900">Core TaRL / Deck Activity:</span>
                    <span className="font-semibold text-emerald-700">
                      {selectedDayPlan.math.activityName}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="font-bold text-slate-900">TLM:</span>
                    <span>{selectedDayPlan.math.tlm.join(' · ')}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Stream · ప్రవాహం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-slate-500">
                          GROUP 1
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.math.stream}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Mountain · పర్వతం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-[#0284C7]">
                          GROUP 2
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.math.mountain}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900 font-telugu">
                          Sky · ఆకాశం
                        </span>
                        <span className="text-[10px] font-mono-tabular text-emerald-700">
                          GROUP 3
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.math.sky}
                      </p>
                    </div>
                  </div>
                </div>

                {/* SUBJECT 3: TELUGU (తెలుగు) */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 flex items-center justify-center">
                        <Languages className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wider text-amber-800">
                          Period 3 · Telugu Literacy · తెలుగు ({selectedDayPlan.telugu.durationMins} Mins)
                        </div>
                        <h3 className="text-base font-extrabold text-slate-900 font-telugu">
                          {selectedDayPlan.telugu.topic}
                        </h3>
                      </div>
                    </div>
                    <div className="text-xs font-mono-tabular text-slate-600 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200">
                      {selectedDayPlan.telugu.timing}
                    </div>
                  </div>

                  <div className="text-xs text-slate-700 flex flex-wrap items-center gap-2 font-telugu">
                    <span className="font-bold text-slate-900">తరగతి గది కృత్యం / ఆట:</span>
                    <span className="font-semibold text-amber-800">
                      {selectedDayPlan.telugu.activityName}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span className="font-bold text-slate-900">బోధనోపకరణాలు (TLM):</span>
                    <span>{selectedDayPlan.telugu.tlm.join(' · ')}</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-telugu">
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          ప్రవాహం (Stream)
                        </span>
                        <span className="text-[10px] font-mono-tabular text-slate-500">
                          GROUP 1
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.telugu.stream}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-sky-50/50 border border-sky-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          పర్వతం (Mountain)
                        </span>
                        <span className="text-[10px] font-mono-tabular text-[#0284C7]">
                          GROUP 2
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.telugu.mountain}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-emerald-50/40 border border-emerald-200/80 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-extrabold text-slate-900">
                          ఆకాశం (Sky)
                        </span>
                        <span className="text-[10px] font-mono-tabular text-emerald-700">
                          GROUP 3
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {selectedDayPlan.telugu.sky}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 4 Columns: Daily Timetable Bell Schedule, Teacher's Notes & Practice Sheet Trigger */}
              <div className="lg:col-span-4 space-y-5">
                {/* Launch Practice Sheet Studio CTA Card */}
                <div className="bg-[#0F172A] text-white rounded-2xl p-5 shadow-xs space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-sky-400">
                      Day {selectedDayPlan.day} Workspace Template
                    </span>
                    <FileText className="w-4 h-4 text-sky-400" />
                  </div>
                  <h3 className="text-base font-extrabold">
                    Day-{selectedDayPlan.day} Practice Sheet & Teacher Notes
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Open the customizable A4 practice sheet for Day {selectedDayPlan.day} ({selectedDayPlan.date}) with four-rule tracing lines, TaRL columns, and latest news examples.
                  </p>
                  <button
                    type="button"
                    onClick={() => setActiveTab('practice_studio')}
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Open Day {selectedDayPlan.day} Practice Sheet Studio</span>
                  </button>
                </div>

                {/* Official Daily Bell Timetable Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
                        Official Afternoon Bell Schedule
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">
                        {branchMeta.classesLabel} Daily Timetable
                      </h3>
                    </div>
                    <Clock className="w-4 h-4 text-slate-400" />
                  </div>

                  <div className="divide-y divide-slate-100">
                    {branchMeta.timetableSlots.map((slot, idx) => (
                      <div
                        key={idx}
                        className={`py-2.5 flex items-center justify-between gap-2 text-xs ${
                          slot.isBreak ? 'text-amber-800 bg-amber-50/50 px-2 rounded-lg my-0.5' : ''
                        }`}
                      >
                        <div>
                          <div className="font-mono-tabular font-bold text-slate-900">
                            {slot.slot}
                          </div>
                          <div className="text-slate-600 font-telugu mt-0.5">{slot.subject}</div>
                        </div>
                        <span className="font-mono-tabular text-[11px] font-semibold text-slate-500 shrink-0">
                          {slot.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Day-Wise Teacher's Pedagogical Notes Card */}
                <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3.5">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700">
                        SCERT-AP Teacher Handbook Guide
                      </span>
                      <h3 className="text-sm font-extrabold text-slate-900 mt-0.5">
                        Day {selectedDayPlan.day} Teacher&apos;s Notes
                      </h3>
                    </div>
                    <GraduationCap className="w-4 h-4 text-emerald-700" />
                  </div>

                  <div className="space-y-3 text-xs">
                    <div>
                      <div className="font-bold text-slate-900">Pedagogical Objective</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {selectedDayPlan.teacherNotes.pedagogicalObjective}
                      </p>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">5-Minute Classroom Hook</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {selectedDayPlan.teacherNotes.classroomHook}
                      </p>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">
                        Stream (ప్రవాహం) Remediation Tip
                      </div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {selectedDayPlan.teacherNotes.remediationTip}
                      </p>
                    </div>
                    <div>
                      <div className="font-bold text-slate-900">Real-World AP Context</div>
                      <p className="text-slate-600 mt-0.5 leading-relaxed">
                        {selectedDayPlan.teacherNotes.latestContextExample}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 2: CUSTOMIZABLE PRACTICE SHEET & TEACHER NOTES STUDIO */}
        {activeTab === 'practice_studio' && (
          <PracticeSheetStudio
            branch={branch}
            dayPlan={selectedDayPlan}
            onSelectDay={(dayNum) => setSelectedDayNum(dayNum)}
          />
        )}

        {/* VIEW 3: OFFICIAL TIMETABLE, KPIs & 75-DAY MASTER LEDGER */}
        {activeTab === 'timetable_kpis' && (
          <div className="space-y-6">
            {/* Side-by-Side Comparison of Both Branches (Grades 1–2 vs Grades 3–5) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {(['grade1_2', 'grade3_5'] as const).map((bKey) => {
                const bMeta = BRANCH_METADATA[bKey];
                const isCurrent = branch === bKey;
                return (
                  <div
                    key={bKey}
                    className={`bg-white rounded-2xl border p-6 shadow-xs space-y-4 ${
                      isCurrent ? 'border-[#0284C7]' : 'border-slate-200'
                    }`}
                  >
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                          {bMeta.classesLabel} · Official Branch
                        </span>
                        <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
                          {bMeta.title}
                        </h2>
                        <p className="text-xs text-slate-600 font-telugu">{bMeta.teluguTitle}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setBranch(bKey)}
                        className={`min-h-[38px] px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                          isCurrent
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {isCurrent ? 'Active Branch' : 'Switch to Branch'}
                      </button>
                    </div>

                    <div className="space-y-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Daily Timetable ({bMeta.timingsSummary})
                      </div>
                      <div className="divide-y divide-slate-100 border border-slate-200 rounded-xl overflow-hidden">
                        {bMeta.timetableSlots.map((slot, i) => (
                          <div
                            key={i}
                            className={`p-2.5 flex items-center justify-between text-xs ${
                              slot.isBreak ? 'bg-amber-50/70 text-amber-900 font-semibold' : 'bg-white'
                            }`}
                          >
                            <span className="font-mono-tabular font-bold">{slot.slot}</span>
                            <span className="font-telugu text-center px-2">{slot.subject}</span>
                            <span className="font-mono-tabular text-slate-500">{slot.duration}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-700">
                        Grade-Wise Key Performance Indicators (KPIs 2026–27)
                      </div>
                      <div className="space-y-2.5">
                        {bMeta.kpis.map((kpi) => (
                          <div
                            key={kpi.grade}
                            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5"
                          >
                            <div className="font-extrabold text-slate-900 font-telugu">
                              {kpi.grade}
                            </div>
                            <div>
                              <span className="font-bold text-amber-800">Telugu: </span>
                              <span className="text-slate-700">{kpi.telugu}</span>
                            </div>
                            <div>
                              <span className="font-bold text-[#0284C7]">English: </span>
                              <span className="text-slate-700">{kpi.english}</span>
                            </div>
                            <div>
                              <span className="font-bold text-emerald-800">Mathematics: </span>
                              <span className="text-slate-700">{kpi.math}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full 75-Day Master Syllabus Ledger Table */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                    Complete 75-Day Master Index ({branchMeta.classesLabel})
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">
                    All 75 Days Syllabus & Practice Sheet Quick-Launcher
                  </h3>
                </div>
                <span className="text-xs font-mono-tabular text-slate-500">
                  01-12-2026 to 31-03-2027
                </span>
              </div>

              <div className="overflow-x-auto border border-slate-200 rounded-xl">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900 text-white font-semibold">
                      <th className="p-3 font-mono-tabular">Day / Date</th>
                      <th className="p-3">English Focus</th>
                      <th className="p-3">Mathematics Focus</th>
                      <th className="p-3 font-telugu">Telugu (తెలుగు)</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200">
                    {currentDays.map((d) => (
                      <tr
                        key={d.day}
                        className={`hover:bg-slate-50 ${
                          d.isGamificationOrSurveyDay ? 'bg-amber-50/30' : ''
                        }`}
                      >
                        <td className="p-3 font-mono-tabular whitespace-nowrap">
                          <div className="font-bold text-slate-900">Day {d.day}</div>
                          <div className="text-slate-500">{d.date}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-900">{d.english.topic}</div>
                          <div className="text-[11px] text-slate-500">{d.english.activityName}</div>
                        </td>
                        <td className="p-3">
                          <div className="font-semibold text-slate-900">{d.math.topic}</div>
                          <div className="text-[11px] text-slate-500">{d.math.activityName}</div>
                        </td>
                        <td className="p-3 font-telugu">
                          <div className="font-semibold text-slate-900">{d.telugu.topic}</div>
                          <div className="text-[11px] text-slate-500">{d.telugu.activityName}</div>
                        </td>
                        <td className="p-3 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedDayNum(d.day);
                              setActiveTab('practice_studio');
                            }}
                            className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-[#0284C7] text-white text-[11px] font-semibold cursor-pointer transition-colors"
                          >
                            Practice Sheet
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* VIEW 4: FLN SURVEY REPORT CARD & OFFICIAL HANDBOOK PDFs */}
        {activeTab === 'report_card' && <SurveyReportCard branch={branch} />}
      </main>

      {/* ANDROID-INSPIRED FIXED BOTTOM TAB BAR FOR MOBILE / TABLET (<= 15% sticky height cap, 48x48px touch hitboxes) */}
      <nav
        aria-label="Mobile Primary Navigation"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-40 h-16 bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-4 items-center px-2 no-print"
      >
        {[
          { id: 'schedule' as const, label: '75-Day Plan', icon: Calendar },
          { id: 'practice_studio' as const, label: 'Practice Sheet', icon: FileText },
          { id: 'timetable_kpis' as const, label: 'Timetable', icon: Layers },
          { id: 'report_card' as const, label: 'Report Card', icon: Award },
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`min-h-[48px] min-w-[48px] flex flex-col items-center justify-center rounded-xl transition-colors cursor-pointer ${
                isActive ? 'text-[#0284C7] font-bold' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
              <span className="text-[10px] tracking-tight mt-1">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
