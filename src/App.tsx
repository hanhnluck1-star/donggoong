import React, { useState } from 'react';
import { ActiveView, ArmyUnit, DashboardTab, DecreesItem } from './types';
import {
  DRAMA_CHARACTERS,
  INITIAL_ARMY_UNITS,
  INITIAL_DECREES,
  INITIAL_RESOURCES,
  INITIAL_TERRITORIES,
} from './data/mockData';
import { LandingView } from './views/LandingView';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Modal } from './components/Modal';
import { OverviewTab } from './views/OverviewTab';
import { ResourcesTab } from './views/ResourcesTab';
import { ArmyTab } from './views/ArmyTab';
import { TerritoryTab } from './views/TerritoryTab';
import { SettingsTab } from './views/SettingsTab';
import { Tv, Shield, Moon } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<ActiveView>('landing');
  const [currentTab, setCurrentTab] = useState<DashboardTab>('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // State Collections
  const [decrees, setDecrees] = useState<DecreesItem[]>(INITIAL_DECREES);
  const [resources, setResources] = useState(INITIAL_RESOURCES);
  const [armyUnits, setArmyUnits] = useState<ArmyUnit[]>(INITIAL_ARMY_UNITS);
  const [territories, setTerritories] = useState(INITIAL_TERRITORIES);
  const [selectedTerritoryId, setSelectedTerritoryId] = useState<string>('t1');

  // Modal State
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    type: 'video' | 'council' | 'deploy' | 'report' | 'general';
    title: string;
    data?: any;
  }>({
    isOpen: false,
    type: 'general',
    title: '',
  });

  // Modal Action Handlers
  const openVideoModal = () => {
    setModalState({
      isOpen: true,
      type: 'video',
      title: '동궁 (東宮) - 공식 메인 예고편',
    });
  };

  const openCouncilModal = () => {
    setModalState({
      isOpen: true,
      type: 'council',
      title: '황실 어전 회의 소집',
    });
  };

  const openReportModal = () => {
    setModalState({
      isOpen: true,
      type: 'report',
      title: '제국 국정 통합 보고서',
    });
  };

  const openDeployModal = (unit: ArmyUnit) => {
    setModalState({
      isOpen: true,
      type: 'deploy',
      title: `${unit.name} 파견 칙령`,
      data: unit,
    });
  };

  const closeModal = () => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleModalAction = (actionName: string, payload?: any) => {
    if (actionName === 'council_issue') {
      const newDecree: DecreesItem = {
        id: `d_${Date.now()}`,
        date: 'Today',
        title: `어전 회의 결정: ${payload}`,
        summary: `황관의 어전 회의 결의에 따라 "${payload}" 칙령이 즉시 영토에 선포되었습니다.`,
        urgent: true,
      };
      setDecrees([newDecree, ...decrees]);
      alert(`칙령이 발포되었습니다: ${payload}`);
    } else if (actionName === 'deploy_troops') {
      alert(`${payload.name} 병력 ${payload.strength.toLocaleString()}명의 파견 칙령이 발포되었습니다.`);
    } else if (actionName === 'export_report') {
      alert('제국 통치 보고서가 다운로드되었습니다.');
    }
  };

  const handleSelectTerritory = (id: string) => {
    setSelectedTerritoryId(id);
    setCurrentTab('territory');
  };

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] font-sans antialiased selection:bg-[#c8102e] selection:text-white">
      {/* Top Universal Mode Switch Bar */}
      <div className="bg-[#1c1b1b] border-b border-[#2a2a2a] px-4 py-1.5 flex items-center justify-between text-xs">
        <div className="flex items-center space-x-2">
          <Moon size={14} className="text-[#c8102e]" />
          <span className="font-serif-kr text-[#ffdad8] font-bold">동궁: The Blood Moon Palace</span>
          <span className="text-gray-500 hidden sm:inline">• 넷플릭스 공식 웹사이트 & 통치 대시보드</span>
        </div>

        <div className="flex items-center space-x-1 p-0.5 bg-[#131313] rounded-full border border-[#2a2a2a]">
          <button
            onClick={() => setActiveView('landing')}
            className={`px-3 py-1 rounded-full text-[11px] font-serif-kr transition-all flex items-center space-x-1.5 ${
              activeView === 'landing'
                ? 'bg-[#c8102e] text-white font-bold shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Tv size={12} />
            <span>OTT 예고 홈</span>
          </button>
          <button
            onClick={() => setActiveView('dashboard')}
            className={`px-3 py-1 rounded-full text-[11px] font-serif-kr transition-all flex items-center space-x-1.5 ${
              activeView === 'dashboard'
                ? 'bg-[#c8102e] text-white font-bold shadow-md'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <Shield size={12} />
            <span>통치 대시보드</span>
          </button>
        </div>
      </div>

      {/* Main View Router */}
      {activeView === 'landing' ? (
        <LandingView
          characters={DRAMA_CHARACTERS}
          onOpenVideoModal={openVideoModal}
          onSwitchToDashboard={() => setActiveView('dashboard')}
        />
      ) : (
        <div className="min-h-screen flex bg-[#131313]">
          {/* Dashboard Sidebar */}
          <Sidebar
            currentTab={currentTab}
            onTabChange={setCurrentTab}
            onSwitchToLanding={() => setActiveView('landing')}
            isOpenMobile={isMobileMenuOpen}
            onCloseMobile={() => setIsMobileMenuOpen(false)}
          />

          {/* Main Dashboard Content Area */}
          <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
            <Header
              onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onOpenCouncilModal={openCouncilModal}
            />

            <main className="flex-1 p-4 md:p-8 max-w-7xl w-full mx-auto">
              {currentTab === 'overview' && (
                <OverviewTab
                  decrees={decrees}
                  onOpenCouncilModal={openCouncilModal}
                  onOpenReportModal={openReportModal}
                  onSelectTerritory={handleSelectTerritory}
                />
              )}

              {currentTab === 'resources' && (
                <ResourcesTab
                  resources={resources}
                  onOpenReportModal={openReportModal}
                />
              )}

              {currentTab === 'army' && (
                <ArmyTab
                  armyUnits={armyUnits}
                  onDeployUnit={openDeployModal}
                />
              )}

              {currentTab === 'territory' && (
                <TerritoryTab
                  territories={territories}
                  selectedTerritoryId={selectedTerritoryId}
                  onSelectTerritory={setSelectedTerritoryId}
                />
              )}

              {currentTab === 'settings' && <SettingsTab />}
            </main>
          </div>
        </div>
      )}

      {/* Reusable Universal Modal */}
      <Modal
        isOpen={modalState.isOpen}
        onClose={closeModal}
        type={modalState.type}
        title={modalState.title}
        data={modalState.data}
        onAction={handleModalAction}
      />
    </div>
  );
}
