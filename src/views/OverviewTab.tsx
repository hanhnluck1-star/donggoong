import React from 'react';
import { DecreesItem } from '../types';
import { Shield, Sparkles, AlertOctagon, TrendingUp, Users, Coins, Flame, ArrowUpRight, FileText } from 'lucide-react';

interface OverviewTabProps {
  decrees: DecreesItem[];
  onOpenCouncilModal: () => void;
  onOpenReportModal: () => void;
  onSelectTerritory: (id: string) => void;
}

export const OverviewTab: React.FC<OverviewTabProps> = ({
  decrees,
  onOpenCouncilModal,
  onOpenReportModal,
  onSelectTerritory,
}) => {
  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Banner & Quick Status */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#201f1f] via-[#2a2a2a] to-[#1c1b1b] border border-[#5c403f]/50 relative overflow-hidden shadow-2xl">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none hidden md:block">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB7Nmtqd-yh2sZXE1FZugUiErKNRwcLAXCVR5O3G4z_1nbrzZKOp2ytROr7j6it3944pufnMxNvYMpAsbcnDKjSJInULTwLS_fq2iKm5G1ASa-RjqLDnpbKpUBmLi9tMtTlkVVZJCmokIwA4rrNnSDzD5ARfEr5eDFPfi4rX5En9SrwKMy081J2rklXFfMqpDzaRAAtQ0g2owFvg0_x_LIX0yXL9J2CuwYfi-nfpPPSLGM2_a_miZGTA"
            alt="Palace decor"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-[10px] font-mono text-[#e9c349] tracking-widest uppercase bg-[#131313]/60 px-3 py-1 rounded-full border border-[#e9c349]/30">
              <Sparkles size={12} />
              <span>DYNASTY YEAR 428 • BLOOD MOON OVERSEER MATRIX</span>
            </div>
            <h2 className="font-serif-kr text-2xl md:text-3xl font-black text-white">동궁 통합 통치 현황</h2>
            <p className="text-xs text-gray-300 font-serif-kr">
              황실 4대 지표 통합 수치: 현재 국정 안정도 <span className="text-[#e9c349] font-bold">78%</span> 유지 중.
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={onOpenReportModal}
              className="px-4 py-2 rounded-xl bg-[#2a2a2a] hover:bg-[#353534] border border-[#5c403f] text-gray-200 text-xs font-bold font-serif-kr flex items-center space-x-2 transition-all shadow-md"
            >
              <FileText size={16} className="text-[#e9c349]" />
              <span>보고서 추출</span>
            </button>

            <button
              onClick={onOpenCouncilModal}
              className="px-4 py-2 rounded-xl bg-[#c8102e] hover:bg-[#a00c24] text-white text-xs font-bold font-serif-kr flex items-center space-x-2 transition-all shadow-lg shadow-red-950/80"
            >
              <Shield size={16} />
              <span>어전 회의 소집</span>
            </button>
          </div>
        </div>

        {/* Key Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[#353534]/60">
          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-serif-kr">
              <span>백성 (Population)</span>
              <Users size={14} className="text-blue-400" />
            </div>
            <div className="text-xl font-bold font-mono text-white">3,842,000명</div>
            <div className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
              <TrendingUp size={10} />
              <span>+1.2% 안정세</span>
            </div>
          </div>

          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-serif-kr">
              <span>국고 (Treasury)</span>
              <Coins size={14} className="text-[#e9c349]" />
            </div>
            <div className="text-xl font-bold font-mono text-[#e9c349]">842,500냥</div>
            <div className="text-[10px] text-emerald-400 font-mono flex items-center space-x-1">
              <TrendingUp size={10} />
              <span>+12.4% 비축</span>
            </div>
          </div>

          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-serif-kr">
              <span>군사력 (Military)</span>
              <Shield size={14} className="text-[#c8102e]" />
            </div>
            <div className="text-xl font-bold font-mono text-[#ffdad8]">12,480명</div>
            <div className="text-[10px] text-[#ffb3b1] font-mono">시위군 정예화 완료</div>
          </div>

          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] space-y-1">
            <div className="flex items-center justify-between text-xs text-gray-400 font-serif-kr">
              <span>권세 (Influence)</span>
              <Flame size={14} className="text-[#e9c349]" />
            </div>
            <div className="text-xl font-bold font-mono text-white">94/100</div>
            <div className="text-[10px] text-emerald-400 font-mono">황권 장악 견고</div>
          </div>
        </div>
      </div>

      {/* Main Grid: Interactive Strategic Territory Map + Decree Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Territory Matrix Map (2 Cols) */}
        <div className="lg:col-span-2 bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl relative overflow-hidden">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#c8102e] animate-ping" />
                <h3 className="font-serif-kr text-lg font-bold text-white">제국 영토 전략 상황도</h3>
              </div>
              <p className="text-xs text-gray-400 font-serif-kr">
                주요 영토의 경계 상태 및 혈월 기운 반응 모니터링 (클릭시 영토 상세 이동)
              </p>
            </div>
            <span className="text-[10px] font-mono text-[#e9c349] bg-[#201f1f] px-3 py-1 rounded-full border border-[#e9c349]/30">
              REAL-TIME SENSORS ACTIVE
            </span>
          </div>

          {/* Interactive Tactical Map Visual Container */}
          <div className="relative aspect-[16/9] rounded-xl overflow-hidden border border-[#5c403f]/50 bg-black group">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdRU4pC58gaFWWZKEevRAp5KUsSoHoeEcZLyKU91VWQbPp2RV90N3xu_JUcUu1TIYi10D9v0f-ZUMcMt8P082HWFYVcHoRYjBmJFaLU8MYEzx_ffBUMTwoyk_qOWoOiLdDLaiaIeD-g4Lo25IwZL73rn0t4kkAM_pW0UbaGJlVN1cC6mt8lur2jFlnsnB9QKRc2d4NPd4Qbuy852o_Bz--DrEy0i5z49GBvPR27BzhiF1meb3dNz-CdA"
              alt="Strategic Map Matrix"
              className="w-full h-full object-cover filter brightness-50 contrast-125 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-80" />

            {/* Pulsing Interactive Hotspots */}
            {/* North Barrier Hotspot */}
            <button
              onClick={() => onSelectTerritory('t1')}
              className="absolute top-[25%] left-[45%] -translate-x-1/2 -translate-y-1/2 group/pin z-20"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-8 h-8 rounded-full bg-[#c8102e]/60 animate-ping" />
                <div className="w-5 h-5 rounded-full bg-[#c8102e] border-2 border-white text-white flex items-center justify-center font-bold text-[10px] shadow-lg">
                  !
                </div>
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#131313]/90 border border-[#c8102e] px-2 py-1 rounded text-[10px] font-bold text-[#ffdad8] whitespace-nowrap shadow-xl">
                북방 철령관 (위험)
              </div>
            </button>

            {/* Honam Grain Hotspot */}
            <button
              onClick={() => onSelectTerritory('t2')}
              className="absolute top-[70%] left-[30%] -translate-x-1/2 -translate-y-1/2 group/pin z-20"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow-lg" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#131313]/90 border border-emerald-500 px-2 py-1 rounded text-[10px] font-bold text-emerald-300 whitespace-nowrap shadow-xl">
                호남 평야 (양호)
              </div>
            </button>

            {/* Coastal Hotspot */}
            <button
              onClick={() => onSelectTerritory('t3')}
              className="absolute top-[60%] left-[75%] -translate-x-1/2 -translate-y-1/2 group/pin z-20"
            >
              <div className="relative flex items-center justify-center">
                <span className="absolute w-6 h-6 rounded-full bg-[#e9c349]/50 animate-ping" />
                <div className="w-4 h-4 rounded-full bg-[#e9c349] border-2 border-white shadow-lg" />
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#131313]/90 border border-[#e9c349] px-2 py-1 rounded text-[10px] font-bold text-[#e9c349] whitespace-nowrap shadow-xl">
                동해 수영 (주의)
              </div>
            </button>

            {/* Capital Hotspot */}
            <button
              onClick={() => onSelectTerritory('t4')}
              className="absolute top-[45%] left-[40%] -translate-x-1/2 -translate-y-1/2 group/pin z-20"
            >
              <div className="relative flex items-center justify-center">
                <div className="w-5 h-5 rounded-full bg-[#e9c349] border-2 border-red-500 text-black flex items-center justify-center font-bold text-[9px] shadow-lg">
                  ★
                </div>
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 bg-[#131313]/90 border border-[#e9c349] px-2 py-1 rounded text-[10px] font-bold text-[#e9c349] whitespace-nowrap shadow-xl">
                한양 궁궐 (수도)
              </div>
            </button>
          </div>
        </div>

        {/* Recent Decrees Column (1 Col) */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3">
              <h3 className="font-serif-kr text-lg font-bold text-white">최근 황실 칙령</h3>
              <span className="text-[10px] font-mono text-gray-500">ROYAL DECREES</span>
            </div>

            <div className="space-y-3">
              {decrees.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-xl bg-[#201f1f] border transition-all ${
                    item.urgent
                      ? 'border-[#c8102e]/60 bg-[#2a1a1c]'
                      : 'border-[#2a2a2a] hover:border-[#e9c349]/40'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs font-bold text-white">
                    <span className="font-serif-kr">{item.title}</span>
                    <span className="text-[10px] font-mono text-gray-400">{item.date}</span>
                  </div>
                  <p className="text-[11px] text-gray-300 font-serif-kr mt-1 leading-snug">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={onOpenCouncilModal}
            className="w-full py-2.5 rounded-xl bg-[#2a2a2a] hover:bg-[#353534] border border-[#5c403f] text-xs font-bold text-[#ffdad8] flex items-center justify-center space-x-2 transition-colors mt-4"
          >
            <span>새 칙령 발포하기</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>

      {/* Analytics Row: Resource Allocation Ring & Sentiment Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Resource Allocation */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-kr text-base font-bold text-white">재정 및 자원 분배율</h3>
            <span className="text-xs font-mono text-[#e9c349]">효율 82%</span>
          </div>

          <div className="flex items-center justify-center py-4">
            {/* SVG Donut Chart */}
            <div className="relative w-44 h-44 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                <path
                  className="text-[#2a2a2a]"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* Red Military Segment 45% */}
                <path
                  className="text-[#c8102e]"
                  strokeDasharray="45, 100"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
                {/* Gold Grain Segment 35% */}
                <path
                  className="text-[#e9c349]"
                  strokeDasharray="35, 100"
                  strokeDashoffset="-45"
                  strokeWidth="3.8"
                  stroke="currentColor"
                  fill="none"
                  d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-bold font-mono text-white">842.5k</span>
                <span className="text-[10px] text-gray-400 font-serif-kr">총 예산 (냥)</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-xs font-serif-kr pt-2">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#c8102e]" />
              <span className="text-gray-300">국방비 및 무기 (45%)</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-[#e9c349]" />
              <span className="text-gray-300">군량미 및 휼구미 (35%)</span>
            </div>
          </div>
        </div>

        {/* Public Sentiment Chart */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-kr text-base font-bold text-white">연도별 백성 민심 추이 (424~428년)</h3>
            <span className="text-xs font-mono text-emerald-400">+8.5% 상향</span>
          </div>

          <div className="h-44 flex items-end justify-between gap-3 pt-6 px-4">
            {[
              { year: '424년', value: 55, color: 'bg-gray-600' },
              { year: '425년', value: 62, color: 'bg-gray-500' },
              { year: '426년', value: 48, color: 'bg-[#c8102e]' },
              { year: '427년', value: 74, color: 'bg-[#e9c349]' },
              { year: '428년', value: 88, color: 'bg-emerald-500' },
            ].map((bar, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="text-[10px] font-mono text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {bar.value}%
                </span>
                <div className="w-full bg-[#201f1f] rounded-t-lg h-32 flex items-end overflow-hidden p-1">
                  <div
                    style={{ height: `${bar.value}%` }}
                    className={`w-full ${bar.color} rounded-t transition-all duration-500 group-hover:brightness-125`}
                  />
                </div>
                <span className="text-[10px] font-serif-kr text-gray-400">{bar.year}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
