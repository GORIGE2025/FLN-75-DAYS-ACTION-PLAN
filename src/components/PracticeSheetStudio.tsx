import React, { useState, useEffect } from 'react';
import {
  Printer,
  Sparkles,
  Sliders,
  CheckSquare,
  BookOpen,
  Calculator,
  Languages,
  FileText,
  RefreshCw,
  Plus,
  Trash2,
  Globe,
  ExternalLink,
  GraduationCap,
} from 'lucide-react';
import { BranchId, CustomWorksheetResponse, DayPlan, LearningLevel } from '../types/fln';
import { BRANCH_METADATA } from '../data/flnData';

interface PracticeSheetStudioProps {
  branch: BranchId;
  dayPlan: DayPlan;
  onSelectDay: (day: number) => void;
}

type TemplateStyle = 'four_rule_tracing' | 'tarl_matrix' | 'compact_homework';

const AP_DISTRICTS = [
  'Visakhapatnam',
  'NTR Vijayawada',
  'Guntur',
  'Tirupati',
  'Kurnool',
  'Anantapuramu',
  'Kakinada',
  'East Godavari',
  'West Godavari',
  'Eluru',
  'Krishna',
  'Prakasam',
  'SPSR Nellore',
  'Chittoor',
  'YSR Kadapa',
  'Nandyal',
  'Sri Sathya Sai',
  'Annamayya',
  'Srikakulam',
  'Vizianagaram',
  'Parvathipuram Manyam',
  'Alluri Sitharama Raju',
  'Anakapalli',
  'Dr. B.R. Ambedkar Konaseema',
  'Bapatla',
  'Palnadu',
];

