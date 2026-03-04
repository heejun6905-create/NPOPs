
import React, { useState, useMemo } from 'react';
import { RecordLookup } from './components/RecordLookup';
import { ComparisonChart } from './components/ComparisonChart';
import { DataPanel } from './components/DataPanel';
import { MOCK_RECORDS, CATEGORIES } from './mockData';
import { Activity, Share2, Printer, Download, ListFilter, Clock, Tag, X, CheckCircle } from 'lucide-react';

const App: React.FC = () => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['1', '2']);
  // 다중 지표 선택을 위한 배열 상태
  const [activeMetrics, setActiveMetrics] = useState<string[]>(['waterTankTemp']);

  const selectedRecords = useMemo(() => 
    MOCK_RECORDS.filter(r => selectedIds.includes(r.id)), 
  [selectedIds]);

  const toggleSelection = (id: string) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleMetric = (metricKey: string) => {
    setActiveMetrics(prev => 
      prev.includes(metricKey) 
        ? (prev.length > 1 ? prev.filter(m => m !== metricKey) : prev) // 최소 1개는 유지
        : [...prev, metricKey]
    );
  };

  const allAvailableMetrics = useMemo(() => 
    CATEGORIES.flatMap(c => c.metrics), 
  []);

  return (
    <div className="flex flex-col h-screen w-full bg-[#f1f5f9] overflow-hidden font-sans">
      {/* 1. 상단 헤더 */}
      <header className="bg-[#0f172a] text-white px-10 py-4 flex justify-between items-center z-40 shadow-2xl">
        <div className="flex items-center gap-5">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
            <div className="relative p-2 bg-slate-800 rounded-xl border border-slate-700">
              <Activity size={26} className="text-indigo-400" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight flex items-center gap-2">
              스마트 팩토리 <span className="text-indigo-400">인사이트</span>
            </h1>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">실시간 공정 성능 비교 분석기</p>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex flex-col items-end mr-4">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider">운영 상태</span>
            <span className="text-xs font-bold text-emerald-400">정상 가동 중</span>
          </div>
          <div className="h-10 w-px bg-slate-800"></div>
          <div className="flex items-center gap-2">
            <button className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all border border-slate-700 shadow-lg" title="공유하기">
              <Share2 size={18} />
            </button>
            <button className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-xl transition-all border border-slate-700 shadow-lg" title="인쇄하기">
              <Printer size={18} />
            </button>
            <button className="ml-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 hover:scale-105 active:scale-95 text-white text-xs font-black rounded-xl shadow-[0_0_20px_rgba(79,70,229,0.4)] transition-all flex items-center gap-2 uppercase tracking-wider">
              <Download size={16} /> 데이터 리포트 추출
            </button>
          </div>
        </div>
      </header>

      {/* 2. 작업 실적 조회 섹션 */}
      <RecordLookup 
        selectedIds={selectedIds} 
        onToggleSelection={toggleSelection} 
        onSelectAll={setSelectedIds} 
      />
      
      {/* 3. 메인 분석 콘텐츠 */}
      <main className="flex-1 overflow-y-auto custom-scrollbar">
        <div className="max-w-[1700px] mx-auto px-10 py-8 space-y-8">
          
          {/* 컨트롤 바: 실적 및 지표 선택 */}
          <div className="flex flex-col gap-6 bg-white/80 backdrop-blur-md p-6 rounded-[2rem] border border-slate-200 shadow-sm sticky top-0 z-30">
            {/* 상단: 선택된 실적 목록 */}
            <div className="flex flex-wrap items-center gap-4 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full text-[10px] font-black text-slate-500 uppercase tracking-widest">
                <ListFilter size={14} /> 비교 실적 ({selectedRecords.length})
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedRecords.map((r, i) => (
                  <div key={r.id} className="group flex items-center gap-3 px-4 py-2 bg-white border-2 border-slate-100 rounded-2xl shadow-sm hover:border-indigo-200 transition-all">
                    <span className={`w-3 h-3 rounded-full shadow-inner ${['bg-indigo-600', 'bg-red-500', 'bg-emerald-500', 'bg-amber-500'][i % 4]}`}></span>
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-800">{r.orderNumber}</span>
                      <span className="text-[9px] font-bold text-slate-400 uppercase">{r.date}</span>
                    </div>
                    <button 
                      onClick={() => toggleSelection(r.id)} 
                      className="ml-2 w-5 h-5 flex items-center justify-center rounded-full bg-slate-100 text-slate-400 hover:bg-red-500 hover:text-white transition-all"
                    >
                      <X size={10} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 하단: 다중 지표 선택기 */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[11px] font-black text-slate-500 uppercase tracking-widest">
                  <Tag size={14} className="text-indigo-500" /> 분석 지표 선택 (다중 선택 가능)
                </div>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter italic">* 최소 1개 이상의 지표를 선택해야 합니다.</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {allAvailableMetrics.map((m) => {
                  const isSelected = activeMetrics.includes(m.key);
                  return (
                    <button
                      key={m.key}
                      onClick={() => toggleMetric(m.key)}
                      className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all border-2 flex items-center gap-2 ${
                        isSelected 
                        ? 'bg-slate-900 border-slate-900 text-white shadow-lg scale-105' 
                        : 'bg-white border-slate-100 text-slate-400 hover:border-slate-300 hover:text-slate-600'
                      }`}
                    >
                      {isSelected && <CheckCircle size={14} className="text-indigo-400" />}
                      {m.label} <span className="opacity-50 text-[10px]">({m.unit})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 차트 및 데이터 상세 섹션 */}
          <div className="space-y-10">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl border border-slate-100 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -mr-32 -mt-32 blur-3xl opacity-50"></div>
              <div className="flex items-center justify-between mb-12 relative z-10">
                <div>
                  <h2 className="text-2xl font-black text-slate-900 flex items-center gap-3 tracking-tight">
                    공정 통합 분석 트렌드
                  </h2>
                  <p className="text-sm text-slate-500 font-semibold mt-1">선택된 {selectedRecords.length}개의 실적과 {activeMetrics.length}개의 지표를 실시간 비교합니다.</p>
                </div>
                <div className="flex gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
                  <div className="px-6 py-2 text-[11px] font-black bg-white text-indigo-600 rounded-xl shadow-lg uppercase tracking-wider">다중 지표 모드</div>
                </div>
              </div>
              <ComparisonChart selectedRecords={selectedRecords} activeMetrics={activeMetrics} />
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-1.5 h-6 bg-indigo-600 rounded-full"></div>
                  <h2 className="text-2xl font-black text-slate-900 tracking-tight">설비 가동 상세 데이터 분석</h2>
                </div>
              </div>
              <DataPanel selectedRecords={selectedRecords} />
            </div>
          </div>
        </div>
      </main>
      
      {/* 푸터 */}
      <footer className="bg-white border-t border-slate-200 px-10 py-4 flex justify-between items-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <span>© 2026 스마트 팩토리 인텔리전스 시스템</span>
          <span className="w-1 h-1 rounded-full bg-slate-300"></span>
          <span className="hover:text-indigo-500 cursor-pointer transition-colors">시스템 문서</span>
          <span className="hover:text-indigo-500 cursor-pointer transition-colors">서버 로그</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
            <span>클라우드 동기화: 정상</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={12} />
            <span>2026-02-11 14:45:12</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
