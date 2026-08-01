import React from 'react';
import { DashboardTab } from '../types';
import { LayoutDashboard, Coins, MapPin, Shield, Settings, Tv, Moon } from 'lucide-react';

interface SidebarProps {
  currentTab: DashboardTab;
  onTabChange: (tab: DashboardTab) => void;
  onSwitchToLanding: () => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onTabChange,
  onSwitchToLanding,
  isOpenMobile,
  onCloseMobile,
}) => {
  const navItems: { id: DashboardTab; label: string; english: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: '개요', english: 'OVERVIEW', icon: <LayoutDashboard size={18} /> },
    { id: 'resources', label: '자원', english: 'RESOURCES', icon: <Coins size={18} /> },
    { id: 'territory', label: '영토', english: 'TERRITORY', icon: <MapPin size={18} /> },
    { id: 'army', label: '군사', english: 'ARMY', icon: <Shield size={18} /> },
    { id: 'settings', label: '설정', english: 'SETTINGS', icon: <Settings size={18} /> },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div 
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-64 bg-[#1c1b1b] border-r border-[#2a2a2a] flex flex-col justify-between transition-transform duration-300 ease-in-out
        ${isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        {/* Top Header Logo */}
        <div>
          <div className="p-6 border-b border-[#2a2a2a] flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#93000a] to-[#c8102e] flex items-center justify-center text-white shadow-lg shadow-red-950/60 ring-1 ring-[#ffb3b1]/30">
                <Moon size={20} className="fill-current text-[#ffdad8]" />
              </div>
              <div>
                <h1 className="font-serif-kr text-lg font-bold text-[#ffdad8] tracking-wider leading-none">동궁 (東宮)</h1>
                <p className="text-[10px] font-mono text-[#e9c349] tracking-widest mt-1 uppercase">The Blood Moon Palace</p>
              </div>
            </div>
          </div>

          {/* Nav List */}
          <nav className="p-3 space-y-1 mt-2">
            <div className="px-3 py-2 text-[10px] font-mono text-gray-500 uppercase tracking-widest">
              통치 시각화 대시보드
            </div>
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    onCloseMobile();
                  }}
                  className={`
                    w-full flex items-center justify-between px-3.5 py-3 rounded-lg text-xs font-medium transition-all group relative
                    ${isActive 
                      ? 'bg-[#2a2a2a] text-[#ffdad8] font-bold border-l-4 border-[#c8102e] shadow-md' 
                      : 'text-gray-400 hover:text-white hover:bg-[#201f1f]'}
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <span className={isActive ? 'text-[#c8102e]' : 'text-gray-400 group-hover:text-gray-200'}>
                      {item.icon}
                    </span>
                    <span className="font-serif-kr">{item.label}</span>
                  </div>
                  <span className={`text-[10px] font-mono uppercase tracking-wider ${isActive ? 'text-[#e9c349]' : 'text-gray-600'}`}>
                    {item.english}
                  </span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom OTT Switch CTA */}
        <div className="p-4 border-t border-[#2a2a2a] bg-[#131313]/50">
          <button
            onClick={() => {
              onSwitchToLanding();
              onCloseMobile();
            }}
            className="w-full py-2.5 px-3 rounded-lg bg-gradient-to-r from-[#93000a] to-[#c8102e] hover:from-[#a00c24] hover:to-[#e01438] text-white text-xs font-bold flex items-center justify-center space-x-2 transition-all shadow-md group"
          >
            <Tv size={16} className="text-[#ffdad8] group-hover:scale-110 transition-transform" />
            <span>넷플릭스 예고 페이지</span>
          </button>
          <div className="text-[10px] text-gray-500 text-center mt-2 font-mono">
            DYNASTY YEAR 428 • Imperial Overseer
          </div>
        </div>
      </aside>
    </>
  );
};
