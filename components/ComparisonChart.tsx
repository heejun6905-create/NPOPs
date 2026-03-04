
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Clock, ListFilter } from 'lucide-react';
import { WorkRecord } from '../types';
import { generateMetricData, CATEGORIES } from '../mockData';

interface ComparisonChartProps {
  selectedRecords: WorkRecord[];
  activeMetrics: string[];
}

// 색상 팔레트 (실적별로 색상을 다르게 적용)
const RECORD_COLORS = ['#6366f1', '#f43f5e', '#10b981', '#f59e0b', '#8b5cf6', '#06b6d4'];
// 지표별로 다른 대시 스타일 적용 (가독성 향상)
const DASH_STYLES = [
  '0',          // 실선
  '5 5',        // 긴 점선
  '2 2',        // 짧은 점선
  '10 5 2 5',   // 혼합선
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/95 backdrop-blur-md border border-slate-700 p-4 rounded-2xl shadow-2xl min-w-[240px]">
        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-3 border-b border-slate-700 pb-2 flex items-center gap-2">
          <Clock size={10} /> 측정 시간: {label}
        </p>
        <div className="space-y-3">
          {payload.map((p: any, i: number) => {
            const [orderNo, metricName] = p.name.split(' | ');
            return (
              <div key={i} className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-6">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }}></div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{orderNo}</span>
                    </div>
                    <span className="text-xs font-black text-white pl-4">{metricName}</span>
                  </div>
                  <span className="text-base font-mono font-black text-white">{p.value}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
};

export const ComparisonChart: React.FC<ComparisonChartProps> = ({ selectedRecords, activeMetrics }) => {
  // 지표 키에 대한 라벨 맵핑 생성
  const metricLabelMap = useMemo(() => {
    const map: Record<string, string> = {};
    CATEGORIES.forEach(cat => {
      cat.metrics.forEach(m => {
        map[m.key] = m.label;
      });
    });
    return map;
  }, []);

  const chartData = useMemo(() => {
    if (selectedRecords.length === 0 || activeMetrics.length === 0) return [];
    
    // 기본 시간축 데이터 (첫 번째 실적 기준)
    const baseData = generateMetricData(selectedRecords[0].id);
    
    return baseData.map((point, idx) => {
      const entry: any = { time: point.time };
      
      selectedRecords.forEach((record) => {
        const recordData = generateMetricData(record.id);
        activeMetrics.forEach((mKey) => {
          // 데이터 키 형식: metricKey_recordId
          entry[`${mKey}_${record.id}`] = parseFloat(recordData[idx][`${mKey}_meas`] as string);
        });
      });
      return entry;
    });
  }, [selectedRecords, activeMetrics]);

  if (selectedRecords.length === 0 || activeMetrics.length === 0) {
    return (
      <div className="h-96 flex flex-col items-center justify-center bg-slate-50 rounded-[2rem] border-4 border-dashed border-slate-100">
        <div className="p-4 bg-white rounded-full shadow-lg mb-4">
          <ListFilter size={32} className="text-slate-300" />
        </div>
        <p className="text-slate-400 font-black uppercase tracking-widest text-xs">비교 분석할 실적과 지표를 선택해 주세요</p>
      </div>
    );
  }

  return (
    <div className="h-[500px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <defs>
            {RECORD_COLORS.map((color, i) => (
              <filter key={`shadow-${i}`} id={`shadow-${i}`} height="200%">
                <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
                <feOffset in="blur" dx="0" dy="2" result="offsetBlur" />
                <feFlood floodColor={color} floodOpacity="0.2" result="offsetColor" />
                <feComposite in="offsetColor" in2="offsetBlur" operator="in" result="offsetBlur" />
                <feMerge>
                  <feMergeNode />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="5 5" vertical={false} stroke="#f1f5f9" />
          <XAxis 
            dataKey="time" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 9, fill: '#94a3b8', fontWeight: 800 }} 
            dy={15}
          />
          <YAxis 
            axisLine={false} 
            tickLine={false} 
            tick={{ fontSize: 10, fill: '#94a3b8', fontWeight: 800 }}
            domain={['auto', 'auto']}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#e2e8f0', strokeWidth: 2 }} />
          <Legend 
            verticalAlign="top" 
            align="right"
            height={64} 
            iconType="circle"
            formatter={(value) => <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider ml-1">{value}</span>}
          />
          {/* 모든 실적과 선택된 모든 지표의 조합을 선으로 렌더링 */}
          {selectedRecords.map((record, rIdx) => (
            activeMetrics.map((mKey, mIdx) => (
              <Line
                key={`${mKey}_${record.id}`}
                type="monotone"
                dataKey={`${mKey}_${record.id}`}
                // 범례 표시명: 지시번호 | 지표명
                name={`${record.orderNumber} | ${metricLabelMap[mKey]}`}
                stroke={RECORD_COLORS[rIdx % RECORD_COLORS.length]}
                strokeDasharray={DASH_STYLES[mIdx % DASH_STYLES.length]}
                strokeWidth={activeMetrics.length > 1 ? 2.5 : 4}
                dot={activeMetrics.length > 2 ? false : { r: 4, strokeWidth: 2, fill: '#fff', stroke: RECORD_COLORS[rIdx % RECORD_COLORS.length] }}
                activeDot={{ r: 6, strokeWidth: 0, fill: RECORD_COLORS[rIdx % RECORD_COLORS.length] }}
                animationDuration={1000}
                filter={`url(#shadow-${rIdx % RECORD_COLORS.length})`}
              />
            ))
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
