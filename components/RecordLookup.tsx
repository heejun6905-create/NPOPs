
import React, { useState } from 'react';
import { Search, Filter, Calendar, Check, ChevronDown, ChevronUp } from 'lucide-react';
import { WorkRecord } from '../types';
import { MOCK_RECORDS } from '../mockData';

interface RecordLookupProps {
  selectedIds: string[];
  onToggleSelection: (id: string) => void;
  onSelectAll: (ids: string[]) => void;
}

export const RecordLookup: React.FC<RecordLookupProps> = ({ selectedIds, onToggleSelection, onSelectAll }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isExpanded, setIsExpanded] = useState(true);

  const filteredRecords = MOCK_RECORDS.filter(r => 
    r.itemName.includes(searchTerm) || 
    r.orderNumber.includes(searchTerm) ||
    r.itemCode.includes(searchTerm)
  );

  return (
    <div className="bg-white border-b shadow-sm transition-all duration-300">
      <div className="max-w-[1600px] mx-auto px-8 py-4">
        {/* Filter Controls */}
        <div className="flex flex-wrap items-end gap-4 mb-4">
          <div className="flex-1 min-w-[300px] space-y-1.5">
            <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Calendar size={12} /> 기간 설정
            </label>
            <div className="flex items-center gap-2">
              <input 
                type="date" 
                className="flex-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50" 
                defaultValue="2026-01-11"
              />
              <span className="text-slate-400">~</span>
              <input 
                type="date" 
                className="flex-1 px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50" 
                defaultValue="2026-02-11"
              />
            </div>
          </div>

          <div className="flex-[2] min-w-[400px] space-y-1.5">
            <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
              <Search size={12} /> 검색어 입력 (품목명, 지시번호 등)
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                type="text"
                placeholder="검색어를 입력하세요..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 border rounded-lg text-sm focus:bg-white focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-lg shadow-sm transition-colors flex items-center gap-2 text-sm">
              <Filter size={16} />
              조회하기
            </button>
            <button 
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 border rounded-lg hover:bg-slate-50 text-slate-500"
            >
              {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>
          </div>
        </div>

        {/* Results Horizontal List / Table */}
        {isExpanded && (
          <div className="mt-4 border rounded-xl overflow-hidden">
            <div className="max-h-48 overflow-y-auto custom-scrollbar bg-slate-50/50">
              <table className="w-full text-left text-xs border-collapse">
                <thead className="sticky top-0 bg-white shadow-sm z-10">
                  <tr className="border-b text-slate-500 font-bold uppercase tracking-wider">
                    <th className="p-3 w-12 text-center">
                       <input 
                        type="checkbox" 
                        className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" 
                        onChange={(e) => {
                          if (e.target.checked) onSelectAll(filteredRecords.map(r => r.id));
                          else onSelectAll([]);
                        }}
                        checked={selectedIds.length === filteredRecords.length && filteredRecords.length > 0}
                      />
                    </th>
                    <th className="p-3">지시번호</th>
                    <th className="p-3">작업일자</th>
                    <th className="p-3">작업장</th>
                    <th className="p-3">품목코드</th>
                    <th className="p-3">품목명</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 bg-white">
                  {filteredRecords.map((record) => (
                    <tr 
                      key={record.id} 
                      className={`hover:bg-indigo-50/50 transition-colors cursor-pointer ${selectedIds.includes(record.id) ? 'bg-indigo-50' : ''}`}
                      onClick={() => onToggleSelection(record.id)}
                    >
                      <td className="p-3 text-center">
                        <div className={`mx-auto w-5 h-5 rounded border flex items-center justify-center transition-all ${selectedIds.includes(record.id) ? 'bg-indigo-600 border-indigo-600' : 'bg-white border-slate-300'}`}>
                          {selectedIds.includes(record.id) && <Check size={12} className="text-white" />}
                        </div>
                      </td>
                      <td className="p-3 font-semibold text-slate-700">{record.orderNumber}</td>
                      <td className="p-3 text-slate-500">{record.date}</td>
                      <td className="p-3"><span className="px-2 py-0.5 bg-slate-100 rounded text-slate-600 font-medium">{record.room}</span></td>
                      <td className="p-3 text-slate-500 font-mono">{record.itemCode}</td>
                      <td className="p-3 text-slate-700 font-medium truncate max-w-[300px]">{record.itemName}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
