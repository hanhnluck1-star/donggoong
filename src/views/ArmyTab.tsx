import React from 'react';
import { ArmyUnit } from '../types';
import { Shield, Flame, Send, Award, Users, CheckCircle, Crosshair, ArrowRight } from 'lucide-react';

interface ArmyTabProps {
  armyUnits: ArmyUnit[];
  onDeployUnit: (unit: ArmyUnit) => void;
}

export const ArmyTab: React.FC<ArmyTabProps> = ({
  armyUnits,
  onDeployUnit,
}) => {
  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Top Military Banner */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-[#201f1f] via-[#2a1a1c] to-[#1c1b1b] border border-[#5c403f]/60 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center space-x-2 text-xs font-mono text-[#c8102e] tracking-widest uppercase bg-black/60 px-3 py-1 rounded-full border border-[#c8102e]/30">
              <Shield size={14} />
              <span>IMPERIAL ARMED FORCES COMMAND</span>
            </div>
            <h2 className="font-serif-kr text-2xl md:text-3xl font-bold text-white">황실 수비대 총사령부</h2>
            <p className="text-xs text-gray-300 font-serif-kr">
              총 4개 정예 연대 12,480명 상시 대기 중 • 붉은 달 기운에 대비한 결계 파수 태세 완료
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-xs font-mono text-gray-400">전투 준비도</div>
              <div className="text-xl font-bold font-mono text-[#e9c349]">100% READY</div>
            </div>
          </div>
        </div>

        {/* Top Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-[#353534]/60">
          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] flex items-center space-x-3">
            <Users size={24} className="text-[#c8102e]" />
            <div>
              <div className="text-xs font-serif-kr text-gray-400">총 억류 가능 병력</div>
              <div className="text-lg font-bold font-mono text-white">12,480명</div>
            </div>
          </div>

          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] flex items-center space-x-3">
            <Flame size={24} className="text-[#e9c349]" />
            <div>
              <div className="text-xs font-serif-kr text-gray-400">군대 종합 사기</div>
              <div className="text-lg font-bold font-mono text-[#e9c349]">절정 (HIGH)</div>
            </div>
          </div>

          <div className="p-3 bg-[#131313]/60 rounded-xl border border-[#2a2a2a] flex items-center space-x-3">
            <Award size={24} className="text-emerald-400" />
            <div>
              <div className="text-xs font-serif-kr text-gray-400">성벽 방어 지수</div>
              <div className="text-lg font-bold font-mono text-white">난공불락 (98%)</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Army Units Table + Grand Marshal Tactical Advice */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Units List (2 Cols) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-serif-kr text-lg font-bold text-white">황실 수비대 연대 편성</h3>
            <span className="text-xs font-mono text-[#e9c349]">4 UNITS ACTIVE</span>
          </div>

          <div className="space-y-3">
            {armyUnits.map((unit) => (
              <div
                key={unit.id}
                className={`p-5 rounded-2xl bg-[#1c1b1b] border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  unit.isElite
                    ? 'border-[#e9c349]/60 bg-[#22201b]'
                    : 'border-[#2a2a2a] hover:border-[#c8102e]/40'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <span className="font-serif-kr text-lg font-bold text-white">{unit.name}</span>
                    {unit.isElite && (
                      <span className="text-[10px] font-mono text-[#e9c349] bg-[#e9c349]/20 px-2 py-0.5 rounded-full border border-[#e9c349]/40">
                        ELITE GUARD
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-400 font-mono">{unit.englishTitle}</div>
                  <div className="text-xs text-gray-300 font-serif-kr">
                    소속 / 주둔지: <span className="text-white font-bold">{unit.unitLocation}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-6">
                  <div className="text-right space-y-1">
                    <div className="text-lg font-bold font-mono text-[#ffdad8]">
                      {unit.strength.toLocaleString()}명
                    </div>
                    <div className="text-[10px] font-mono text-emerald-400">
                      사기: {unit.moraleText} • {unit.trainingText}
                    </div>
                  </div>

                  <button
                    onClick={() => onDeployUnit(unit)}
                    className="px-4 py-2 rounded-xl bg-[#c8102e] hover:bg-[#a00c24] text-white text-xs font-bold font-serif-kr flex items-center space-x-1.5 transition-all shadow-md shrink-0"
                  >
                    <Send size={14} />
                    <span>파견 (DEPLOY)</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Grand Marshal Tactical Panel (1 Col) */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-[#e9c349]">
              <Crosshair size={16} />
              <span>COMMANDER ADVISORY</span>
            </div>

            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-[#5c403f]/50">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCO8IZtbcOL4pENkN_GdWBIjF0EXxvR9_apgCHjQQd7xcvc9l98gkbbQLwPdYi4dcrZgWgolnlM_qy-YADE4nnGU9IF7Rb5W7MrKUzxChExiQv8pQm2QMcPbsl6DPpXNwi2Q5ZOeWpJmipYRhOjG3Xkf3yv3IkMdBfLr8nMMGRh7wPJGyRil6pyihTMBfcAB_YR-iqTtauqwi_YswCLCM9hhcFYNe-L2Xsl5KDEFzx5KvGV2R9aONqRUw"
                alt="Grand Marshal Kim Mu-seok"
                className="w-full h-full object-cover filter brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-3 left-3 right-3 text-white">
                <div className="text-sm font-bold font-serif-kr">총사령관 김무석 장군</div>
                <div className="text-[10px] font-mono text-[#e9c349]">Grand Marshal of the Imperial Guard</div>
              </div>
            </div>

            <div className="p-3 bg-[#201f1f] rounded-xl border-l-4 border-[#c8102e] space-y-1">
              <p className="text-xs text-gray-300 font-serif-kr italic leading-relaxed">
                "사기가 높은 병사들의 눈에 저 달의 핏빛이 서려 있소. 북방 철령관의 안개가 심상치 않으니 시위군 1개 제대를 선발대로 파견하는 것을 권고합니다."
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
              <div className="p-2 bg-[#201f1f] rounded-lg border border-[#2a2a2a] text-center">
                <span className="text-gray-400 block text-[10px]">전술 지휘 등급</span>
                <span className="text-[#e9c349] font-bold text-sm">A+ (MASTER)</span>
              </div>
              <div className="p-2 bg-[#201f1f] rounded-lg border border-[#2a2a2a] text-center">
                <span className="text-gray-400 block text-[10px]">신뢰도</span>
                <span className="text-emerald-400 font-bold text-sm">98% (ABSOLUTE)</span>
              </div>
            </div>
          </div>

          <div className="pt-2">
            <div className="p-3 bg-[#131313] rounded-xl border border-[#2a2a2a] text-xs font-serif-kr text-gray-400 text-center">
              주요 전술 배치 명령은 어전 회의 승인 후 즉시 실행됩니다.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
