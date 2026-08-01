import React from 'react';
import { X, Play, ShieldAlert, Sparkles, AlertTriangle, Send } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type?: 'video' | 'council' | 'deploy' | 'report' | 'general';
  data?: any;
  onAction?: (actionName: string, payload?: any) => void;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  type = 'general',
  data,
  onAction,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-3xl overflow-hidden rounded-xl bg-[#1c1b1b] border border-[#5c403f]/50 shadow-2xl text-[#e5e2e1]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Border */}
        <div className="h-1 bg-gradient-to-r from-[#c8102e] via-[#e9c349] to-[#c8102e]" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#2a2a2a] bg-[#201f1f]">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-outlined text-[#c8102e]">military_tech</span>
            <h3 className="font-serif-kr text-lg md:text-xl font-bold tracking-wide text-[#ffdad8]">{title}</h3>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-white hover:bg-[#353534] transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 max-h-[80vh] overflow-y-auto space-y-4">
          {type === 'video' && (
            <div className="space-y-4">
              <div className="relative aspect-video rounded-lg overflow-hidden bg-black border border-[#5c403f]/40 group flex items-center justify-center">
                <img 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB7Nmtqd-yh2sZXE1FZugUiErKNRwcLAXCVR5O3G4z_1nbrzZKOp2ytROr7j6it3944pufnMxNvYMpAsbcnDKjSJInULTwLS_fq2iKm5G1ASa-RjqLDnpbKpUBmLi9tMtTlkVVZJCmokIwA4rrNnSDzD5ARfEr5eDFPfi4rX5En9SrwKMy081J2rklXFfMqpDzaRAAtQ0g2owFvg0_x_LIX0yXL9J2CuwYfi-nfpPPSLGM2_a_miZGTA" 
                  alt="Video Thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity"
                />
                <div className="relative z-10 flex flex-col items-center space-y-3">
                  <div className="w-16 h-16 rounded-full bg-[#c8102e]/90 text-white flex items-center justify-center shadow-lg shadow-red-900/50 cursor-pointer hover:scale-105 transition-transform">
                    <Play size={32} className="ml-1 fill-current" />
                  </div>
                  <span className="text-xs font-mono uppercase text-gray-300 tracking-widest bg-black/70 px-3 py-1 rounded-full border border-red-500/30">
                    [공식 티저] 붉은 달의 징조 - 4K UHD
                  </span>
                </div>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed font-serif-kr">
                조선 건국 이래 가장 짙은 혈월이 떠오르는 밤. 왕세자 이선과 황실 근위대는 궁궐 지하 깊은 곳에 봉인되었던 비밀 결계가 풀리는 순간을 맞이한다.
              </p>
            </div>
          )}

          {type === 'council' && (
            <div className="space-y-4">
              <div className="bg-[#2a2a2a]/60 p-4 rounded-lg border border-[#e9c349]/30 flex items-start space-x-3">
                <Sparkles className="text-[#e9c349] shrink-0 mt-1" size={20} />
                <div>
                  <h4 className="font-bold text-[#e9c349]">어전 회의 긴급 소집</h4>
                  <p className="text-xs text-gray-300 mt-1">
                    삼정승 및 육조 판서와 군부 대신들을 어전에 소집하여 혈월 경보 발령 및 민생 안정을 논의합니다.
                  </p>
                </div>
              </div>
              
              <div className="space-y-3">
                <label className="text-xs font-mono text-gray-400 block">안건 선택</label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <button 
                    onClick={() => {
                      onAction?.('council_issue', '국방비 증액 및 경계 강화');
                      onClose();
                    }}
                    className="p-3 text-left rounded-lg bg-[#201f1f] border border-[#5c403f] hover:border-[#c8102e] hover:bg-[#2a2a2a] transition-all"
                  >
                    <div className="text-sm font-bold text-white">1. 국방비 증액 및 성벽 재보수</div>
                    <div className="text-xs text-gray-400 mt-1">국고 50,000냥 지출, 군사 사기 +15%</div>
                  </button>
                  <button 
                    onClick={() => {
                      onAction?.('council_issue', '비상 휼구미 방출');
                      onClose();
                    }}
                    className="p-3 text-left rounded-lg bg-[#201f1f] border border-[#5c403f] hover:border-[#e9c349] hover:bg-[#2a2a2a] transition-all"
                  >
                    <div className="text-sm font-bold text-white">2. 비상 휼구미 방출</div>
                    <div className="text-xs text-gray-400 mt-1">군량미 30,000석 방출, 백성 민심 +20%</div>
                  </button>
                </div>
              </div>
            </div>
          )}

          {type === 'deploy' && data && (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 p-3 bg-[#201f1f] rounded-lg border border-[#c8102e]/40">
                <ShieldAlert className="text-[#c8102e]" size={24} />
                <div>
                  <div className="font-bold text-[#ffdad8]">{data.name} 작전 지역 파견</div>
                  <div className="text-xs text-gray-400">현재 보유 병력: {data.strength.toLocaleString()}명</div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-400 block">목적지 선택</label>
                <select className="w-full bg-[#131313] border border-[#5c403f] rounded-md p-2 text-sm text-white focus:outline-none focus:border-[#c8102e]">
                  <option value="border">북방 철령관 (긴급 위험)</option>
                  <option value="coastal">동해 수영 (해안 경계)</option>
                  <option value="capital">한양 성벽 외곽 (시위 강화)</option>
                </select>
              </div>

              <button 
                onClick={() => {
                  onAction?.('deploy_troops', data);
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-[#c8102e] hover:bg-[#a00c24] text-white font-bold text-sm flex items-center justify-center space-x-2 transition-colors shadow-lg shadow-red-950/50"
              >
                <Send size={16} />
                <span>파견 칙령 발포</span>
              </button>
            </div>
          )}

          {type === 'report' && (
            <div className="space-y-4">
              <div className="p-4 bg-[#201f1f] rounded-lg border border-[#5c403f] text-center space-y-2">
                <AlertTriangle className="mx-auto text-[#e9c349]" size={32} />
                <h4 className="font-serif-kr text-lg font-bold text-[#ffdad8]">428년 제국 통합 통치 보고서</h4>
                <p className="text-xs text-gray-400">
                  현재 영토 안정도 74%, 황실 자원 비축율 84%, 군대 종합 사기 최상위 상태입니다.
                </p>
              </div>

              <button 
                onClick={() => {
                  onAction?.('export_report');
                  onClose();
                }}
                className="w-full py-2.5 rounded-lg bg-[#e9c349] hover:bg-[#cba432] text-black font-bold text-sm transition-colors shadow-md"
              >
                CSV 및 PDF 양식 다운로드 완료
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="flex justify-end px-6 py-3 border-t border-[#2a2a2a] bg-[#201f1f]/80">
          <button 
            onClick={onClose}
            className="px-4 py-1.5 rounded-md text-xs font-bold text-gray-300 hover:text-white hover:bg-[#353534] transition-colors"
          >
            닫기
          </button>
        </div>
      </div>
    </div>
  );
};
