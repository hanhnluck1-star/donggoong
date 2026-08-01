import React, { useState } from 'react';
import { ResourceItem } from '../types';
import { Coins, AlertTriangle, TrendingUp, TrendingDown, RefreshCw, Layers, Sparkles, Plus, Send } from 'lucide-react';

interface ResourcesTabProps {
  resources: ResourceItem[];
  onOpenReportModal: () => void;
}

export const ResourcesTab: React.FC<ResourcesTabProps> = ({
  resources,
  onOpenReportModal,
}) => {
  const [selectedNode, setSelectedNode] = useState<string>('node1');
  const [isMandating, setIsMandating] = useState(false);

  const handleMandate = () => {
    setIsMandating(true);
    setTimeout(() => {
      setIsMandating(false);
      alert('긴급 자원 징발 칙령이 각 도로 발포되었습니다. 비축량이 증대되었습니다.');
    }, 1000);
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Header & Mandate Action */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-[#1c1b1b] border border-[#2a2a2a]">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#e9c349]">
            <Coins size={16} />
            <span>IMPERIAL TREASURY & LOGISTICS MATRIX</span>
          </div>
          <h2 className="font-serif-kr text-2xl font-bold text-white mt-1">제국 자원 비축 및 물류 현황</h2>
          <p className="text-xs text-gray-400 font-serif-kr">
            4대 핵심 국가 비축 자원 수치 및 각 도별 곡창, 약재, 비단 수송선 현황
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleMandate}
            disabled={isMandating}
            className="px-4 py-2.5 rounded-xl bg-[#c8102e] hover:bg-[#a00c24] text-white text-xs font-bold font-serif-kr flex items-center space-x-2 transition-all shadow-lg shadow-red-950/80 disabled:opacity-50"
          >
            {isMandating ? <RefreshCw className="animate-spin" size={16} /> : <Send size={16} />}
            <span>긴급 자원 징발 칙령</span>
          </button>
        </div>
      </div>

      {/* Resource Overview Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {resources.map((item) => (
          <div
            key={item.id}
            className={`p-5 rounded-2xl bg-[#1c1b1b] border transition-all ${
              item.alert
                ? 'border-[#c8102e] bg-[#2a1a1c]/60 shadow-lg shadow-red-950/30'
                : 'border-[#2a2a2a] hover:border-[#e9c349]/50'
            }`}
          >
            <div className="flex items-center justify-between text-xs text-gray-400 font-serif-kr">
              <span>{item.name}</span>
              {item.alert ? (
                <AlertTriangle size={16} className="text-[#c8102e] animate-bounce" />
              ) : (
                <Coins size={16} className="text-[#e9c349]" />
              )}
            </div>

            <div className="mt-3 flex items-baseline space-x-2">
              <span className="text-2xl font-bold font-mono text-white">
                {item.amount.toLocaleString()}
              </span>
              <span className="text-xs font-serif-kr text-gray-400">{item.unit}</span>
            </div>

            {/* Progress Bar if max amount available */}
            {item.maxAmount && (
              <div className="w-full bg-[#2a2a2a] h-1.5 rounded-full overflow-hidden mt-3">
                <div
                  className="bg-[#e9c349] h-full rounded-full transition-all duration-500"
                  style={{ width: `${(item.amount / item.maxAmount) * 100}%` }}
                />
              </div>
            )}

            <div className="mt-4 flex items-center justify-between text-[11px] font-mono border-t border-[#2a2a2a] pt-2">
              <span className={item.isPositive ? 'text-emerald-400 flex items-center' : 'text-[#ffb3b1] flex items-center'}>
                {item.isPositive ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                {item.changeRate}
              </span>
              <span className={`text-[10px] font-mono ${item.alert ? 'text-[#c8102e] font-bold' : 'text-gray-500'}`}>
                {item.statusText}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Main Interactive SVG Trend Line Chart */}
      <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="font-serif-kr text-lg font-bold text-white">상반기 주요 자원 소비 및 비축 추이</h3>
            <p className="text-xs text-gray-400 font-serif-kr">8월 혈월 현상 발현 시 소비량 +340% 급증 기록</p>
          </div>
          <div className="flex items-center space-x-4 text-xs font-serif-kr">
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-0.5 bg-[#c8102e]" />
              <span className="text-gray-300">희귀 약재 (Herbs)</span>
            </div>
            <div className="flex items-center space-x-1.5">
              <span className="w-3 h-0.5 bg-[#e9c349]" />
              <span className="text-gray-300">황실 금고 (Gold)</span>
            </div>
          </div>
        </div>

        {/* SVG Interactive Line Graph */}
        <div className="relative aspect-[21/9] w-full pt-4">
          <svg className="w-full h-full overflow-visible" viewBox="0 0 600 200">
            {/* Horizontal Grid lines */}
            <line x1="0" y1="40" x2="600" y2="40" stroke="#2a2a2a" strokeDasharray="4 4" />
            <line x1="0" y1="90" x2="600" y2="90" stroke="#2a2a2a" strokeDasharray="4 4" />
            <line x1="0" y1="140" x2="600" y2="140" stroke="#2a2a2a" strokeDasharray="4 4" />

            {/* Red Line Path (Herbs - Peak at August / 8월) */}
            <path
              d="M 50 140 Q 150 120 250 130 T 400 30 T 550 110"
              fill="none"
              stroke="#c8102e"
              strokeWidth="3"
              className="chart-path-red"
            />

            {/* Gold Line Path (Gold - Steady Growth) */}
            <path
              d="M 50 160 Q 150 130 250 100 T 400 70 T 550 50"
              fill="none"
              stroke="#e9c349"
              strokeWidth="3"
              className="chart-path-gold"
            />

            {/* Peak Tooltip Marker at 8월 */}
            <g transform="translate(400, 30)">
              <circle r="6" fill="#c8102e" stroke="#ffffff" strokeWidth="2" className="animate-ping" />
              <circle r="4" fill="#c8102e" />
              <rect x="-55" y="-35" width="110" height="24" rx="4" fill="#131313" stroke="#c8102e" strokeWidth="1" />
              <text x="0" y="-19" fill="#ffdad8" fontSize="10" textAnchor="middle" fontWeight="bold">
                8월 혈월 피크 (+340%)
              </text>
            </g>
          </svg>

          {/* Month Labels */}
          <div className="flex justify-between text-[11px] font-serif-kr text-gray-500 pt-2 border-t border-[#2a2a2a]">
            <span>5월 (May)</span>
            <span>6월 (Jun)</span>
            <span>7월 (Jul)</span>
            <span className="text-[#c8102e] font-bold">8월 (Aug - Blood Moon)</span>
            <span>9월 (Sep)</span>
          </div>
        </div>
      </div>

      {/* Logistics & Storage Distribution Table */}
      <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl">
        <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
          <h3 className="font-serif-kr text-base font-bold text-white">전국 주요 물류 거점 및 창고 상태</h3>
          <span className="text-xs font-mono text-gray-500">4 REGIONAL WAREHOUSES</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { name: '한양 군자감', location: '수도 내곽', status: '88% 가동', type: '곡물 및 약재', bg: 'bg-[#201f1f]' },
            { name: '호남 군창', location: '전주부', status: '94% 가동', type: '세곡 및 군량', bg: 'bg-[#201f1f]' },
            { name: '영남 좌수영 창고', location: '부산포', status: '52% 가동', type: '비단 및 염료', bg: 'bg-[#201f1f]' },
            { name: '북방 군량 기지', location: '의주', status: '30% 경보', type: '방한복 및 희귀약재', bg: 'bg-[#2a1a1c] border-[#c8102e]/60' },
          ].map((item, idx) => (
            <div key={idx} className={`p-4 rounded-xl border border-[#2a2a2a] ${item.bg} space-y-2`}>
              <div className="flex items-center justify-between text-xs font-bold text-white font-serif-kr">
                <span>{item.name}</span>
                <span className="text-[10px] font-mono text-[#e9c349]">{item.status}</span>
              </div>
              <p className="text-xs text-gray-400 font-serif-kr">{item.location} • {item.type}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
