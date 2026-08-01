import React, { useState } from 'react';
import { TerritoryRegion } from '../types';
import { MapPin, AlertTriangle, ShieldCheck, Search, Filter, Sparkles, Send } from 'lucide-react';

interface TerritoryTabProps {
  territories: TerritoryRegion[];
  selectedTerritoryId?: string;
  onSelectTerritory: (id: string) => void;
}

export const TerritoryTab: React.FC<TerritoryTabProps> = ({
  territories,
  selectedTerritoryId,
  onSelectTerritory,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredTerritories = territories.filter((item) => {
    if (filterCategory === 'all') return true;
    return item.category === filterCategory;
  });

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Territory Header */}
      <div className="p-6 rounded-2xl bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#e9c349]">
            <MapPin size={16} />
            <span>IMPERIAL TERRITORY & PROVINCES MATRIX</span>
          </div>
          <h2 className="font-serif-kr text-2xl font-bold text-white mt-1">제국 영토 및 관찰사 통치 현황</h2>
          <p className="text-xs text-gray-400 font-serif-kr">
            4개 행정 구역의 안보 지수, 관찰사 명단 및 붉은 안개 침습 경보 상태
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: '전체 영토' },
            { id: 'capital', label: '수도 한양' },
            { id: 'border', label: '북방 경계' },
            { id: 'grain', label: '곡창 지대' },
            { id: 'coastal', label: '해안 요새' },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setFilterCategory(btn.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-serif-kr transition-all ${
                filterCategory === btn.id
                  ? 'bg-[#c8102e] text-white font-bold shadow-md'
                  : 'bg-[#201f1f] text-gray-400 hover:text-white hover:bg-[#2a2a2a]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      {/* Territory Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredTerritories.map((region) => {
          const isSelected = selectedTerritoryId === region.id;
          return (
            <div
              key={region.id}
              onClick={() => onSelectTerritory(region.id)}
              className={`group rounded-2xl overflow-hidden bg-[#1c1b1b] border transition-all cursor-pointer shadow-xl ${
                isSelected
                  ? 'border-[#e9c349] ring-2 ring-[#e9c349]/30'
                  : region.isUrgent
                  ? 'border-[#c8102e]/80 hover:border-[#c8102e]'
                  : 'border-[#2a2a2a] hover:border-[#e9c349]/50'
              }`}
            >
              {/* Region Image Header */}
              <div className="relative aspect-[21/9] overflow-hidden">
                <img
                  src={region.bgImage}
                  alt={region.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-[#1c1b1b]/40 to-transparent" />

                <div className="absolute top-3 left-3 flex items-center space-x-2">
                  <span className="text-[10px] font-mono text-[#e9c349] bg-black/80 px-2.5 py-1 rounded-full border border-[#e9c349]/40">
                    {region.categoryLabel}
                  </span>
                  <span className="text-[10px] font-mono text-gray-300 bg-black/80 px-2.5 py-1 rounded-full border border-[#2a2a2a]">
                    {region.code}
                  </span>
                </div>

                {region.isUrgent && (
                  <div className="absolute top-3 right-3 flex items-center space-x-1 text-[10px] font-bold text-white bg-[#c8102e] px-2.5 py-1 rounded-full shadow-lg animate-pulse">
                    <AlertTriangle size={12} />
                    <span>혈월 안개 경보</span>
                  </div>
                )}
              </div>

              {/* Region Details */}
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif-kr text-xl font-bold text-white group-hover:text-[#ffdad8] transition-colors">
                    {region.name}
                  </h3>
                  <div className="text-right">
                    <div className="text-[10px] font-mono text-gray-400">안정도 수치</div>
                    <div className={`text-sm font-bold font-mono ${region.stabilityPercent < 40 ? 'text-[#c8102e]' : 'text-emerald-400'}`}>
                      {region.statusLabel}
                    </div>
                  </div>
                </div>

                {/* Stability Progress Bar */}
                <div className="w-full bg-[#2a2a2a] h-2 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${
                      region.stabilityPercent < 40 ? 'bg-[#c8102e]' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${region.stabilityPercent}%` }}
                  />
                </div>

                <p className="text-xs text-gray-300 font-serif-kr leading-relaxed">
                  {region.description}
                </p>

                {/* Governor / Overseer Info */}
                <div className="flex items-center justify-between pt-3 border-t border-[#2a2a2a] text-xs">
                  <div className="flex items-center space-x-2.5">
                    <img
                      src={region.governorImage}
                      alt={region.governorName}
                      className="w-7 h-7 rounded-full object-cover border border-[#e9c349]/40"
                    />
                    <div>
                      <span className="text-gray-400 font-serif-kr">{region.governorTitle}: </span>
                      <span className="text-white font-bold font-serif-kr">{region.governorName}</span>
                    </div>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      alert(`${region.name} 지역에 암행어사 파견 지휘권이 발동되었습니다.`);
                    }}
                    className="px-3 py-1.5 rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] border border-[#5c403f] text-xs text-[#ffdad8] font-serif-kr font-bold transition-colors"
                  >
                    암행어사 파견
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
