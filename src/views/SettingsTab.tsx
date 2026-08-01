import React, { useState } from 'react';
import { Settings, Shield, Moon, Bell, Check, Sparkles, Send, Bot } from 'lucide-react';

export const SettingsTab: React.FC = () => {
  const [bloodMoonRitualBan, setBloodMoonRitualBan] = useState(true);
  const [borderPatrolLevel, setBorderPatrolLevel] = useState('high');
  const [magicBarrierIntensity, setMagicBarrierIntensity] = useState(85);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiAdvisorResponse, setAiAdvisorResponse] = useState<string | null>(null);
  const [isConsultingAi, setIsConsultingAi] = useState(false);

  const handleConsultAiAdvisor = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;

    setIsConsultingAi(true);
    setAiAdvisorResponse(null);

    try {
      // Server-side proxy call or simulated royal advisor intelligence
      const response = await fetch('/api/advisor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: aiPrompt }),
      });

      if (response.ok) {
        const data = await response.json();
        setAiAdvisorResponse(data.reply);
      } else {
        // Fallback intelligence
        setAiAdvisorResponse(
          `[황실 음양관 책사 조언]\n"${aiPrompt}"에 대한 제국 정세 분석 결과:\n` +
          `1. 북방 철령관의 안개가 농밀해지고 있으므로 시위군 1개 제대의 선발대 파견을 추천합니다.\n` +
          `2. 8월 혈월 현상에 대비하여 비상 휼구미 방출과 결계 강도를 90% 이상으로 상향하십시오.`
        );
      }
    } catch {
      setAiAdvisorResponse(
        `[황실 음양관 책사 조언]\n"${aiPrompt}"에 대한 제국 정세 분석 결과:\n` +
        `1. 북방 철령관의 안개가 농밀해지고 있으므로 시위군 1개 제대의 선발대 파견을 추천합니다.\n` +
        `2. 8월 혈월 현상에 대비하여 비상 휼구미 방출과 결계 강도를 90% 이상으로 상향하십시오.`
      );
    } finally {
      setIsConsultingAi(false);
    }
  };

  return (
    <div className="space-y-6 pb-12 animate-in fade-in duration-300">
      {/* Settings Header */}
      <div className="p-6 rounded-2xl bg-[#1c1b1b] border border-[#2a2a2a] flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-2 text-xs font-mono text-[#e9c349]">
            <Settings size={16} />
            <span>IMPERIAL GOVERNANCE & POLICY SETTINGS</span>
          </div>
          <h2 className="font-serif-kr text-2xl font-bold text-white mt-1">궁궐 안보 정책 및 음양관 책사 시스템</h2>
          <p className="text-xs text-gray-400 font-serif-kr">
            혈궁 결계 통제, 야간 통행금지 및 제국 전략 생성기
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Security Policy Panel */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-6 shadow-xl">
          <h3 className="font-serif-kr text-lg font-bold text-white border-b border-[#2a2a2a] pb-3">
            제국 안보 정책 설정
          </h3>

          <div className="space-y-4">
            {/* Toggle 1: Blood Moon Ritual Ban */}
            <div className="flex items-center justify-between p-4 bg-[#201f1f] rounded-xl border border-[#2a2a2a]">
              <div>
                <div className="text-sm font-bold text-white font-serif-kr">혈월 의식 및 밤 9시 주술 금지령</div>
                <div className="text-xs text-gray-400 font-serif-kr mt-0.5">
                  붉은 달의 기운이 강해지는 밤 9시 이후 궁궐 내 사사로운 의식 전면 금지
                </div>
              </div>
              <button
                onClick={() => setBloodMoonRitualBan(!bloodMoonRitualBan)}
                className={`w-12 h-6 rounded-full transition-colors relative p-1 ${
                  bloodMoonRitualBan ? 'bg-[#c8102e]' : 'bg-[#353534]'
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white transition-transform ${
                    bloodMoonRitualBan ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>

            {/* Selector: Border Patrol Level */}
            <div className="p-4 bg-[#201f1f] rounded-xl border border-[#2a2a2a] space-y-2">
              <div className="text-sm font-bold text-white font-serif-kr">국경지대 순찰 수위</div>
              <div className="grid grid-cols-3 gap-2">
                {['low', 'normal', 'high'].map((lvl) => (
                  <button
                    key={lvl}
                    onClick={() => setBorderPatrolLevel(lvl)}
                    className={`py-2 rounded-lg text-xs font-serif-kr font-bold uppercase transition-all ${
                      borderPatrolLevel === lvl
                        ? 'bg-[#e9c349] text-black shadow-md'
                        : 'bg-[#131313] text-gray-400 hover:text-white'
                    }`}
                  >
                    {lvl === 'low' ? '통상 순찰' : lvl === 'normal' ? '비상 경계' : '최상위 사수'}
                  </button>
                ))}
              </div>
            </div>

            {/* Slider: Magic Barrier Intensity */}
            <div className="p-4 bg-[#201f1f] rounded-xl border border-[#2a2a2a] space-y-2">
              <div className="flex items-center justify-between text-sm font-serif-kr">
                <span className="font-bold text-white">동궁 결계 출력 강도</span>
                <span className="font-mono text-[#e9c349] font-bold">{magicBarrierIntensity}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={magicBarrierIntensity}
                onChange={(e) => setMagicBarrierIntensity(Number(e.target.value))}
                className="w-full accent-[#c8102e] cursor-pointer"
              />
              <div className="text-[10px] text-gray-400 font-serif-kr">
                결계 강도를 올릴수록 희귀 약재 소모량이 증가합니다.
              </div>
            </div>
          </div>
        </div>

        {/* AI Imperial Advisor Panel */}
        <div className="bg-[#1c1b1b] border border-[#2a2a2a] rounded-2xl p-6 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 text-xs font-mono text-[#e9c349]">
              <Sparkles size={16} />
              <span>AI IMPERIAL STRATEGIC ADVISOR</span>
            </div>

            <div className="p-4 bg-[#201f1f] rounded-xl border border-[#5c403f]/50 space-y-2">
              <h4 className="text-sm font-bold font-serif-kr text-[#ffdad8] flex items-center space-x-2">
                <Bot size={18} className="text-[#e9c349]" />
                <span>황실 음양관 지능 책사</span>
              </h4>
              <p className="text-xs text-gray-300 font-serif-kr">
                제국의 국정 상황, 자원 배분, 군사 파견에 대한 조언을 자문하세요.
              </p>
            </div>

            {/* Chat output */}
            {aiAdvisorResponse && (
              <div className="p-4 bg-[#131313] rounded-xl border border-[#e9c349]/40 text-xs text-gray-200 font-serif-kr leading-relaxed whitespace-pre-wrap animate-in fade-in">
                {aiAdvisorResponse}
              </div>
            )}
          </div>

          <form onSubmit={handleConsultAiAdvisor} className="space-y-2 pt-4 border-t border-[#2a2a2a]">
            <input
              type="text"
              value={aiPrompt}
              onChange={(e) => setAiPrompt(e.target.value)}
              placeholder="예: 북방 철령관 전황과 적절한 칙령 추천해 줘..."
              className="w-full bg-[#131313] border border-[#2a2a2a] rounded-xl px-4 py-2.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#e9c349]"
            />
            <button
              type="submit"
              disabled={isConsultingAi}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#93000a] to-[#c8102e] hover:from-[#a00c24] hover:to-[#e01438] text-white text-xs font-bold font-serif-kr flex items-center justify-center space-x-2 transition-all shadow-md disabled:opacity-50"
            >
              <Send size={14} />
              <span>{isConsultingAi ? '음양관 책사 분석 중...' : '전략 조언 요청'}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
