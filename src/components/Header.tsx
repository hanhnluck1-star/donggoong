import React, { useState } from 'react';
import { Menu, Search, Bell, AlertCircle, CheckCircle, ShieldAlert } from 'lucide-react';

interface HeaderProps {
  onOpenMobileMenu: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onOpenCouncilModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenMobileMenu,
  searchQuery,
  onSearchChange,
  onOpenCouncilModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, title: '북방 철령관 정찰 보고', time: '10분 전', type: 'warning', desc: '붉은 안개 관측, 정체불명의 비명소리 감지' },
    { id: 2, title: '비상 군량미 수송 완료', time: '1시간 전', type: 'success', desc: '호남 평야 세곡 2,000석 황실 창고 입고' },
    { id: 3, title: '혈월 사수령 발령 준비', time: '3시간 전', type: 'alert', desc: '오늘 밤 9시 붉은 달 극대기 예상' },
  ];

  return (
    <header className="sticky top-0 z-30 h-16 bg-[#1c1b1b]/90 backdrop-blur-md border-b border-[#2a2a2a] px-4 lg:px-8 flex items-center justify-between">
      {/* Left Search & Mobile Toggle */}
      <div className="flex items-center space-x-4 flex-1 max-w-xl">
        <button
          onClick={onOpenMobileMenu}
          className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-[#2a2a2a] lg:hidden"
        >
          <Menu size={20} />
        </button>

        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={16} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="제국 기록, 영토, 자원, 칙령 검색..."
            className="w-full bg-[#131313] border border-[#2a2a2a] rounded-full pl-9 pr-4 py-1.5 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#c8102e] transition-colors"
          />
        </div>
      </div>

      {/* Right User & Actions */}
      <div className="flex items-center space-x-3">
        {/* Convene Royal Council Button */}
        <button
          onClick={onOpenCouncilModal}
          className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-[#c8102e]/20 border border-[#c8102e]/50 hover:bg-[#c8102e]/40 text-[#ffdad8] text-xs font-bold transition-all shadow-sm"
        >
          <ShieldAlert size={14} className="text-[#c8102e]" />
          <span>어전 회의 소집</span>
        </button>

        {/* Notifications Button */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-full text-gray-400 hover:text-white hover:bg-[#2a2a2a] transition-colors"
          >
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#c8102e] animate-ping" />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#c8102e]" />
          </button>

          {/* Notification Drawer Popup */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-[#1c1b1b] border border-[#5c403f]/60 rounded-xl shadow-2xl z-50 p-3 space-y-2 text-xs">
              <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-2 font-bold text-white font-serif-kr">
                <span>황실 비상 통보</span>
                <span className="text-[10px] text-[#e9c349] font-mono">3건의 미확인 보고</span>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {notifications.map((item) => (
                  <div key={item.id} className="p-2 bg-[#201f1f] rounded-lg border border-[#2a2a2a] hover:border-[#c8102e]/40 transition-colors">
                    <div className="flex items-center justify-between text-white font-bold">
                      <div className="flex items-center space-x-1.5">
                        {item.type === 'alert' && <AlertCircle size={14} className="text-[#c8102e]" />}
                        {item.type === 'warning' && <AlertCircle size={14} className="text-[#e9c349]" />}
                        {item.type === 'success' && <CheckCircle size={14} className="text-emerald-400" />}
                        <span>{item.title}</span>
                      </div>
                      <span className="text-[10px] text-gray-500">{item.time}</span>
                    </div>
                    <p className="text-gray-400 mt-1 text-[11px] leading-snug">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="flex items-center space-x-2.5 pl-2 border-l border-[#2a2a2a]">
          <img
            src="https://lh3.googleusercontent.com/aida/AP1WRLvarGxI8RQp4FOVYtc0W0WqqPW1qR_dnatHrtMHiIc72FOmoXnk_G7YcSbckDHphK-Z-hUFaOG1TSnvYTBmIA2g9sGP1vBBFmeGtiLRHzTxaMOCEZ9AxeMhA_Z2Rlc6BGLzOxDl50P-TFtNz_oUVvSRGhGuqRIT1mIpxQqi_uM-PwZxYlK5HEa-QbKwmPZBaEyZCdIvyWXIzqVIDDgwalRKRfiXaCvjUgt64ILjPhI_iSR9qxcnHFiNWgQSfRXEVKs3W-cSAfCu1hA"
            alt="Overseer Avatar"
            className="w-8 h-8 rounded-full border border-[#e9c349]/50 object-cover"
          />
          <div className="hidden sm:block text-left">
            <div className="text-xs font-bold text-white font-serif-kr">아몬 라 대감</div>
            <div className="text-[10px] font-mono text-[#e9c349]">Imperial Overseer</div>
          </div>
        </div>
      </div>
    </header>
  );
};