export const PracticeSheetStudio: React.FC<PracticeSheetStudioProps> = ({
  branch,
  dayPlan,
  onSelectDay,
}) => {
  const meta = BRANCH_METADATA[branch];

  // Customizer controls
  const [schoolName, setSchoolName] = useState('MPPS Model Primary School');
  const [district, setDistrict] = useState('NTR Vijayawada');
  const [teacherName, setTeacherName] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<'ALL' | LearningLevel>('ALL');
  const [templateStyle, setTemplateStyle] = useState<TemplateStyle>('four_rule_tracing');
  const [includeTeacherNotes, setIncludeTeacherNotes] = useState(true);
  const [includeTracingLines, setIncludeTracingLines] = useState(true);
  const [useLatestNews, setUseLatestNews] = useState(true);
  const [customPrompt, setCustomPrompt] = useState('');

  // Editable worksheet content initialized from official day plan
  const [worksheetTitle, setWorksheetTitle] = useState('');
  const [newsConnectionBanner, setNewsConnectionBanner] = useState('');
  const [newsSources, setNewsSources] = useState<Array<{ title: string; uri: string }>>([]);
  const [enItems, setEnItems] = useState<{ stream: string[]; mountain: string[]; sky: string[] }>({
    stream: [],
    mountain: [],
    sky: [],
  });
  const [mathItems, setMathItems] = useState<{ stream: string[]; mountain: string[]; sky: string[] }>({
    stream: [],
    mountain: [],
    sky: [],
  });
  const [teItems, setTeItems] = useState<{ stream: string[]; mountain: string[]; sky: string[] }>({
    stream: [],
    mountain: [],
    sky: [],
  });
  const [teacherNoteState, setTeacherNoteState] = useState({
    pedagogicalObjective: '',
    classroomHook: '',
    remediationTip: '',
    tlmChecklist: [] as string[],
    parentHomeTask: '',
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);
  const [newItemText, setNewItemText] = useState('');
  const [newItemSubject, setNewItemSubject] = useState<'english' | 'math' | 'telugu'>('english');
  const [newItemLevel, setNewItemLevel] = useState<'stream' | 'mountain' | 'sky'>('mountain');

  // Reset worksheet state whenever branch or dayPlan changes
  useEffect(() => {
    setWorksheetTitle(
      `G-FLN 2.0 Day-${dayPlan.day} Practice Sheet (${meta.classesLabel}) — ${dayPlan.date}`
    );
    setNewsConnectionBanner(dayPlan.teacherNotes.latestContextExample);
    setNewsSources([]);
    setEnItems({
      stream: [...dayPlan.english.practiceItems.stream],
      mountain: [...dayPlan.english.practiceItems.mountain],
      sky: [...dayPlan.english.practiceItems.sky],
    });
    setMathItems({
      stream: [...dayPlan.math.practiceItems.stream],
      mountain: [...dayPlan.math.practiceItems.mountain],
      sky: [...dayPlan.math.practiceItems.sky],
    });
    setTeItems({
      stream: [...dayPlan.telugu.practiceItems.stream],
      mountain: [...dayPlan.telugu.practiceItems.mountain],
      sky: [...dayPlan.telugu.practiceItems.sky],
    });
    setTeacherNoteState({
      pedagogicalObjective: dayPlan.teacherNotes.pedagogicalObjective,
      classroomHook: dayPlan.teacherNotes.classroomHook,
      remediationTip: dayPlan.teacherNotes.remediationTip,
      tlmChecklist: [...dayPlan.teacherNotes.tlmChecklist],
      parentHomeTask: dayPlan.teacherNotes.parentHomeTask,
    });
    setGenError(null);
  }, [branch, dayPlan, meta.classesLabel]);

  const handleGenerateWithAI = async () => {
    setIsGenerating(true);
    setGenError(null);
    try {
      const response = await fetch('/api/customize-practice-sheet', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          branch,
          dayNumber: dayPlan.day,
          date: dayPlan.date,
          englishTopic: dayPlan.english.topic,
          mathTopic: dayPlan.math.topic,
          teluguTopic: dayPlan.telugu.topic,
          targetLevel: selectedLevel === 'ALL' ? 'Stream, Mountain, and Sky' : selectedLevel,
          localContextPrompt: customPrompt
            ? `${customPrompt} (District: ${district}, School: ${schoolName})`
            : `District: ${district}, Andhra Pradesh primary school context`,
          useLatestNews,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Failed to customize practice sheet');
      }

      const customData = data as CustomWorksheetResponse;
      if (customData.worksheetTitle) {
        setWorksheetTitle(customData.worksheetTitle);
      }
      if (customData.newsConnectionBanner) {
        setNewsConnectionBanner(customData.newsConnectionBanner);
      }
      if (customData.newsSources) {
        setNewsSources(customData.newsSources);
      }

      const mapLevelExercises = (
        arr: Array<{ level: string; instruction: string; items: string[] }>,
        fallback: { stream: string[]; mountain: string[]; sky: string[] }
      ) => {
        const next = {
          stream: [...fallback.stream],
          mountain: [...fallback.mountain],
          sky: [...fallback.sky],
        };
        arr?.forEach((group) => {
          const lvl = group.level.toLowerCase();
          const formatted = group.items.map((it) =>
            group.instruction ? `${it}` : it
          );
          if (lvl.includes('stream') || lvl.includes('1')) {
            next.stream = formatted.length ? formatted : next.stream;
          } else if (lvl.includes('mountain') || lvl.includes('2')) {
            next.mountain = formatted.length ? formatted : next.mountain;
          } else if (lvl.includes('sky') || lvl.includes('3')) {
            next.sky = formatted.length ? formatted : next.sky;
          }
        });
        return next;
      };

      if (customData.englishExercises?.length) {
        setEnItems((prev) => mapLevelExercises(customData.englishExercises, prev));
      }
      if (customData.mathExercises?.length) {
        setMathItems((prev) => mapLevelExercises(customData.mathExercises, prev));
      }
      if (customData.teluguExercises?.length) {
        setTeItems((prev) => mapLevelExercises(customData.teluguExercises, prev));
      }
      if (customData.teacherNotes) {
        setTeacherNoteState({
          pedagogicalObjective:
            customData.teacherNotes.pedagogicalObjective || teacherNoteState.pedagogicalObjective,
          classroomHook:
            customData.teacherNotes.classroomHook || teacherNoteState.classroomHook,
          remediationTip:
            customData.teacherNotes.remediationTip || teacherNoteState.remediationTip,
          tlmChecklist:
            customData.teacherNotes.tlmChecklist?.length
              ? customData.teacherNotes.tlmChecklist
              : teacherNoteState.tlmChecklist,
          parentHomeTask:
            customData.teacherNotes.parentHomeTask || teacherNoteState.parentHomeTask,
        });
      }
    } catch (err: unknown) {
      setGenError(err instanceof Error ? err.message : 'Unable to reach AI Customizer');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAddCustomItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemText.trim()) return;
    if (newItemSubject === 'english') {
      setEnItems((prev) => ({
        ...prev,
        [newItemLevel]: [...prev[newItemLevel], newItemText.trim()],
      }));
    } else if (newItemSubject === 'math') {
      setMathItems((prev) => ({
        ...prev,
        [newItemLevel]: [...prev[newItemLevel], newItemText.trim()],
      }));
    } else {
      setTeItems((prev) => ({
        ...prev,
        [newItemLevel]: [...prev[newItemLevel], newItemText.trim()],
      }));
    }
    setNewItemText('');
  };

  const handleRemoveItem = (
    subject: 'english' | 'math' | 'telugu',
    level: 'stream' | 'mountain' | 'sky',
    idx: number
  ) => {
    const updater = (prev: { stream: string[]; mountain: string[]; sky: string[] }) => ({
      ...prev,
      [level]: prev[level].filter((_, i) => i !== idx),
    });
    if (subject === 'english') setEnItems(updater);
    else if (subject === 'math') setMathItems(updater);
    else setTeItems(updater);
  };

  const visibleLevels: Array<{ key: 'stream' | 'mountain' | 'sky'; label: string; teLabel: string; code: string }> = (
    [
      { key: 'stream', label: 'Stream (Group 1)', teLabel: 'ప్రవాహం', code: 'FOUNDATIONAL' },
      { key: 'mountain', label: 'Mountain (Group 2)', teLabel: 'పర్వతం', code: 'GUIDED GRADE' },
      { key: 'sky', label: 'Sky (Group 3)', teLabel: 'ఆకాశం', code: 'INDEPENDENT' },
    ] as const
  ).filter((lvl) => selectedLevel === 'ALL' || selectedLevel.toLowerCase() === lvl.key);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* LEFT CONTROL PANEL: Customizer & Latest News Enricher (Hidden on Print) */}
      <div className="lg:col-span-4 space-y-5 no-print">
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#0284C7]">
                Workspace Customizer
              </span>
              <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                Day-Wise Practice Sheet Studio
              </h2>
            </div>
            <Sliders className="w-5 h-5 text-slate-400" />
          </div>

          {/* Day Selector Quick Jump */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Select Instructional Day (1 to 75)
            </label>
            <select
              value={dayPlan.day}
              onChange={(e) => onSelectDay(Number(e.target.value))}
              className="w-full h-11 px-3 rounded-xl border border-slate-200 bg-slate-50 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
            >
              {Array.from({ length: 75 }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>
                  Day {d} — {d === dayPlan.day ? `${dayPlan.date} (${dayPlan.english.topic.slice(0, 28)}...)` : `Jump to Day ${d}`}
                </option>
              ))}
            </select>
          </div>

          {/* School & District Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                School Name (పాఠశాల పేరు)
              </label>
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
                placeholder="e.g., MPPS Gandhinagar"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                AP District (జిల్లా)
              </label>
              <select
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="w-full h-10 px-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 bg-white focus:outline-none focus:border-[#0284C7]"
              >
                {AP_DISTRICTS.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Teacher Name & Designation (ఉపాధ్యాయుని పేరు)
            </label>
            <input
              type="text"
              value={teacherName}
              onChange={(e) => setTeacherName(e.target.value)}
              className="w-full h-10 px-3 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              placeholder="e.g., SGT / FLN Nodal Teacher"
            />
          </div>

          {/* Target Learning Level Filter */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Target Student Group (TaRL Level)
            </label>
            <div className="grid grid-cols-2 gap-2">
              {(['ALL', 'Stream', 'Mountain', 'Sky'] as const).map((lvl) => (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setSelectedLevel(lvl)}
                  className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border text-left transition-colors ${
                    selectedLevel === lvl
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {lvl === 'ALL' && 'All 3 Levels (Combined)'}
                  {lvl === 'Stream' && 'Stream · ప్రవాహం (Grp 1)'}
                  {lvl === 'Mountain' && 'Mountain · పర్వతం (Grp 2)'}
                  {lvl === 'Sky' && 'Sky · ఆకాశం (Grp 3)'}
                </button>
              ))}
            </div>
          </div>

          {/* Layout Template Style */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Practice Sheet Workspace Template
            </label>
            <div className="space-y-2">
              {[
                {
                  id: 'four_rule_tracing' as const,
                  title: '4-Rule & Grid Writing Studio',
                  desc: 'Includes four-rule English lines, math grid boxes & Telugu writing lines',
                },
                {
                  id: 'tarl_matrix' as const,
                  title: '3-Column Differentiated TaRL Matrix',
                  desc: 'Side-by-side Stream, Mountain & Sky practice columns for multi-grade classrooms',
                },
                {
                  id: 'compact_homework' as const,
                  title: 'Compact Daily Homework & Parent Slip',
                  desc: 'Streamlined checklist with parent signature & oral reading tracker',
                },
              ].map((tpl) => (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => setTemplateStyle(tpl.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all ${
                    templateStyle === tpl.id
                      ? 'border-[#0284C7] bg-[#0284C7]/5'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{tpl.title}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{tpl.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Toggles */}
          <div className="pt-1 space-y-2.5 border-t border-slate-100">
            <label className="flex items-center justify-between cursor-pointer min-h-[38px]">
              <span className="text-xs font-medium text-slate-700">
                Include Teacher&apos;s Notes & TLM Guide on Sheet
              </span>
              <input
                type="checkbox"
                checked={includeTeacherNotes}
                onChange={(e) => setIncludeTeacherNotes(e.target.checked)}
                className="w-4 h-4 accent-[#0284C7] rounded"
              />
            </label>
            <label className="flex items-center justify-between cursor-pointer min-h-[38px]">
              <span className="text-xs font-medium text-slate-700">
                Show Student Handwriting / Tracing Lines
              </span>
              <input
                type="checkbox"
                checked={includeTracingLines}
                onChange={(e) => setIncludeTracingLines(e.target.checked)}
                className="w-4 h-4 accent-[#0284C7] rounded"
              />
            </label>
          </div>
        </div>

        {/* AI + Latest News Practice Sheet Enricher */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3.5">
          <div className="flex items-center justify-between">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                Live Contextualizer
              </span>
              <h3 className="text-sm font-bold text-slate-900 mt-0.5">
                Latest News & Custom Examples
              </h3>
            </div>
            <Globe className="w-4 h-4 text-emerald-600" />
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            Generate fresh practice items and teacher notes strictly aligned to Day {dayPlan.day}&apos;s official syllabus, enriched with latest child-friendly Andhra Pradesh news or custom classroom themes.
          </p>

          <label className="flex items-center gap-2.5 cursor-pointer bg-slate-50 p-2.5 rounded-xl border border-slate-200/80">
            <input
              type="checkbox"
              checked={useLatestNews}
              onChange={(e) => setUseLatestNews(e.target.checked)}
              className="w-4 h-4 accent-emerald-600 rounded"
            />
            <span className="text-xs font-medium text-slate-800">
              Weave in Latest Child-Friendly News via Google Search
            </span>
          </label>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Optional Custom Classroom Focus / Local Theme
            </label>
            <textarea
              rows={2}
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              placeholder="e.g., Include mango harvest word problems, local festival vocabulary, or extra Telugu Guninthalu dictation..."
              className="w-full p-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          {genError && (
            <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
              {genError}
            </div>
          )}

          <button
            type="button"
            onClick={handleGenerateWithAI}
            disabled={isGenerating}
            className="w-full min-h-[46px] px-4 py-2.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Customizing Day {dayPlan.day} Practice Sheet...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate Custom Sheet & Teacher Notes</span>
              </>
            )}
          </button>
        </div>

        {/* Manual Quick-Add Practice Item */}
        <form
          onSubmit={handleAddCustomItem}
          className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-3"
        >
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
            Add Custom Question to Sheet
          </h3>
          <div className="grid grid-cols-2 gap-2">
            <select
              value={newItemSubject}
              onChange={(e) => setNewItemSubject(e.target.value as 'english' | 'math' | 'telugu')}
              className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-medium bg-slate-50"
            >
              <option value="english">English</option>
              <option value="math">Mathematics</option>
              <option value="telugu">Telugu (తెలుగు)</option>
            </select>
            <select
              value={newItemLevel}
              onChange={(e) => setNewItemLevel(e.target.value as 'stream' | 'mountain' | 'sky')}
              className="h-9 px-2.5 rounded-lg border border-slate-200 text-xs font-medium bg-slate-50"
            >
              <option value="stream">Stream (ప్రవాహం)</option>
              <option value="mountain">Mountain (పర్వతం)</option>
              <option value="sky">Sky (ఆకాశం)</option>
            </select>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newItemText}
              onChange={(e) => setNewItemText(e.target.value)}
              placeholder="Type custom practice item or word..."
              className="flex-1 h-10 px-3 rounded-xl border border-slate-200 text-xs"
            />
            <button
              type="submit"
              className="h-10 px-3.5 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center gap-1 hover:bg-slate-800 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </form>
      </div>

      {/* RIGHT WORKSPACE PREVIEW: Printable A4 Practice Sheet + Teacher's Notes */}
      <div className="lg:col-span-8 space-y-4">
        {/* Action Toolbar above sheet */}
        <div className="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-wrap items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-2.5">
            <FileText className="w-5 h-5 text-[#0284C7]" />
            <div>
              <div className="text-xs font-bold text-slate-900">
                Live A4 Printable Worksheet & Teacher Notes Preview
              </div>
              <div className="text-[11px] text-slate-500">
                Day {dayPlan.day} ({dayPlan.date}) · {meta.classesLabel} · {selectedLevel === 'ALL' ? 'All 3 TaRL Levels' : `${selectedLevel} Level`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save A4 PDF</span>
            </button>
          </div>
        </div>

        {/* THE PRINTABLE A4 WORKSPACE SHEET */}
        <div className="print-sheet bg-white rounded-2xl border border-slate-200/90 shadow-xs p-6 sm:p-8 space-y-6">
          {/* Official Header Banner */}
          <div className="border-b-2 border-slate-900 pb-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#0284C7]">
                  Government of Andhra Pradesh · School Education Department (LEAP & SCERT-AP)
                </div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight mt-0.5">
                  {worksheetTitle}
                </h1>
                <p className="text-xs font-medium text-slate-600 font-telugu mt-0.5">
                  గ్యారంటీడ్ ఫౌండేషనల్ లిటరసీ & న్యూమరసీ (G-FLN 2.0) — దినసరి అభ్యాస పత్రం & ఉపాధ్యాయ సూచిక
                </p>
              </div>
              <div className="text-left sm:text-right font-mono-tabular text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <div className="font-bold text-slate-900">DAY {dayPlan.day} OF 75</div>
                <div className="text-slate-600">{dayPlan.date} ({dayPlan.weekday})</div>
                <div className="text-[11px] text-[#0284C7] font-semibold mt-0.5">
                  {dayPlan.badgeLabel}
                </div>
              </div>
            </div>

            {/* Student & School Identification Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 pt-3 border-t border-slate-200 text-xs">
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700">School:</span>
                <span className="border-b border-dotted border-slate-400 flex-1 pb-0.5 font-medium text-slate-900">
                  {schoolName} ({district})
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700">Student Name:</span>
                <span className="border-b border-dotted border-slate-400 flex-1 pb-0.5 text-slate-400">
                  _______________________
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="font-semibold text-slate-700">APAAR ID / Roll:</span>
                <span className="border-b border-dotted border-slate-400 flex-1 pb-0.5 font-mono-tabular text-slate-400">
                  ________________
                </span>
              </div>
            </div>
          </div>

          {/* Real-World / Latest News Context Hook Banner */}
          {newsConnectionBanner && (
            <div className="bg-amber-50/70 border border-amber-200/90 rounded-xl p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-amber-900">
                  Real-World Classroom & News Context Hook (వార్తలు & పరిసరాల అనుసంధానం)
                </span>
                <span className="text-[11px] font-mono-tabular text-amber-800">
                  5-Min Warm-Up
                </span>
              </div>
              <p className="text-xs text-slate-800 mt-1 leading-relaxed font-telugu">
                {newsConnectionBanner}
              </p>
              {newsSources.length > 0 && (
                <div className="mt-2 pt-2 border-t border-amber-200/60 flex flex-wrap items-center gap-3 text-[11px] no-print">
                  <span className="font-semibold text-amber-900">Grounding Sources:</span>
                  {newsSources.map((src, i) => (
                    <a
                      key={i}
                      href={src.uri}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#0284C7] hover:underline font-medium"
                    >
                      <span>{src.title}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* SECTION 1: ENGLISH PRACTICE BLOCK */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[#0284C7]" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  1. English Literacy Practice — {dayPlan.english.topic}
                </h2>
              </div>
              <span className="text-xs font-mono-tabular text-slate-500">
                Slot: {dayPlan.english.timing} ({dayPlan.english.durationMins}m) · Game: {dayPlan.english.activityName}
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                templateStyle === 'tarl_matrix' && visibleLevels.length > 1
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1'
              }`}
            >
              {visibleLevels.map((lvl) => (
                <div
                  key={lvl.key}
                  className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/40 space-y-2.5"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-xs font-bold text-slate-900 font-telugu">
                      {lvl.label} · {lvl.teLabel}
                    </span>
                    <span className="text-[10px] font-mono-tabular font-semibold text-slate-500">
                      {lvl.code}
                    </span>
                  </div>
                  <ol className="list-decimal list-inside space-y-2 text-xs text-slate-800">
                    {enItems[lvl.key].map((item, idx) => (
                      <li key={idx} className="group flex items-start justify-between gap-2">
                        <span className="leading-relaxed">
                          <span className="font-semibold text-slate-500 mr-1">{idx + 1}.</span>
                          {item}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem('english', lvl.key, idx)}
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600 no-print p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ol>

                  {/* Four-Rule English Writing Lines when enabled */}
                  {includeTracingLines && templateStyle === 'four_rule_tracing' && (
                    <div className="pt-2 space-y-2">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        4-Rule Handwriting Practice Space:
                      </div>
                      <div className="h-9 rounded border border-slate-200 bg-white px-2 flex flex-col justify-between py-1">
                        <div className="border-b border-red-300/70" />
                        <div className="border-b border-dashed border-sky-400/80" />
                        <div className="border-b border-sky-400/80" />
                        <div className="border-b border-red-300/70" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 2: MATHEMATICS NUMERACY BLOCK */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <Calculator className="w-4 h-4 text-emerald-700" />
                <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                  2. Mathematics Numeracy Practice — {dayPlan.math.topic}
                </h2>
              </div>
              <span className="text-xs font-mono-tabular text-slate-500">
                Slot: {dayPlan.math.timing} ({dayPlan.math.durationMins}m) · Activity: {dayPlan.math.activityName}
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                templateStyle === 'tarl_matrix' && visibleLevels.length > 1
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1'
              }`}
            >
              {visibleLevels.map((lvl) => (
                <div
                  key={lvl.key}
                  className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/40 space-y-2.5"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-xs font-bold text-slate-900 font-telugu">
                      {lvl.label} · {lvl.teLabel}
                    </span>
                    <span className="text-[10px] font-mono-tabular font-semibold text-slate-500">
                      {lvl.code}
                    </span>
                  </div>
                  <ol className="space-y-2 text-xs text-slate-800">
                    {mathItems[lvl.key].map((item, idx) => (
                      <li key={idx} className="group flex items-start justify-between gap-2">
                        <span className="leading-relaxed">
                          <span className="font-semibold text-slate-500 mr-1">{idx + 1}.</span>
                          {item}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem('math', lvl.key, idx)}
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600 no-print p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ol>

                  {/* Math Grid Calculation Boxes when enabled */}
                  {includeTracingLines && templateStyle === 'four_rule_tracing' && (
                    <div className="pt-2">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        Number / Calculation Grid Boxes:
                      </div>
                      <div className="grid grid-cols-10 gap-1">
                        {Array.from({ length: 10 }).map((_, bIdx) => (
                          <div
                            key={bIdx}
                            className="h-8 rounded border border-slate-300 bg-white flex items-center justify-center text-[10px] font-mono-tabular text-slate-300"
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 3: TELUGU (తెలుగు) LITERACY BLOCK */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-2">
              <div className="flex items-center gap-2">
                <Languages className="w-4 h-4 text-amber-700" />
                <h2 className="text-sm font-bold text-slate-900 font-telugu">
                  3. తెలుగు భాషా సాధన (Telugu Literacy) — {dayPlan.telugu.topic}
                </h2>
              </div>
              <span className="text-xs font-mono-tabular text-slate-500 font-telugu">
                సమయం: {dayPlan.telugu.timing} ({dayPlan.telugu.durationMins}m) · కృత్యం: {dayPlan.telugu.activityName}
              </span>
            </div>

            <div
              className={`grid gap-4 ${
                templateStyle === 'tarl_matrix' && visibleLevels.length > 1
                  ? 'grid-cols-1 md:grid-cols-3'
                  : 'grid-cols-1'
              }`}
            >
              {visibleLevels.map((lvl) => (
                <div
                  key={lvl.key}
                  className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/40 space-y-2.5 font-telugu"
                >
                  <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5">
                    <span className="text-xs font-bold text-slate-900">
                      {lvl.teLabel} ({lvl.label})
                    </span>
                    <span className="text-[10px] font-mono-tabular font-semibold text-slate-500">
                      {lvl.code}
                    </span>
                  </div>
                  <ol className="space-y-2 text-xs text-slate-800">
                    {teItems[lvl.key].map((item, idx) => (
                      <li key={idx} className="group flex items-start justify-between gap-2">
                        <span className="leading-relaxed">
                          <span className="font-semibold text-slate-500 mr-1">{idx + 1}.</span>
                          {item}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem('telugu', lvl.key, idx)}
                          className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-red-600 no-print p-0.5"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ol>

                  {includeTracingLines && templateStyle === 'four_rule_tracing' && (
                    <div className="pt-2 space-y-1.5">
                      <div className="text-[10px] font-semibold text-slate-400">
                        తెలుగు అక్షర / పద లేఖన గీతలు (Writing Lines):
                      </div>
                      <div className="h-8 rounded border border-slate-200 bg-white px-2 flex flex-col justify-between py-1.5">
                        <div className="border-b border-slate-300" />
                        <div className="border-b border-slate-300" />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* SECTION 4: INTEGRATED TEACHER'S PEDAGOGICAL NOTES & TLM GUIDE */}
          {includeTeacherNotes && (
            <div className="mt-6 pt-5 border-t-2 border-dashed border-slate-300 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-slate-900" />
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
                    Teacher&apos;s Pedagogical Notes & Classroom Delivery Guide (ఉపాధ్యాయులకు సూచనలు)
                  </h3>
                </div>
                {teacherName && (
                  <span className="text-xs font-medium text-slate-600">
                    Prepared by: {teacherName}
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900">1. Daily Pedagogical Objective</div>
                  <p className="text-slate-700 leading-relaxed">
                    {teacherNoteState.pedagogicalObjective}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900">2. Classroom Warm-Up & TLM Hook</div>
                  <p className="text-slate-700 leading-relaxed">
                    {teacherNoteState.classroomHook}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900">
                    3. Stream (ప్రవాహం) Remediation Strategy
                  </div>
                  <p className="text-slate-700 leading-relaxed">
                    {teacherNoteState.remediationTip}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
                  <div className="font-bold text-slate-900">4. Required TLM & Parent Home Task</div>
                  <div className="text-slate-700">
                    <span className="font-semibold">TLM: </span>
                    {teacherNoteState.tlmChecklist.join(' · ')}
                  </div>
                  <div className="text-slate-700 mt-1">
                    <span className="font-semibold">Home Task: </span>
                    {teacherNoteState.parentHomeTask}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Footer Sign-off Bar */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-4">
              <span>Student Self-Check: [  ] Stream  [  ] Mountain  [  ] Sky</span>
            </div>
            <div className="flex items-center gap-6">
              <span>Teacher Signature: ___________________</span>
              <span>HM / Nodal Verification: ___________________</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
