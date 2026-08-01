import React, { useState } from 'react';
import { DramaCharacter } from '../types';
import { Play, Volume2, VolumeX, Shield, Sparkles, Film, ChevronRight, Eye, Moon, ArrowUpRight } from 'lucide-react';

interface LandingViewProps {
  characters: DramaCharacter[];
  onOpenVideoModal: () => void;
  onSwitchToDashboard: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({
  characters,
  onOpenVideoModal,
  onSwitchToDashboard,
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<DramaCharacter | null>(null);

  return (
    <div className="min-h-screen bg-[#131313] text-[#e5e2e1] selection:bg-[#c8102e] selection:text-white relative overflow-x-hidden">
      {/* Top Floating Glass Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#131313]/80 backdrop-blur-md border-b border-[#2a2a2a]/60 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#93000a] to-[#c8102e] flex items-center justify-center text-white shadow-lg shadow-red-950/80 ring-1 ring-[#ffb3b1]/40">
            <Moon size={22} className="fill-current text-[#ffdad8]" />
          </div>
          <div>
            <span className="font-serif-kr text-xl font-black text-white tracking-widest">동궁 (東宮)</span>
            <span className="ml-2 text-[10px] font-mono uppercase tracking-widest text-[#e9c349] hidden sm:inline-block">The Blood Moon Palace</span>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-serif-kr tracking-wider text-gray-300">
          <a href="#story" className="hover:text-[#e9c349] transition-colors">스토리</a>
          <a href="#characters" className="hover:text-[#e9c349] transition-colors">등장인물</a>
          <a href="#gallery" className="hover:text-[#e9c349] transition-colors">갤러리</a>
          <button onClick={onOpenVideoModal} className="hover:text-[#e9c349] transition-colors">예고편</button>
        </nav>

        {/* Dashboard Switch Action Button */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setIsMuted(!isMuted)}
            className="p-2 rounded-full bg-[#201f1f] border border-[#353534] hover:border-[#e9c349] text-gray-300 hover:text-white transition-all"
            title="사운드 토글"
          >
            {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-[#e9c349]" />}
          </button>

          <button
            onClick={onSwitchToDashboard}
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#93000a] to-[#c8102e] hover:from-[#a00c24] hover:to-[#e01438] text-white text-xs font-bold font-serif-kr flex items-center space-x-2 transition-all shadow-lg shadow-red-950/60 ring-1 ring-[#ffb3b1]/30"
          >
            <Shield size={14} />
            <span>통치 대시보드</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end pb-20 pt-32 px-6 md:px-16 overflow-hidden">
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCB7Nmtqd-yh2sZXE1FZugUiErKNRwcLAXCVR5O3G4z_1nbrzZKOp2ytROr7j6it3944pufnMxNvYMpAsbcnDKjSJInULTwLS_fq2iKm5G1ASa-RjqLDnpbKpUBmLi9tMtTlkVVZJCmokIwA4rrNnSDzD5ARfEr5eDFPfi4rX5En9SrwKMy081J2rklXFfMqpDzaRAAtQ0g2owFvg0_x_LIX0yXL9J2CuwYfi-nfpPPSLGM2_a_miZGTA"
            alt="The Blood Moon Palace Background"
            className="w-full h-full object-cover object-center scale-105 filter brightness-75 contrast-125"
          />
          {/* Dark Overlay Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#131313]/90 via-[#131313]/40 to-transparent" />
        </div>

        {/* Hero Main Content */}
        <div className="relative z-10 max-w-3xl space-y-6">
          {/* Netflix Badge */}
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-black/70 border border-[#c8102e]/60 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#c8102e] animate-pulse" />
            <span className="text-xs font-mono font-bold text-[#ffdad8] tracking-widest">N NETFLIX ORIGINAL SERIES</span>
          </div>

          {/* Title */}
          <div className="space-y-2">
            <h1 className="font-serif-kr text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-[#ffdad8] to-[#e9c349] tracking-tight leading-tight">
              동궁 <span className="text-3xl md:text-5xl font-normal text-[#e9c349] font-serif">(東宮)</span>
            </h1>
            <p className="text-lg md:text-2xl font-serif-kr text-gray-200 font-light tracking-wide leading-snug">
              "붉은 달이 뜨는 밤, 궁궐의 비밀이 깨어난다."
            </p>
          </div>

          <p className="text-xs md:text-sm text-gray-300 font-serif-kr leading-relaxed max-w-xl">
            조선 건국 이래 428년, 붉은 달이 떠오르면 궁궐 내 깊숙한 봉인이 풀려난다. 세자 이선과 황실 수비대는 국가의 영토와 백성을 위협하는 어둠의 정체에 맞서 사투를 펼친다.
          </p>

          {/* CTA Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <button
              onClick={onOpenVideoModal}
              className="px-6 py-3 rounded-xl bg-[#c8102e] hover:bg-[#a00c24] text-white font-serif-kr font-bold text-sm flex items-center space-x-2 shadow-xl shadow-red-950/80 transition-all hover:scale-105"
            >
              <Play size={18} className="fill-current" />
              <span>지금 예고편 시청</span>
            </button>

            <button
              onClick={onSwitchToDashboard}
              className="px-6 py-3 rounded-xl bg-[#2a2a2a]/90 hover:bg-[#353534] border border-[#e9c349]/50 text-[#e9c349] font-serif-kr font-bold text-sm flex items-center space-x-2 transition-all hover:scale-105"
            >
              <Shield size={18} />
              <span>통치 대시보드 접속</span>
            </button>
          </div>
        </div>

        {/* Right Vertical Index Indicator */}
        <div className="hidden lg:flex absolute right-12 bottom-20 flex-col items-end space-y-4 text-xs font-mono text-gray-400">
          <div className="text-[#e9c349] font-bold">01 / EPISODE PREVIEW</div>
          <div className="w-px h-16 bg-gradient-to-b from-[#e9c349] to-transparent" />
          <div className="text-[10px] tracking-widest uppercase">SCROLL DOWN ↓</div>
        </div>
      </section>

      {/* Story Synopsis Section */}
      <section id="story" className="py-20 px-6 md:px-16 bg-[#1c1b1b] border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center space-x-1.5 text-xs font-mono text-[#e9c349] tracking-widest uppercase">
              <Sparkles size={14} />
              <span>THE LEGENDARY SYNOPSIS</span>
            </div>
            <h2 className="font-serif-kr text-3xl md:text-4xl font-bold text-white">혈월의 징조와 봉인된 왕국</h2>
            <div className="w-16 h-1 bg-[#c8102e] mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-[#201f1f] border border-[#2a2a2a] hover:border-[#c8102e]/60 transition-all space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-[#c8102e]/20 text-[#c8102e] flex items-center justify-center font-bold text-lg font-mono">
                01
              </div>
              <h3 className="font-serif-kr text-xl font-bold text-white group-hover:text-[#ffdad8] transition-colors">핏빛 달의 강림</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-serif-kr">
                428년 만에 하늘을 물들인 검붉은 달. 기이한 환영이 궁궐 성벽에 비치고, 동궁의 세자는 어둠의 속삭임을 듣기 시작한다.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#201f1f] border border-[#2a2a2a] hover:border-[#e9c349]/60 transition-all space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-[#e9c349]/20 text-[#e9c349] flex items-center justify-center font-bold text-lg font-mono">
                02
              </div>
              <h3 className="font-serif-kr text-xl font-bold text-white group-hover:text-[#e9c349] transition-colors">궁궐 내 은밀한 암투</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-serif-kr">
                조정을 장악하려는 은밀한 세력과 궁궐 지하에 잠든 주술의 비밀. 영의정과 장군 간의 팽팽한 정치적 대립이 최고조에 달한다.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-[#201f1f] border border-[#2a2a2a] hover:border-[#c8102e]/60 transition-all space-y-4 group">
              <div className="w-12 h-12 rounded-xl bg-[#c8102e]/20 text-[#c8102e] flex items-center justify-center font-bold text-lg font-mono">
                03
              </div>
              <h3 className="font-serif-kr text-xl font-bold text-white group-hover:text-[#ffdad8] transition-colors">영토 사수와 결전</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-serif-kr">
                북방 철령관부터 동해 수영까지, 국경 지대에서 펼쳐지는 기괴한 침습. 황실 통치 대시보드를 통해 당신이 직접 영토의 운명을 결정합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Characters Showcase Section */}
      <section id="characters" className="py-20 px-6 md:px-16 bg-[#131313]">
        <div className="max-w-6xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#e9c349] tracking-widest uppercase">MAIN CAST & CHARACTERS</span>
              <h2 className="font-serif-kr text-3xl md:text-4xl font-bold text-white mt-1">주요 등장인물</h2>
            </div>
            <p className="text-xs text-gray-400 max-w-md font-serif-kr">
              각자의 신념과 비밀을 품고 혈궁의 음모에 맞서는 주요 인물들의 프로필을 확인하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {characters.map((char) => (
              <div
                key={char.id}
                onClick={() => setSelectedCharacter(char)}
                className="group relative rounded-2xl overflow-hidden bg-[#1c1b1b] border border-[#2a2a2a] hover:border-[#c8102e] transition-all cursor-pointer shadow-xl"
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  <img
                    src={char.image}
                    alt={char.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 filter brightness-90 group-hover:brightness-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b1b] via-[#1c1b1b]/30 to-transparent" />
                </div>

                <div className="p-6 relative z-10 -mt-20 space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-[#e9c349] bg-[#131313]/80 px-2.5 py-1 rounded-full border border-[#e9c349]/30">
                    {char.role}
                  </span>
                  <h3 className="font-serif-kr text-2xl font-bold text-white">{char.name}</h3>
                  <p className="text-xs text-gray-300 italic font-serif-kr line-clamp-2">
                    {char.quote}
                  </p>
                  <div className="pt-2 flex items-center justify-between text-xs text-[#c8102e] font-bold">
                    <span>자세히 보기</span>
                    <ChevronRight size={16} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-20 px-6 md:px-16 bg-[#1c1b1b] border-t border-[#2a2a2a]">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="text-xs font-mono text-[#e9c349] tracking-widest uppercase">ATMOSPHERIC STILLS</span>
            <h2 className="font-serif-kr text-3xl font-bold text-white">공식 현장 갤러리</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="aspect-video rounded-xl overflow-hidden border border-[#2a2a2a] group relative">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHfGIkYYxhchPnvAh-OVNAV8ubsOKLoWQybns1AZDcZbWql3QGI1PVcmP-i1QaDtJfv2OJ3jV1Gm6ht6EpDLzvSWtBjyz849PiA8QcFPVrPoH2-uH7BVogf1muwa5HOD90Pi0yKnRhsG3ZlcVoL2Yp-Cd6_h7Gmg9KL3tJhrxzC1Pu5XjVviSTxCa0uAiFqyPrk3bgfAguIxEyX2N88Nl0G3NFYaNhV-TLjilS4aoQH0jN13Evyis-A" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden border border-[#2a2a2a] group relative">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8oS9qqfYGxPzu3AfWGkCsM5BbIBVVpEbapgdLEVUSgW9BhKfPG9H2-rn1v4MmiPQ2pz25suRpJ9pAhpoe_b33rmmEci0Ib1PkWYMJ-tfinNj-erfenKwoAumdwfBRZA4zKWJU1tZ6kp6F1L-thpF71Lm7GixrX_AYkywMNmHEUFS5y7_pfepgNC5AkXxLCh1_8UyXHjlmaymEaJOhk3Vi0Zh9Iklwef9HXdKU0aPk79wxtYX19gspkQ" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden border border-[#2a2a2a] group relative">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvajjQuKMhZtEjnPhU1tpHxBL48wt64FzzkN6ccWCp63CRtC4o5rMAvrSEFb9Dd-KNq-992D6Gxjg9eBXwMbD37edCblxsWazcyZcZAJvdPEPKNb7XAhvpbPOSUuBiH8uyJ05nUIUi52t8kemPPupjOoxHb_lLJxl5A28LBBYMzmhOD0VwI3DZpN9NTG8-_AjbIB3RVvCOWoX_JJFqG49bJZZlyIa4k_4kpOXypXRMDZkUi0Kcj96LmQ" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
            <div className="aspect-video rounded-xl overflow-hidden border border-[#2a2a2a] group relative">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAdRU4pC58gaFWWZKEevRAp5KUsSoHoeEcZLyKU91VWQbPp2RV90N3xu_JUcUu1TIYi10D9v0f-ZUMcMt8P082HWFYVcHoRYjBmJFaLU8MYEzx_ffBUMTwoyk_qOWoOiLdDLaiaIeD-g4Lo25IwZL73rn0t4kkAM_pW0UbaGJlVN1cC6mt8lur2jFlnsnB9QKRc2d4NPd4Qbuy852o_Bz--DrEy0i5z49GBvPR27BzhiF1meb3dNz-CdA" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Switch Banner CTA */}
      <section className="py-16 px-6 bg-gradient-to-r from-[#93000a] via-[#c8102e] to-[#93000a] text-center text-white relative overflow-hidden">
        <div className="relative z-10 max-w-3xl mx-auto space-y-4">
          <h2 className="font-serif-kr text-3xl font-bold">궁궐의 운명을 결정할 준비가 되셨습니까?</h2>
          <p className="text-sm font-serif-kr text-[#ffdad8]">
            황실 총사령관으로서 군사를 배치하고 자원을 관리하며, 제국 영토의 안정도를 수호하십시오.
          </p>
          <button
            onClick={onSwitchToDashboard}
            className="mt-4 px-8 py-3 rounded-full bg-white text-[#93000a] font-serif-kr font-extrabold text-sm shadow-2xl hover:bg-[#ffdad8] transition-all hover:scale-105"
          >
            제국 통치 대시보드 바로가기
          </button>
        </div>
      </section>

      {/* Character Detail Modal */}
      {selectedCharacter && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="bg-[#1c1b1b] border border-[#5c403f] rounded-2xl max-w-lg w-full p-6 relative space-y-4 text-white">
            <button
              onClick={() => setSelectedCharacter(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            <div className="aspect-video rounded-xl overflow-hidden relative">
              <img src={selectedCharacter.image} alt={selectedCharacter.name} className="w-full h-full object-cover" />
            </div>
            <div>
              <span className="text-xs font-mono text-[#e9c349] uppercase">{selectedCharacter.role}</span>
              <h3 className="font-serif-kr text-2xl font-bold">{selectedCharacter.name}</h3>
              <p className="text-xs text-gray-400 font-mono mt-1">배우: {selectedCharacter.actor}</p>
            </div>
            <p className="text-xs text-gray-300 font-serif-kr leading-relaxed">
              {selectedCharacter.description}
            </p>
            <div className="p-3 bg-[#201f1f] rounded-lg border-l-4 border-[#c8102e] italic text-xs text-[#ffdad8]">
              {selectedCharacter.quote}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
