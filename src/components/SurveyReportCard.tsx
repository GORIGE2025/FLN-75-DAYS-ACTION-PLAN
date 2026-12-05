import React, { useState } from 'react';
import { Printer, Award, FileDown, CheckCircle2, RotateCcw, BookOpenCheck } from 'lucide-react';
import { BranchId } from '../types/fln';
import { BRANCH_METADATA, FLN_SURVEY_RUBRIC } from '../data/flnData';

interface SurveyReportCardProps {
  branch: BranchId;
}

export const SurveyReportCard: React.FC<SurveyReportCardProps> = ({ branch }) => {
  const isGrade12 = branch === 'grade1_2';
  const meta = BRANCH_METADATA[branch];

  const [studentName, setStudentName] = useState('');
  const [apaarId, setApaarId] = useState('');
  const [rollNumber, setRollNumber] = useState('');
  const [gradeClass, setGradeClass] = useState(isGrade12 ? 'Class II' : 'Class IV');

  // Scores keyed by row code
  const [langBaseline, setLangBaseline] = useState<Record<string, number>>({});
  const [langEndline, setLangEndline] = useState<Record<string, number>>({});
  const [mathBaseline, setMathBaseline] = useState<Record<string, number>>({});
  const [mathEndline, setMathEndline] = useState<Record<string, number>>({});

  const handleScoreChange = (
    setter: React.Dispatch<React.SetStateAction<Record<string, number>>>,
    code: string,
    max: number,
    valueStr: string
  ) => {
    const val = Math.max(0, Math.min(max, Number(valueStr) || 0));
    setter((prev) => ({ ...prev, [code]: val }));
  };

  const sumScores = (scores: Record<string, number>) =>
    Object.values(scores).reduce((acc, v) => acc + (Number(v) || 0), 0);

  const totalLangBase = sumScores(langBaseline);
  const totalLangEnd = sumScores(langEndline);
  const totalMathBase = sumScores(mathBaseline);
  const totalMathEnd = sumScores(mathEndline);

  const classifyTaRLGroup = (scoreOutOf50: number): { group: string; te: string; code: string } => {
    if (scoreOutOf50 >= 38) return { group: 'Sky (Group 3)', te: 'ఆకాశం', code: 'INDEPENDENT' };
    if (scoreOutOf50 >= 22) return { group: 'Mountain (Group 2)', te: 'పర్వతం', code: 'GUIDED' };
    return { group: 'Stream (Group 1)', te: 'ప్రవాహం', code: 'FOUNDATIONAL' };
  };

  const langGroup = classifyTaRLGroup(totalLangEnd || totalLangBase);
  const mathGroup = classifyTaRLGroup(totalMathEnd || totalMathBase);

  const handleReset = () => {
    setLangBaseline({});
    setLangEndline({});
    setMathBaseline({});
    setMathEndline({});
  };

  const handleLoadSample = () => {
    setStudentName('K. Sai Charan');
    setApaarId('AP-2026-8841-9023');
    setRollNumber('14');
    if (isGrade12) {
      setLangBaseline({ Q1: 2, Q2: 4, Q3: 8, Q4: 2, Q5: 0, Q6: 2, Q7: 2, Q8: 2 });
      setLangEndline({ Q1: 2, Q2: 8, Q3: 16, Q4: 6, Q5: 0, Q6: 4, Q7: 6, Q8: 6 });
      setMathBaseline({ Q1: 8, Q2: 6, Q3: 8, Q4: 0, Q5: 0, Q6: 2 });
      setMathEndline({ Q1: 16, Q2: 12, Q3: 16, Q4: 0, Q5: 0, Q6: 6 });
    } else {
      setLangBaseline({ Q1: 2, Q2: 6, Q3: 8, Q4: 3, Q5: 2, Q6: 2, Q7: 2, Q8: 2 });
      setLangEndline({ Q1: 2, Q2: 8, Q3: 16, Q4: 6, Q5: 6, Q6: 2, Q7: 4, Q8: 6 });
      setMathBaseline({ Q1: 6, Q2: 4, Q3: 4, Q4: 6, Q5: 4, Q6: 2 });
      setMathEndline({ Q1: 8, Q2: 8, Q3: 8, Q4: 12, Q5: 10, Q6: 2 });
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Action Bar & Official Handbook Links */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 no-print">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7]">
            Official Page 167 Assessment Rubric & KPIs
          </span>
          <h2 className="text-lg font-extrabold text-slate-900 mt-0.5">
            FLN Survey Report Card (Baseline vs. Endline — 50 + 50 Marks)
          </h2>
          <p className="text-xs text-slate-600 mt-0.5">
            Enter student marks to automatically calculate Stream (ప్రవాహం), Mountain (పర్వతం), or Sky (ఆకాశం) placement for {meta.classesLabel}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleLoadSample}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            Load Sample Student Score
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="min-h-[42px] px-3.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[42px] px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Print Report Card
          </button>
        </div>
      </div>

      {/* Printable Report Card Sheet */}
      <div className="print-sheet bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b-2 border-slate-900 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-widest text-[#0284C7]">
              Department of School Education · Government of Andhra Pradesh (SCERT-AP / LEAP)
            </div>
            <h3 className="text-xl font-extrabold text-slate-900 mt-0.5">
              G-FLN 2.0 Student Survey Report Card (2026–27)
            </h3>
            <p className="text-xs text-slate-600 font-telugu mt-0.5">
              బేస్‌లైన్ (01-12-2026) మరియు ఎండ్‌లైన్ (31-03-2027) సర్వే ప్రగతి నివేదిక — {meta.classesLabel}
            </p>
          </div>
          <div className="text-xs font-mono-tabular bg-slate-50 border border-slate-200 rounded-xl p-3">
            <div className="font-bold text-slate-900">DIKSHA QR CODE: Z7H5B9</div>
            <div className="text-slate-500 mt-0.5">Max Marks: 50 (Lang) + 50 (Math)</div>
          </div>
        </div>

        {/* Student Profile Inputs */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 bg-slate-50/70 p-4 rounded-xl border border-slate-200">
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Student Name (విద్యార్థి పేరు)
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Enter student name"
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              APAAR ID (అపార్ ఐడి)
            </label>
            <input
              type="text"
              value={apaarId}
              onChange={(e) => setApaarId(e.target.value)}
              placeholder="AP-2026-XXXX-XXXX"
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-mono-tabular"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Class / Grade (తరగతి)
            </label>
            <input
              type="text"
              value={gradeClass}
              onChange={(e) => setGradeClass(e.target.value)}
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-medium"
            />
          </div>
          <div>
            <label className="block text-[11px] font-semibold text-slate-600 mb-1">
              Roll Number (రోల్ నంబర్)
            </label>
            <input
              type="text"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              placeholder="e.g. 12"
              className="w-full h-9 px-2.5 rounded-lg border border-slate-200 bg-white text-xs font-mono-tabular"
            />
          </div>
        </div>

        {/* Two Rubric Tables: Language (50M) & Mathematics (50M) */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {/* TABLE 1: LANGUAGE (TELUGU / ENGLISH) - 50 MARKS */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">
                  Language Assessment (Telugu / English)
                </h4>
                <div className="text-[11px] text-slate-300 font-telugu">
                  భాషా నైపుణ్యాల మూల్యాంకనం (50 మార్కులు)
                </div>
              </div>
              <div className="text-right font-mono-tabular text-xs">
                <span className="text-sky-300 font-bold">{langGroup.group}</span>
                <div className="text-[10px] text-slate-300">{langGroup.te}</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-semibold">
                    <th className="p-2.5">Skill / Competency</th>
                    <th className="p-2.5 text-center font-mono-tabular">Q × M</th>
                    <th className="p-2.5 text-center font-mono-tabular">Max</th>
                    <th className="p-2.5 text-center font-mono-tabular">Baseline</th>
                    <th className="p-2.5 text-center font-mono-tabular">Endline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {FLN_SURVEY_RUBRIC.language.map((row) => {
                    const qCount = isGrade12 ? row.g12Questions : row.g35Questions;
                    const mEach = isGrade12 ? row.g12MarksEach : row.g35MarksEach;
                    const maxM = isGrade12 ? row.g12Total : row.g35Total;
                    return (
                      <tr key={row.code} className={maxM === 0 ? 'bg-slate-50/60 text-slate-400' : ''}>
                        <td className="p-2.5 font-medium font-telugu">
                          <span className="font-mono-tabular text-slate-400 mr-1.5">{row.code}.</span>
                          {row.skill}
                        </td>
                        <td className="p-2.5 text-center font-mono-tabular">
                          {maxM > 0 ? `${qCount}Q × ${mEach}M` : 'N/A'}
                        </td>
                        <td className="p-2.5 text-center font-mono-tabular font-bold">{maxM}</td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            min={0}
                            max={maxM}
                            disabled={maxM === 0}
                            value={langBaseline[row.code] ?? ''}
                            onChange={(e) =>
                              handleScoreChange(setLangBaseline, row.code, maxM, e.target.value)
                            }
                            className="w-14 h-8 text-center rounded border border-slate-200 font-mono-tabular text-xs disabled:bg-slate-100"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            min={0}
                            max={maxM}
                            disabled={maxM === 0}
                            value={langEndline[row.code] ?? ''}
                            onChange={(e) =>
                              handleScoreChange(setLangEndline, row.code, maxM, e.target.value)
                            }
                            className="w-14 h-8 text-center rounded border border-slate-200 font-mono-tabular text-xs font-bold text-[#0284C7] disabled:bg-slate-100"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-300 font-bold text-slate-900 font-mono-tabular">
                    <td className="p-2.5" colSpan={2}>
                      TOTAL LANGUAGE SCORE
                    </td>
                    <td className="p-2.5 text-center">50</td>
                    <td className="p-2.5 text-center">{totalLangBase} / 50</td>
                    <td className="p-2.5 text-center text-[#0284C7]">{totalLangEnd} / 50</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* TABLE 2: MATHEMATICS - 50 MARKS */}
          <div className="border border-slate-200 rounded-xl overflow-hidden">
            <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider">
                  Mathematics Assessment (Numeracy)
                </h4>
                <div className="text-[11px] text-slate-300 font-telugu">
                  గణిత నైపుణ్యాల మూల్యాంకనం (50 మార్కులు)
                </div>
              </div>
              <div className="text-right font-mono-tabular text-xs">
                <span className="text-emerald-300 font-bold">{mathGroup.group}</span>
                <div className="text-[10px] text-slate-300">{mathGroup.te}</div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-200 text-slate-700 font-semibold">
                    <th className="p-2.5">Skill / Competency</th>
                    <th className="p-2.5 text-center font-mono-tabular">Q × M</th>
                    <th className="p-2.5 text-center font-mono-tabular">Max</th>
                    <th className="p-2.5 text-center font-mono-tabular">Baseline</th>
                    <th className="p-2.5 text-center font-mono-tabular">Endline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {FLN_SURVEY_RUBRIC.math.map((row) => {
                    const qCount = isGrade12 ? row.g12Questions : row.g35Questions;
                    const mEach = isGrade12 ? row.g12MarksEach : row.g35MarksEach;
                    const maxM = isGrade12 ? row.g12Total : row.g35Total;
                    return (
                      <tr key={row.code} className={maxM === 0 ? 'bg-slate-50/60 text-slate-400' : ''}>
                        <td className="p-2.5 font-medium font-telugu">
                          <span className="font-mono-tabular text-slate-400 mr-1.5">{row.code}.</span>
                          {row.skill}
                        </td>
                        <td className="p-2.5 text-center font-mono-tabular">
                          {maxM > 0 ? `${qCount}Q × ${mEach}M` : 'N/A (Gr 3–5)'}
                        </td>
                        <td className="p-2.5 text-center font-mono-tabular font-bold">{maxM}</td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            min={0}
                            max={maxM}
                            disabled={maxM === 0}
                            value={mathBaseline[row.code] ?? ''}
                            onChange={(e) =>
                              handleScoreChange(setMathBaseline, row.code, maxM, e.target.value)
                            }
                            className="w-14 h-8 text-center rounded border border-slate-200 font-mono-tabular text-xs disabled:bg-slate-100"
                          />
                        </td>
                        <td className="p-2 text-center">
                          <input
                            type="number"
                            min={0}
                            max={maxM}
                            disabled={maxM === 0}
                            value={mathEndline[row.code] ?? ''}
                            onChange={(e) =>
                              handleScoreChange(setMathEndline, row.code, maxM, e.target.value)
                            }
                            className="w-14 h-8 text-center rounded border border-slate-200 font-mono-tabular text-xs font-bold text-emerald-700 disabled:bg-slate-100"
                          />
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="bg-slate-50 border-t-2 border-slate-300 font-bold text-slate-900 font-mono-tabular">
                    <td className="p-2.5" colSpan={2}>
                      TOTAL MATHEMATICS SCORE
                    </td>
                    <td className="p-2.5 text-center">50</td>
                    <td className="p-2.5 text-center">{totalMathBase} / 50</td>
                    <td className="p-2.5 text-center text-emerald-700">{totalMathEnd} / 50</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        </div>

        {/* Official KPI Reference Matrix for Current Branch */}
        <div className="pt-2 space-y-3">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-[#0284C7]" />
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-900">
              Official 2026–27 Key Performance Indicators (KPIs) — {meta.classesLabel}
            </h4>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {meta.kpis.map((kpi) => (
              <div
                key={kpi.grade}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs"
              >
                <div className="font-bold text-slate-900 border-b border-slate-200 pb-1.5 font-telugu">
                  {kpi.grade}
                </div>
                <div>
                  <span className="font-semibold text-amber-800">Telugu: </span>
                  <span className="text-slate-700">{kpi.telugu}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0284C7]">English: </span>
                  <span className="text-slate-700">{kpi.english}</span>
                </div>
                <div>
                  <span className="font-semibold text-emerald-800">Mathematics: </span>
                  <span className="text-slate-700">{kpi.math}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Official Attached SCERT-AP / LEAP PDFs Download & Viewer Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4 no-print">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Official Government of Andhra Pradesh Handbooks
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-0.5">
              Download / View Official SCERT-AP 75-Day Action Plan PDFs
            </h3>
          </div>
          <BookOpenCheck className="w-5 h-5 text-[#0284C7]" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(['grade1_2', 'grade3_5'] as const).map((bKey) => {
            const bMeta = BRANCH_METADATA[bKey];
            return (
              <div
                key={bKey}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#0284C7] uppercase tracking-wider">
                      {bMeta.classesLabel}
                    </span>
                    <span className="text-xs font-mono-tabular text-slate-500">
                      75 Days (01-12-2026 to 31-03-2027)
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 mt-1">{bMeta.title}</h4>
                  <p className="text-xs text-slate-600 font-telugu mt-0.5">{bMeta.teluguTitle}</p>
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <a
                    href={bMeta.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[40px] px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Open Official PDF</span>
                  </a>
                  <a
                    href={bMeta.pdfUrl}
                    download={bMeta.pdfFileName}
                    className="min-h-[40px] px-3 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <FileDown className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
