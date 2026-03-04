
import React from 'react';
import { WorkRecord, EquipmentCategory } from '../types';
import { CATEGORIES, generateMetricData } from '../mockData';
import { Clock, Settings, Zap, AlertCircle, CheckCircle2 } from 'lucide-react';

interface DataPanelProps {
  selectedRecords: WorkRecord[];
}

export const DataPanel: React.FC<DataPanelProps> = ({ selectedRecords }) => {
  if (selectedRecords.length === 0) return null;

  const getDeviationStatus = (set: number, meas: number) => {
    const diff = Math.abs(set - meas);
    const percent = (diff / set) * 100;
    if (percent > 5) return 'error';
    if (percent > 2) return 'warning';
    return 'success';
  };

  return (
    <div className="flex flex-col gap-10 pb-16">
      {CATEGORIES.map((cat) => (
        <div key={cat.title} className="bg-white rounded-3xl shadow-xl border border-slate-200 overflow-hidden transition-all hover:shadow-2xl">
          {/* 카테고리 헤더 */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-8 py-5 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="w-2 h-8 bg-indigo-500 rounded-full"></div>
              <h3 className="font-extrabold text-white text-lg tracking-tight uppercase">{cat.title}</h3>
            </div>
            <div className="flex gap-3">
              <div className="flex items-center gap-2 text-[11px] text-slate-300 font-bold uppercase bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                <Settings size={14} className="text-indigo-400" /> SV (설정값)
              </div>
              <div className="flex items-center gap-2 text-[11px] text-slate-300 font-bold uppercase bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10">
                <Zap size={14} className="text-amber-400" /> PV (현재값)
              </div>
            </div>
          </div>

          {/* 상세 데이터 테이블 */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left text-sm border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-slate-50/80 border-b border-slate-200">
                  <th rowSpan={2} className="p-6 w-56 bg-white sticky left-0 z-30 border-r border-slate-200 shadow-[4px_0_10px_-5px_rgba(0,0,0,0.1)]">
                    <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block mb-1">Parameter</span>
                    <span className="text-slate-800 font-black text-base">측정 항목</span>
                  </th>
                  {selectedRecords.map((r, i) => (
                    <th key={r.id} colSpan={3} className={`p-4 text-center border-l border-slate-200 ${i % 2 === 0 ? 'bg-indigo-50/30' : 'bg-white'}`}>
                      <div className="inline-flex flex-col items-center">
                        <span className="text-[10px] text-indigo-600 font-black px-2 py-0.5 bg-indigo-100 rounded-full mb-2">지시번호: {r.orderNumber}</span>
                        <div className="flex items-center gap-2 text-slate-500 font-bold text-xs">
                          <Clock size={12} /> {r.date}
                        </div>
                      </div>
                    </th>
                  ))}
                </tr>
                <tr className="border-b border-slate-200 bg-slate-50/50">
                  {selectedRecords.map((r, i) => (
                    <React.Fragment key={`sub-${r.id}`}>
                      <th className={`p-3 text-center border-l border-slate-100 text-[10px] font-black text-slate-400 uppercase tracking-tighter ${i % 2 === 0 ? 'bg-indigo-50/10' : ''}`}>시간</th>
                      <th className={`p-3 text-center text-[10px] font-black text-slate-400 uppercase tracking-tighter ${i % 2 === 0 ? 'bg-indigo-50/10' : ''}`}>설정값 (SV)</th>
                      <th className={`p-3 text-center text-[10px] font-black text-slate-400 uppercase tracking-tighter ${i % 2 === 0 ? 'bg-indigo-50/10' : ''}`}>현재값 (PV)</th>
                    </React.Fragment>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {cat.metrics.map((m) => (
                  <tr key={m.key} className="hover:bg-slate-50 transition-all duration-200 group">
                    <td className="p-6 bg-white sticky left-0 z-20 border-r border-slate-200 shadow-[4px_0_10px_-5px_rgba(0,0,0,0.05)]">
                      <div className="flex flex-col">
                        <span className="text-slate-800 font-bold group-hover:text-indigo-600 transition-colors">{m.label}</span>
                        <span className="text-[10px] text-slate-400 font-medium">단위: {m.unit}</span>
                      </div>
                    </td>
                    {selectedRecords.map((r, i) => {
                      const data = generateMetricData(r.id);
                      const latest = data[data.length - 1];
                      const setVal = parseFloat(latest[`${m.key}_set`] as string);
                      const measVal = parseFloat(latest[`${m.key}_meas`] as string);
                      const timeVal = latest.time;
                      const status = getDeviationStatus(setVal, measVal);

                      return (
                        <React.Fragment key={`${m.key}-${r.id}`}>
                          <td className={`p-4 text-center border-l border-slate-100 font-mono font-bold text-slate-400 text-xs ${i % 2 === 0 ? 'bg-indigo-50/5' : ''}`}>
                            {timeVal}
                          </td>
                          <td className={`p-4 text-center font-mono font-bold text-slate-600 bg-slate-50/30 ${i % 2 === 0 ? 'bg-indigo-50/5' : ''}`}>
                            {setVal.toFixed(1)}
                          </td>
                          <td className={`p-4 text-center relative ${i % 2 === 0 ? 'bg-indigo-50/10' : ''}`}>
                            <div className="flex flex-col items-center">
                              <div className="flex items-center gap-1.5">
                                <span className={`font-mono font-black text-xl ${
                                  status === 'error' ? 'text-red-600' : 
                                  status === 'warning' ? 'text-amber-600' : 
                                  'text-emerald-600'
                                }`}>
                                  {measVal.toFixed(1)}
                                </span>
                                {status === 'error' ? (
                                  <AlertCircle size={14} className="text-red-500 animate-pulse" />
                                ) : (
                                  <CheckCircle2 size={14} className="text-emerald-500" />
                                )}
                              </div>
                              <span className={`text-[9px] font-black uppercase ${
                                status === 'error' ? 'text-red-400' : 'text-slate-300'
                              }`}>
                                편차: {(measVal - setVal).toFixed(2)}
                              </span>
                            </div>
                          </td>
                        </React.Fragment>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
