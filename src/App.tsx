/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_USER, MOCK_TRANSACTIONS, MOCK_CHALLENGES, MOCK_PROJECTS, MOCK_MARKET_ITEMS, MOCK_EVENTS, MOCK_ASSOCIATIONS, MOCK_INVENTORY, MOCK_FRIENDS, MOCK_LEADERBOARD } from './constants';
import { User, Transaction, Challenge, Project, MarketItem, Event as WestUpEvent, Association } from './types';

// --- Components ---

const BottomNav = ({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (tab: string) => void }) => {
  const tabs = [
    { id: 'home', icon: 'home', label: 'Home' },
    { id: 'community', icon: 'group', label: 'Community' },
    { id: 'wallet', icon: 'account_balance_wallet', label: 'Wallet', isBig: true },
    { id: 'events', icon: 'calendar_today', label: 'Events' },
    { id: 'invest', icon: 'rocket_launch', label: 'Invest' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-primary/20 bg-background-dark/95 backdrop-blur-lg pb-6 pt-2">
      <div className="flex items-end justify-between px-4 max-w-md mx-auto relative">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center justify-center transition-all ${
              tab.isBig ? 'relative -top-4' : 'flex-1 gap-1'
            } ${
              activeTab === tab.id ? 'text-primary' : 'text-slate-500'
            }`}
          >
            {tab.isBig ? (
              <div className={`size-16 rounded-full flex items-center justify-center border-4 border-background-dark shadow-2xl transition-all ${
                activeTab === tab.id ? 'bg-primary text-white shadow-primary/40' : 'bg-card-dark text-slate-400'
              }`}>
                <span className="material-symbols-outlined text-3xl">
                  {tab.icon}
                </span>
              </div>
            ) : (
              <>
                <span className={`material-symbols-outlined ${activeTab === tab.id ? 'fill-1' : ''}`}>
                  {tab.icon}
                </span>
                <p className="text-[10px] font-medium uppercase tracking-tighter">{tab.label}</p>
              </>
            )}
          </button>
        ))}
      </div>
    </nav>
  );
};

const TopNav = ({ title, onBack, showSettings }: { title: string, onBack?: () => void, showSettings?: boolean }) => (
  <header className="fixed top-0 left-0 right-0 z-50 flex items-center bg-background-dark/80 backdrop-blur-md p-4 border-b border-primary/10">
    <div className="flex w-full items-center justify-between max-w-md mx-auto">
      <div className="flex items-center gap-4">
        {onBack ? (
          <button onClick={onBack} className="text-white">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
        ) : (
          <div className="flex size-10 shrink-0 items-center overflow-hidden rounded-full border border-primary/30">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAw6zZ-zscKQwUNXN7KzqmBraf6AhD6hWGEGJlu-kgojN8HMulRYMcOk_pJfoj_NNjrw64Z0i5QEZNxuyiU7klFejedTJyziU6jPmCX66L3A7gHOZyrb7hJyqxp5n-pHBZWrPcUYWyHLllIke8OQ1kofo8x1VRnxRIx2Gj4dSTZAxFrd6Z6sLYhFkC-hHN8JdZmjqivPkU3MeC3rr7-TueqIOMZNpFCkxg-M0fLKt4sk8lwR8fH2k5B8RxrChM9THaaX_Fq0hd6QjA" 
              className="size-full object-cover"
              alt="Avatar"
            />
          </div>
        )}
        <h2 className="text-primary text-xl font-bold tracking-widest uppercase italic neon-glow">
          {title}
        </h2>
      </div>
      {showSettings ? (
        <button className="text-white">
          <span className="material-symbols-outlined">settings</span>
        </button>
      ) : (
        <button className="flex items-center justify-center rounded-lg h-10 w-10 bg-primary/10 text-primary">
          <span className="material-symbols-outlined">notifications</span>
        </button>
      )}
    </div>
  </header>
);

// --- Screens ---

const HomeScreen = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="pt-20 pb-32 px-6 max-w-md mx-auto">
      <section className="flex flex-col items-center mb-8">
        <h1 className="text-3xl font-black tracking-tight mb-1">{MOCK_USER.name}</h1>
        <button 
          onClick={() => onNavigate('levelDetails')}
          className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full border border-primary/20"
        >
          <span className="material-symbols-outlined text-primary text-sm">stars</span>
          <p className="text-primary text-sm font-bold tracking-wider uppercase">Level {MOCK_USER.level} | {MOCK_USER.tier}</p>
        </button>
        <p className="text-primary text-xs font-semibold mt-2 tracking-[0.2em] uppercase neon-glow">{MOCK_USER.tier} Status</p>
      </section>

      <div className="flex flex-col items-center justify-center mb-12">
        <div 
          className="relative w-full aspect-[1.58/1] cursor-pointer"
          style={{ perspective: '1000px' }}
          onClick={() => setIsFlipped(!isFlipped)}
        >
          <motion.div 
            className="w-full h-full relative"
            style={{ transformStyle: 'preserve-3d' }}
            animate={{ rotateY: isFlipped ? 180 : 0 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Front Side */}
            <div className="absolute inset-0 nft-card-gradient rounded-2xl p-6 flex flex-col justify-between backface-hidden shadow-2xl">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">West-Up Member</p>
                  <h3 className="text-3xl font-black italic tracking-tighter text-white">{MOCK_USER.tier}</h3>
                </div>
                <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
                  <span className="material-symbols-outlined text-primary neon-glow">contactless</span>
                </div>
              </div>
              <div className="flex flex-col items-center py-2">
                <div className="size-14 rounded-full bg-primary/10 flex items-center justify-center border border-primary/40 mb-2">
                  <span className="material-symbols-outlined text-primary text-2xl neon-glow">sensors</span>
                </div>
                <div className="flex items-center gap-2 opacity-60">
                  <span className="material-symbols-outlined text-white text-[10px]">sync</span>
                  <span className="text-[8px] text-white font-bold uppercase tracking-widest">Tap to Flip</span>
                </div>
              </div>
              <div className="flex justify-between items-end">
                <div className="space-y-0.5">
                  <p className="text-slate-400 text-[8px] uppercase font-medium">Card Holder</p>
                  <p className="text-xs font-semibold tracking-wide text-white uppercase">{MOCK_USER.name}</p>
                </div>
                <div className="text-right space-y-0.5">
                  <p className="text-slate-400 text-[8px] uppercase font-medium">ID Number</p>
                  <p className="text-xs font-mono tracking-wider text-white">{MOCK_USER.id}</p>
                </div>
              </div>
            </div>

            {/* Back Side */}
            <div 
              className="absolute inset-0 nft-card-gradient rounded-2xl p-6 flex flex-col justify-between backface-hidden shadow-2xl"
              style={{ transform: 'rotateY(180deg)' }}
            >
              <div className="flex justify-between items-start">
                <span className="material-symbols-outlined text-primary/40 text-xl">account_balance_wallet</span>
                <div className="text-right">
                  <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">Rewards Balance</p>
                </div>
              </div>
              <div className="flex flex-col items-center justify-center flex-1">
                <p className="text-white text-4xl font-black tracking-tighter neon-glow">{MOCK_USER.westies.toLocaleString()}</p>
                <p className="text-primary text-xs font-bold tracking-[0.4em] uppercase mt-1">Westies</p>
                <div className="w-12 h-1 bg-primary/30 rounded-full mt-4"></div>
              </div>
              <div className="w-full">
                <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="bg-primary h-full w-[70%] neon-glow"></div>
                </div>
                <p className="text-[8px] text-primary font-bold mt-2 tracking-widest text-center uppercase">70% to Next Tier</p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="mt-12 flex flex-col items-center gap-3">
          <button className="size-20 rounded-full bg-primary flex items-center justify-center shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-transform border-4 border-background-dark">
            <span className="material-symbols-outlined text-white text-4xl">contactless</span>
          </button>
          <h3 className="text-primary font-black text-xl tracking-widest uppercase neon-glow">NFC TAP</h3>
        </div>
      </div>

      <section 
        className="bg-primary/5 border border-primary/20 rounded-xl p-4 cursor-pointer hover:bg-primary/10 transition-colors"
        onClick={() => onNavigate('levelDetails')}
      >
        <div className="flex items-center justify-between mb-4">
          <span className="text-white font-bold uppercase text-xs tracking-widest">Details Niveaux</span>
          <span className="material-symbols-outlined text-primary text-sm">expand_less</span>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div className="flex flex-col items-center bg-background-dark/50 p-2 rounded border border-slate-800">
            <p className="text-slate-400 text-[8px] font-bold uppercase">Premium</p>
            <p className="text-slate-100 text-sm font-bold">1k</p>
          </div>
          <div className="flex flex-col items-center bg-slate-900/40 p-2 rounded border border-slate-800">
            <p className="text-slate-400 text-[8px] font-bold uppercase">Rare</p>
            <p className="text-slate-100 text-sm font-bold">10k</p>
          </div>
          <div className="flex flex-col items-center bg-primary/10 p-2 rounded border border-primary/30">
            <p className="text-primary text-[8px] font-bold uppercase">Elite</p>
            <p className="text-white text-sm font-bold">50k</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const LevelDetailsScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <div className="mb-12">
        <h2 className="font-black text-3xl uppercase tracking-tighter leading-none mb-2 italic">
          DÉTAILS <span className="text-primary neon-glow">NIVEAUX</span>
        </h2>
        <div className="h-1 w-24 bg-primary"></div>
      </div>

      <div className="mb-12 glass-card rounded-xl p-6">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400 mb-4">Current Progression</p>
        <div className="flex justify-between items-end mb-3">
          <span className="text-xl font-bold italic">RARE <span className="text-slate-500 text-sm not-italic ml-2">(12.5k / 50k)</span></span>
          <span className="text-primary font-bold">ULTRA-RARE</span>
        </div>
        <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden relative">
          <div className="h-full bg-primary shadow-[0_0_10px_#ff0000] w-[25%]"></div>
        </div>
        <p className="text-white/80 font-medium italic mt-4 text-sm">You are <span className="text-primary font-bold">37,500 Westies</span> away from ULTRA-RARE</p>
      </div>

      <div className="space-y-6">
        <div className="glass-card rounded-xl p-6 border border-white/5">
          <div className="flex justify-between items-start mb-4">
            <span className="material-symbols-outlined text-slate-400 text-2xl">token</span>
            <span className="bg-white/5 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-slate-400 font-bold border border-white/10">Level 01</span>
          </div>
          <h3 className="text-xl font-bold mb-1 italic uppercase">PREMIUM</h3>
          <p className="text-primary font-bold text-xs tracking-widest uppercase mb-4">(1k W)</p>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
              <span className="text-sm text-slate-300">Early access to standard drops</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-primary text-sm mt-1">check_circle</span>
              <span className="text-sm text-slate-300">Exclusive newsletter</span>
            </li>
          </ul>
        </div>

        <div className="glass-card rounded-xl p-6 border border-gold/40 shadow-[0_0_20px_rgba(255,215,0,0.1)] relative">
          <div className="absolute -top-3 -right-3 bg-gold text-black text-[10px] font-black uppercase tracking-[0.2em] px-4 py-1.5 rounded-full shadow-lg">
            ACTIVE
          </div>
          <div className="flex items-center gap-4 mb-6">
            <span className="material-symbols-outlined text-gold text-4xl fill-1">stars</span>
            <div>
              <span className="bg-gold/10 px-3 py-1 rounded-full text-[10px] uppercase tracking-widest text-gold font-bold border border-gold/20">Level 02</span>
              <h3 className="text-2xl font-black italic mt-1 text-gold">RARE</h3>
              <p className="text-gold font-bold text-xs tracking-widest uppercase">(10k W)</p>
            </div>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-gold text-sm mt-1">verified</span>
              <span className="text-sm text-white">Priority access to brand clearances</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="material-symbols-outlined text-gold text-sm mt-1">add_circle</span>
              <span className="text-sm text-white">5% bonus on Westie gains</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

const InvestScreen = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <section className="text-center mb-10">
        <p className="text-slate-400 text-lg font-medium leading-relaxed">
          Block your <span className="text-primary font-bold">Westies</span> to fund brand innovation and startups.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="text-primary text-xs font-bold tracking-[0.2em] mb-4 uppercase">Active Investment</h2>
        <div className="glass-card rounded-xl p-6">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="text-xl font-bold text-white mb-1">Startup A - Project Green</h3>
              <p className="text-primary font-mono text-lg font-semibold">1,500 W Blocked</p>
            </div>
            <div className="bg-primary/20 p-2 rounded-lg">
              <span className="material-symbols-outlined text-primary">eco</span>
            </div>
          </div>
          <div className="flex items-center gap-2 mb-6">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-primary w-[65%] neon-border"></div>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">65% Maturing</span>
          </div>
          <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-all active:scale-[0.98]">
            <span className="material-symbols-outlined text-sm">settings</span>
            <span className="uppercase text-sm tracking-widest">Manage Investment</span>
          </button>
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-white text-lg font-bold tracking-tight uppercase">Stake your digital twin NFTs</h2>
          <span className="material-symbols-outlined text-primary text-xl">token</span>
        </div>
        <div className="space-y-4">
          <div 
            className="bg-card-dark border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer"
            onClick={() => onNavigate('projectDetail')}
          >
            <div className="size-16 rounded-lg bg-white flex items-center justify-center shrink-0">
              <img className="size-10 object-contain grayscale brightness-0" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAGz-gKWo6O-tSjbvDOy99fOUImK-EGnvyrx5MVOwe5Arzsq5riYd1fWxBANph8DrPper9seNB1hE_sCSRX46yEJTbZOpAAOrWw7fyTFJYQL2Ah4DtW6iikaU3oJwUamICKoY30XMN2rzibJGMEjLUpl0woDkjmXSc6Am6LN7ZHKar41bb2WC2EOtH2_CALYaGfFPnh87lp_Cze3ZkU2UZ7d5zZylL2fmeIO34g8Ok0fh4IcNd39ncHumcIEa630r3Ob_Ojk9so7i0" alt="Nike" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-bold truncate">Nike Air Series</h4>
              <p className="text-slate-500 text-xs truncate">Innovation Lab #042</p>
            </div>
            <button className="bg-primary/10 text-primary text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1">
              <span>SUPPORT</span>
              <span className="material-symbols-outlined text-sm">add_circle</span>
            </button>
          </div>
          <div className="bg-card-dark border border-white/5 rounded-xl p-4 flex items-center gap-4 hover:border-primary/50 transition-colors cursor-pointer">
            <div className="size-16 rounded-lg bg-black flex items-center justify-center shrink-0 border border-white/10">
              <img className="size-12 object-contain invert" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnRc05dLWJDs0H53fDLKPU_URpQYi6w4x8lZrMQ_2MDCaV-loeSylHTg-QEsPrCv2T6FUof_8DHutht6_VwQfaMdJQ6jHaan6Y2OgU1A1rx9Dsv_p0mdewQqnB_piVseJPq_-rr27NgfygQ4n_N09MffXaX3JgjN_GNfMA4NiXQExK_EyMBQBHVlufei4_7w9610vwBUz1Lh4m8qHV35L1u2Q1TZwpHUAIDuV8X5fRatVGtq3nXdiL70GqzIOG6f2ucmYym-RGdHI" alt="Zara" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-white font-bold truncate">Zara Eco-Fabric</h4>
              <p className="text-slate-500 text-xs truncate">Future Textiles Project</p>
            </div>
            <button className="bg-primary/10 text-primary text-xs font-bold py-2 px-3 rounded-lg flex items-center gap-1">
              <span>SUPPORT</span>
              <span className="material-symbols-outlined text-sm">add_circle</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

const ProjectDetailScreen = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  const project = MOCK_PROJECTS[0];
  return (
    <div className="pt-24 pb-40 px-6 max-w-md mx-auto">
      <section className="mb-8">
        <span className="text-[10px] font-bold tracking-[0.3em] text-primary uppercase">{project.lab}</span>
        <h2 className="text-3xl font-black uppercase tracking-tight leading-none mt-1">
          {project.title} <br/><span className="text-primary italic">{project.subtitle}</span>
        </h2>
      </section>

      <section className="mb-8">
        <div className="relative w-full aspect-video rounded-xl overflow-hidden glass-card">
          <img src={project.image} alt="Project" className="w-full h-full object-cover opacity-60 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-transparent to-transparent"></div>
          <div className="absolute bottom-4 left-4">
            <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-primary/20 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary text-sm fill-1">verified</span>
              <span className="text-[10px] font-bold tracking-widest uppercase">Verified Initiative</span>
            </div>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="flex justify-between items-end mb-3">
          <div>
            <span className="text-[10px] tracking-widest text-slate-400 uppercase">Received Funding</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black">{project.received.toLocaleString()}</span>
              <span className="text-primary font-bold text-sm">W</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[10px] tracking-widest text-slate-400 uppercase">Target</span>
            <div className="text-sm font-bold text-white/80">{project.target.toLocaleString()} W</div>
          </div>
        </div>
        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
          <div className="h-full bg-primary shadow-[0_0_15px_rgba(255,0,0,0.8)] w-[45%]"></div>
        </div>
      </section>

      <section className="flex items-center justify-center gap-4 py-4 border-y border-primary/10 mb-8">
        <span className="material-symbols-outlined text-primary text-xl">schedule</span>
        <div className="flex gap-4">
          <div className="text-center">
            <span className="block text-xl font-bold">{project.daysLeft.toString().padStart(2, '0')}<span className="text-xs text-primary ml-0.5">d</span></span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold">{project.hoursLeft.toString().padStart(2, '0')}<span className="text-xs text-primary ml-0.5">h</span></span>
          </div>
          <div className="text-center">
            <span className="block text-xl font-bold">{project.minsLeft.toString().padStart(2, '0')}<span className="text-xs text-primary ml-0.5">m</span></span>
          </div>
        </div>
        <span className="text-[10px] tracking-[0.2em] text-slate-400 uppercase font-bold">Remaining</span>
      </section>

      <section className="mb-12">
        <h3 className="text-[12px] tracking-[0.2em] text-primary uppercase font-bold mb-4">Top Supporter Reward</h3>
        <div className="border border-gold/40 rounded-xl p-5 flex gap-5 relative overflow-hidden bg-gold/5">
          <div className="w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-slate-900 shadow-2xl border border-white/5">
            <img src={project.reward.image} alt="Reward" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col justify-center space-y-2">
            <span className="text-[10px] tracking-widest text-gold uppercase font-black">{project.reward.tier}</span>
            <h4 className="text-lg font-bold leading-tight">{project.reward.title}</h4>
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">{project.reward.description}</p>
          </div>
        </div>
      </section>

      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto z-40">
        <button 
          onClick={() => onNavigate('contribution')}
          className="w-full py-5 bg-primary text-white font-black uppercase tracking-[0.3em] text-sm rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3"
        >
          SUPPORT PROJECT
          <span className="material-symbols-outlined text-[20px]">bolt</span>
        </button>
      </div>
    </div>
  );
};

const ContributionScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="pt-24 pb-32 px-8 max-w-md mx-auto flex flex-col items-center">
      <div className="mb-12 flex flex-col items-center text-center">
        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary mb-2">Contribution Amount</span>
        <div className="h-[1px] w-12 bg-primary/40"></div>
      </div>

      <div className="relative w-full aspect-square flex flex-col items-center justify-center mb-16">
        <svg className="absolute inset-0 w-full h-full -rotate-90 opacity-40" viewBox="0 0 100 100">
          <circle cx="50" cy="50" fill="none" r="48" stroke="rgba(255,0,0,0.1)" strokeWidth="0.5" />
          <circle cx="50" cy="50" fill="none" r="45" stroke="rgba(255,0,0,0.2)" strokeDasharray="1 4" strokeWidth="2" />
          <circle cx="50" cy="50" fill="none" r="45" stroke="#ff0000" strokeDasharray="60 282" strokeWidth="2" />
        </svg>
        <div className="flex flex-col items-center z-10">
          <span className="text-[64px] font-black italic tracking-tighter leading-none">1,500</span>
          <span className="text-primary font-bold text-2xl tracking-[0.2em] neon-glow uppercase mt-2">Westies</span>
        </div>
        <div className="absolute -bottom-4 bg-card-dark border border-primary/20 p-3 rounded-full backdrop-blur-md">
          <span className="material-symbols-outlined text-primary text-3xl fill-1">nfc</span>
        </div>
      </div>

      <div className="text-center max-w-[280px] mb-12">
        <p className="text-slate-400 text-sm leading-relaxed tracking-wide">
          Block these <span className="text-white font-semibold">Westies</span> to support <span className="text-white font-semibold uppercase tracking-tight">Nike Innovation Lab</span>.
        </p>
      </div>

      <button className="w-full bg-primary text-white font-black italic uppercase tracking-[0.15em] py-5 rounded-xl text-lg shadow-[0_0_25px_rgba(255,0,0,0.4)] transition-transform active:scale-95">
        CONFIRM & BLOCK
      </button>
      <p className="text-center text-[9px] text-slate-600 uppercase tracking-[0.2em] mt-4 font-medium">Secure Transaction Layer Active</p>
    </div>
  );
};

const MarketContent = () => {
  return (
    <div className="pb-12">
      <div className="flex border-b border-primary/10 mb-6 overflow-x-auto no-scrollbar gap-6">
        {['Tout', 'Chaussures', 'Hoodies', 'Vestes'].map((cat, i) => (
          <button key={cat} className={`pb-3 pt-4 whitespace-nowrap text-sm font-bold tracking-wider uppercase ${i === 0 ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        {MOCK_MARKET_ITEMS.map((item) => (
          <div key={item.id} className="group relative flex flex-col bg-primary/5 rounded-lg overflow-hidden border border-white/5 hover:border-primary/50 transition-all">
            <div className="aspect-square bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
            <div className="p-3 space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[14px] text-primary fill-1">verified</span>
                <span className="text-[10px] font-bold text-primary tracking-tighter uppercase">Digital Twin Verified</span>
              </div>
              <p className="text-sm font-bold line-clamp-1">{item.name}</p>
              <div className="flex justify-between items-center">
                <p className="text-xs font-medium text-slate-400">{item.size}</p>
                <p className="text-sm font-bold text-primary">{item.price} €</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto z-40">
        <button className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3">
          <span className="material-symbols-outlined">add_circle</span>
          AJOUTER UN ARTICLE
        </button>
      </div>
    </div>
  );
};

const RankingsContent = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="space-y-4">
        <button className="w-full bg-primary hover:bg-red-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
          <span className="material-symbols-outlined">military_tech</span>
          DÉCOUVREZ VOTRE RANG
        </button>
        <div className="flex gap-2">
          <button className="flex-1 flex items-center justify-between bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm font-medium">
            <span>Rang</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
          <button className="flex-1 flex items-center justify-between bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 text-sm font-medium">
            <span>Points</span>
            <span className="material-symbols-outlined text-sm">expand_more</span>
          </button>
        </div>
      </div>

      {/* Season 4 Card */}
      <div 
        className="bg-primary/5 border border-primary/20 rounded-xl p-5 space-y-4 relative overflow-hidden cursor-pointer active:scale-[0.98] transition-all"
        onClick={() => onNavigate('seasonDetail')}
      >
        <div className="absolute top-0 right-0 p-2 opacity-10">
          <span className="material-symbols-outlined text-6xl">workspace_premium</span>
        </div>
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-2xl font-black italic tracking-tighter text-slate-100">SAISON 4</h2>
            <p className="text-xs text-slate-400 uppercase tracking-widest font-semibold">The Great Descent</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-primary font-bold uppercase tracking-tighter">Fin de saison dans</p>
            <p className="text-xl font-mono font-bold text-primary neon-glow">12j 04h 22m</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 pt-2">
          <div className="bg-background-dark/60 border border-yellow-500/30 p-3 rounded-lg flex flex-col items-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Grand Prix</span>
            <span className="text-yellow-500 font-black text-lg">TOP 1: +5,000 W</span>
          </div>
          <div className="bg-background-dark/60 border border-slate-700 p-3 rounded-lg flex flex-col items-center">
            <span className="text-[10px] text-slate-400 uppercase font-bold">Elite Pool</span>
            <span className="text-slate-100 font-black text-lg">TOP 10: +1,000 W</span>
          </div>
        </div>
      </div>

      {/* Friends Leaderboard */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h3 className="text-xs font-black tracking-widest text-slate-100 uppercase italic">Classement de mes amis</h3>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-1 px-2 py-1 rounded border border-primary/30 bg-primary/10 text-[10px] font-bold text-primary hover:bg-primary/20 transition-all active:scale-95">
              <span className="material-symbols-outlined text-xs">person_add</span>
              AJOUTER DES AMIS
            </button>
            <span className="text-[10px] font-bold text-primary cursor-pointer hover:underline">VOIR TOUT</span>
          </div>
        </div>
        <div className="space-y-2">
          {MOCK_FRIENDS.map((friend) => (
            <div key={friend.id} className={`p-3 rounded-lg flex items-center gap-3 ${friend.isGold ? 'bg-slate-900/40 border border-slate-800' : 'bg-primary/20 border-l-4 border-primary rounded-r-lg'}`}>
              <span className={`font-black w-6 italic text-xs ${friend.isGold ? 'text-yellow-500' : 'text-primary'}`}>{friend.rank}</span>
              <div className={`w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border ${friend.isGold ? 'border-yellow-500/50' : 'border-primary/50'}`}>
                <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className={`font-bold text-sm ${friend.isGold ? 'text-yellow-500' : 'text-white'}`}>{friend.name}</p>
                <p className={`text-[10px] font-semibold uppercase ${friend.isGold ? 'text-slate-400' : 'text-primary'}`}>{friend.tier}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${friend.isGold ? 'text-slate-100' : 'text-primary'}`}>{friend.points.toLocaleString()}</p>
              </div>
            </div>
          ))}
          {/* User Entry */}
          <div className="bg-primary/20 border-l-4 border-primary p-3 rounded-r-lg flex items-center gap-3">
            <span className="text-primary font-bold w-6 text-xs italic">02</span>
            <div className="w-10 h-10 rounded-full bg-slate-800 border border-primary/50 flex items-center justify-center overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6KtI_ksIYc5Ibw-QE42kEjpOi5ibF6dFSP5YNgo5tFxvg_oLWM2pZ49QW_nnfai1lyEposVKKIy9wGUOphuShoS16p-z9Sph2SE7-brQTzGd8kX3Vw6iKD3SSbyiZUzuPIn-bxiVqxkIDf7u3O2LsT3voZNCQyL6-pb9zYLZK1MRg-7gFBak2Qv5bq9LqmGt29mJbNvmriIJCBeRG-rXjw44tCjSVOezhxElo8GXtDDYzk1mZe7hb-W19KRtgVy9yU_oqL1eFlrw" alt="You" className="w-full h-full object-cover" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-sm">Vous (Alex_W)</p>
              <p className="text-[10px] text-primary font-semibold uppercase">Gold Rank II</p>
            </div>
            <div className="text-right">
              <p className="font-bold text-primary">12,450</p>
            </div>
          </div>
        </div>
      </div>

      {/* Global Leaderboard */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-2 py-1 text-[10px] font-bold text-slate-500 uppercase">
          <span>Compétiteur Global</span>
          <span>Score</span>
        </div>
        <div className="space-y-2">
          {MOCK_LEADERBOARD.map((item) => (
            <div key={item.id} className="bg-slate-900/40 border border-slate-800 p-3 rounded-lg flex items-center gap-3">
              <span className={`font-black w-6 italic text-sm ${item.isGold ? 'text-yellow-500' : 'text-slate-300'}`}>{item.rank}</span>
              <div className={`w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center overflow-hidden border ${item.isGold ? 'border-yellow-500/50' : 'border-slate-600'}`}>
                <img src={item.avatar} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <p className={`font-bold text-sm ${item.isGold ? 'text-yellow-500' : 'text-white'}`}>{item.name}</p>
                <p className="text-[10px] text-slate-400 font-semibold uppercase">{item.tier}</p>
              </div>
              <div className="text-right">
                <p className={`font-bold ${item.isGold ? 'text-yellow-500' : 'text-white'}`}>{item.points.toLocaleString()}</p>
                <p className="text-[10px] text-slate-400">W-Points</p>
              </div>
            </div>
          ))}
        </div>
        <button className="w-full py-3 text-sm font-bold text-slate-500 uppercase tracking-widest hover:text-primary transition-colors">
          Voir le classement complet
        </button>
      </div>
    </div>
  );
};

const SearchContent = () => {
  return (
    <div className="space-y-10">
      <div className="space-y-4">
        <span className="text-[10px] uppercase tracking-[0.3em] text-primary font-bold block">Network Discovery</span>
        <h2 className="text-4xl font-black tracking-tighter neon-glow leading-none">RECHERCHER DES AMIS</h2>
        
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-red-900 rounded-lg blur opacity-20 group-focus-within:opacity-40 transition duration-500"></div>
          <div className="relative flex items-center bg-slate-900 rounded-lg overflow-hidden border border-white/5 focus-within:border-primary/50 transition-all">
            <div className="pl-4 text-slate-500">
              <span className="material-symbols-outlined">person_search</span>
            </div>
            <input 
              className="w-full bg-transparent border-none focus:ring-0 py-4 px-4 font-bold text-lg tracking-tight text-white placeholder:text-slate-700 uppercase" 
              placeholder="ENTREZ UN NOM D'UTILISATEUR..." 
              type="text"
            />
            <button className="mr-2 bg-primary text-white font-bold px-6 py-2 rounded shadow-[0_0_20px_rgba(255,0,0,0.3)] active:scale-95 transition-transform">
              LANCER
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="font-bold text-sm tracking-widest text-slate-500 uppercase">Suggestions de réseau</h3>
          <span className="text-[10px] text-primary font-bold">14 EN LIGNE</span>
        </div>
        <div className="grid grid-cols-1 gap-4">
          {MOCK_LEADERBOARD.slice(0, 2).map((user) => (
            <div key={user.id} className="bg-slate-900 border border-white/5 p-4 rounded-xl hover:bg-slate-800 transition-colors group relative overflow-hidden">
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-primary/30">
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-lg tracking-tight">{user.name}</h4>
                  <div className="flex gap-2 mt-1">
                    <span className="bg-slate-800 px-2 py-0.5 rounded-full text-[8px] text-slate-400 uppercase">Pro Racer</span>
                    <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full text-[8px] font-bold uppercase">Rank #04</span>
                  </div>
                </div>
                <button className="bg-white text-black font-black px-4 py-2 rounded text-xs hover:bg-primary hover:text-white transition-all active:scale-90">
                  ADD
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-white/5 pb-2">
          <h3 className="font-bold text-sm tracking-widest text-slate-500 uppercase">Recherches récentes</h3>
          <button className="text-[10px] text-slate-600 hover:text-primary transition-colors uppercase">Effacer tout</button>
        </div>
        <div className="space-y-2">
          {['Cyber_Pnk_2077', 'Neon_Shadow'].map((name) => (
            <div key={name} className="flex items-center justify-between p-4 bg-slate-900/50 rounded-lg hover:bg-slate-900 transition-colors group">
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-slate-700 group-hover:text-primary">history</span>
                <span className="font-medium text-slate-300">{name}</span>
              </div>
              <span className="material-symbols-outlined text-slate-700 cursor-pointer hover:text-red-500">close</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const CommunityScreen = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  const [subTab, setSubTab] = useState('rankings');

  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <div className="flex gap-8 mb-8 border-b border-white/5">
        <button 
          onClick={() => setSubTab('rankings')}
          className={`pb-4 text-xl font-black uppercase tracking-tighter transition-all ${subTab === 'rankings' ? 'text-primary neon-glow' : 'text-slate-500'}`}
        >
          Classements
        </button>
        <button 
          onClick={() => setSubTab('search')}
          className={`pb-4 text-xl font-black uppercase tracking-tighter transition-all ${subTab === 'search' ? 'text-primary neon-glow' : 'text-slate-500'}`}
        >
          Recherche
        </button>
      </div>

      {subTab === 'rankings' ? <RankingsContent onNavigate={onNavigate} /> : <SearchContent />}
    </div>
  );
};

const WalletScreen = () => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto flex flex-col items-center">
      <div className="w-full relative mb-12">
        <div className="absolute -inset-1 bg-primary/20 rounded-xl blur-xl"></div>
        <div className="relative nft-card-gradient rounded-xl p-6 aspect-[1.58/1] flex flex-col justify-between shadow-2xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-primary text-[10px] font-bold tracking-widest uppercase mb-1 neon-glow">West-Up Member</p>
              <h3 className="text-2xl font-black italic tracking-tighter">ELITE</h3>
            </div>
            <div className="size-10 bg-primary/10 rounded-lg flex items-center justify-center border border-primary/30">
              <span className="material-symbols-outlined text-primary neon-glow">contactless</span>
            </div>
          </div>
          <div className="flex flex-col items-center py-2">
            <div className="size-16 rounded-full bg-primary/10 flex items-center justify-center mb-2 border border-primary/40">
              <span className="material-symbols-outlined text-primary text-3xl neon-glow">sensors</span>
            </div>
            <p className="text-[10px] text-primary font-bold tracking-[0.3em] uppercase neon-glow">Ready to Scan</p>
          </div>
          <div className="flex justify-between items-end">
            <div className="space-y-1">
              <p className="text-slate-400 text-[10px] uppercase font-medium">Card Holder</p>
              <p className="text-sm font-semibold tracking-wide uppercase">{MOCK_USER.name}</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-[10px] uppercase font-medium">ID Number</p>
              <p className="text-sm font-mono tracking-wider">{MOCK_USER.id}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="text-center max-w-xs mb-10">
        <h3 className="text-xl font-bold mb-3">NFC Active</h3>
        <p className="text-slate-400 text-sm leading-relaxed">
          Tap your card at any Westfield terminal to verify rank or spend Westies.
        </p>
      </div>

      <div className="w-full">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-slate-400">Recent Transactions</h4>
          <button className="text-xs text-primary font-bold">See All</button>
        </div>
        <div className="space-y-3">
          {MOCK_TRANSACTIONS.map((tx) => (
            <div key={tx.id} className="bg-primary/5 border border-primary/10 rounded-lg p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="size-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary">{tx.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-bold">{tx.location}</p>
                  <p className="text-[10px] text-slate-500">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-primary font-bold neon-glow">+{tx.amount} W</p>
                <p className="text-[10px] text-slate-500">{tx.type}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const EventsScreen = ({ onNavigate, onSelectBrand }: { onNavigate: (screen: string) => void, onSelectBrand: (brand: string) => void }) => {
  const [subTab, setSubTab] = useState('events');

  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <div className="flex gap-8 mb-8 border-b border-white/5">
        <button 
          onClick={() => setSubTab('events')}
          className={`pb-4 text-xl font-black uppercase tracking-tighter transition-all ${subTab === 'events' ? 'text-primary neon-glow' : 'text-slate-500'}`}
        >
          Events
        </button>
        <button 
          onClick={() => setSubTab('shop')}
          className={`pb-4 text-xl font-black uppercase tracking-tighter transition-all ${subTab === 'shop' ? 'text-primary neon-glow' : 'text-slate-500'}`}
        >
          Digital Shop
        </button>
      </div>

      {subTab === 'events' ? (
        <EventsContent onNavigate={onNavigate} />
      ) : (
        <MarketContent />
      )}
    </div>
  );
};

const EventsContent = ({ onNavigate }: { onNavigate: (screen: string) => void }) => {
  return (
    <div className="space-y-4">
      {MOCK_EVENTS.map((event) => (
        <div 
          key={event.id} 
          className="rounded-2xl overflow-hidden border border-primary/30 shadow-2xl shadow-primary/10 cursor-pointer"
          onClick={() => {
            if (event.id === '1') onNavigate('eventDetail');
            else if (event.id === '2') onNavigate('destockage');
          }}
        >
          <div className="relative nft-card-gradient aspect-[16/8] flex flex-col justify-end p-5 group transition-transform active:scale-[0.98]">
            <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 via-transparent to-transparent z-10"></div>
            <img src={event.image} alt={event.title} className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-luminosity" />
            <div className="relative z-20">
              <div className="flex items-center gap-2 mb-2">
                <span className="px-2 py-0.5 rounded-sm bg-primary text-[9px] font-black text-white tracking-widest uppercase neon-border">{event.type}</span>
              </div>
              <h2 className="text-2xl font-black text-white italic tracking-tighter uppercase neon-glow leading-tight">{event.title}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="material-symbols-outlined text-primary text-xs">calendar_today</span>
                <p className="text-xs text-slate-300 font-bold uppercase tracking-wide">{event.date}</p>
              </div>
            </div>
            <div className="absolute top-4 right-4 z-20 opacity-40 group-hover:opacity-100 transition-opacity">
              <span className="material-symbols-outlined text-primary text-2xl">arrow_forward_ios</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

const DestockageContent = ({ onNavigate, onSelectBrand }: { onNavigate: (screen: string) => void, onSelectBrand: (brand: string) => void }) => {
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Brand Clearances</h1>
        <p className="text-slate-400 text-sm mt-1">Exclusive access to limited drops and stock liquidation.</p>
      </div>

      <div className="space-y-6">
        {/* Nike Clearance Card */}
        <div 
          onClick={() => { onSelectBrand('nike'); onNavigate('inventory'); }}
          className="glass-card rounded-xl p-5 border border-primary/10 bg-card-dark shadow-2xl cursor-pointer active:scale-[0.98] transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="space-y-1 mb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-gold text-sm">stars</span>
                  <p className="text-gold text-[10px] font-bold uppercase tracking-wider">ULTRA-RARE: 8:00 AM</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  <p className="text-primary text-[10px] font-bold uppercase tracking-wider">PREMIUM: 10:00 AM</p>
                </div>
              </div>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Nike Clearance</h3>
              <div className="flex items-center gap-1 text-slate-500 mt-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                <p className="text-xs">La Défense - Paris</p>
              </div>
            </div>
            <div className="w-20 h-20 rounded-lg overflow-hidden border border-primary/20">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnbkLyJ7Ru3CrgKhM7TEjCrG7G1ZXUeLRAnjZfrb3ywAEk5OK1MwF5MuvrOWQANAZEAvc3Y4IOTBfvmEXsKIVWai9TlWAOKbhXI4uk7Ju7KhhV5y6cZB5Y-wAH5byXUgI4CyRYitJYp7jQLgcwqYJzuXIc_RXjpeSPC-Uadp-ZlbS6fZB6NAlnGFlZQhkgxPNqQ22qLTrIussNwCLak2exOj9MIqG1S9oi07K3uovLufON6dxOvyRfhyteqNI9LpEb48FrhlOBAj0" className="w-full h-full object-cover" alt="Map" />
            </div>
          </div>
          <button className="w-full h-11 bg-primary text-white text-xs font-bold uppercase tracking-widest rounded-lg pointer-events-none">
            View Inventory
          </button>
        </div>

        {/* Zara Clearance Card */}
        <div 
          onClick={() => { onSelectBrand('zara'); onNavigate('inventory'); }}
          className="glass-card rounded-xl p-5 border border-primary/10 bg-card-dark shadow-2xl cursor-pointer active:scale-[0.98] transition-all group"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="space-y-1 mb-3">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-gold text-sm">stars</span>
                  <p className="text-gold text-[10px] font-bold uppercase tracking-wider">ULTRA-RARE: 9:00 AM</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-primary text-sm">verified</span>
                  <p className="text-primary text-[10px] font-bold uppercase tracking-wider">PREMIUM: 11:00 AM</p>
                </div>
              </div>
              <h3 className="text-xl font-bold group-hover:text-primary transition-colors">Zara Destockage</h3>
              <div className="flex items-center gap-1 text-slate-500 mt-1">
                <span className="material-symbols-outlined text-sm">location_on</span>
                <p className="text-xs">Le Marais - Paris</p>
              </div>
            </div>
            <div className="w-20 h-20 rounded-lg overflow-hidden border border-primary/20">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnbkLyJ7Ru3CrgKhM7TEjCrG7G1ZXUeLRAnjZfrb3ywAEk5OK1MwF5MuvrOWQANAZEAvc3Y4IOTBfvmEXsKIVWai9TlWAOKbhXI4uk7Ju7KhhV5y6cZB5Y-wAH5byXUgI4CyRYitJYp7jQLgcwqYJzuXIc_RXjpeSPC-Uadp-ZlbS6fZB6NAlnGFlZQhkgxPNqQ22qLTrIussNwCLak2exOj9MIqG1S9oi07K3uovLufON6dxOvyRfhyteqNI9LpEb48FrhlOBAj0" className="w-full h-full object-cover" alt="Map" />
            </div>
          </div>
          <button className="w-full h-11 bg-primary/20 text-primary border border-primary/30 text-xs font-bold uppercase tracking-widest rounded-lg pointer-events-none">
            View Inventory
          </button>
        </div>
      </div>

      {/* Sell Section */}
      <div className="mt-10">
        <div className="relative flex flex-col gap-4 rounded-xl border-2 border-primary bg-primary/5 p-6 overflow-hidden">
          <div className="absolute -right-6 -bottom-6 opacity-10">
            <span className="material-symbols-outlined text-[100px] text-primary">sell</span>
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-primary font-bold">payments</span>
              <p className="text-lg font-black uppercase tracking-tight">SELL YOUR REAL ITEMS</p>
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-[240px] mb-6">
              Sell your real items at the stand to earn <span className="text-primary font-bold italic">WESTIES</span> instantly.
            </p>
            <button 
              onClick={() => onNavigate('eventShop')}
              className="w-full h-12 bg-primary text-white text-sm font-black uppercase tracking-widest rounded-full shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-all"
            >
              Sell Now
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

const DestockageScreen = ({ onNavigate, onSelectBrand }: { onNavigate: (screen: string) => void, onSelectBrand: (brand: string) => void }) => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <DestockageContent onNavigate={onNavigate} onSelectBrand={onSelectBrand} />
    </div>
  );
};

const EventShopScreen = () => {
  const [view, setView] = useState<'sell' | 'donate'>('sell');
  const [selectedAssociation, setSelectedAssociation] = useState<string | null>(null);

  return (
    <div className="pt-24 pb-40 px-6 max-w-md mx-auto">
      <div className="flex border-b border-primary/10 mb-8">
        <button 
          onClick={() => setView('sell')}
          className={`flex-1 pb-4 text-sm font-black uppercase tracking-widest transition-all ${view === 'sell' ? 'text-primary border-b-2 border-primary' : 'text-slate-500'}`}
        >
          Sell
        </button>
        <button 
          onClick={() => setView('donate')}
          className={`flex-1 pb-4 text-sm font-black uppercase tracking-widest transition-all ${view === 'donate' ? 'text-primary border-b-2 border-primary' : 'text-slate-500'}`}
        >
          Donate
        </button>
      </div>

      {view === 'sell' ? (
        <>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {MOCK_MARKET_ITEMS.map((item) => (
              <div key={item.id} className="group relative flex flex-col bg-primary/5 rounded-lg overflow-hidden border border-white/5">
                <div className="aspect-square bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
                <div className="p-3 space-y-2">
                  <div className="flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-[14px] text-primary fill-1">verified</span>
                    <span className="text-[10px] font-bold text-primary tracking-tighter uppercase">Digital Twin Verified</span>
                  </div>
                  <p className="text-sm font-bold line-clamp-1">{item.name}</p>
                  <div className="flex justify-between items-center">
                    <p className="text-xs font-medium text-slate-400">{item.size}</p>
                    <p className="text-sm font-bold text-primary">{item.price} €</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto z-40">
            <button className="w-full py-4 bg-primary text-white font-black uppercase tracking-widest text-xs rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-all flex items-center justify-center gap-3">
              <span className="material-symbols-outlined">add_circle</span>
              AJOUTER UN ARTICLE DE MA COLLECTION
            </button>
          </div>
        </>
      ) : (
        <div className="space-y-6">
          <div className="mb-8">
            <h3 className="text-xl font-bold mb-2">Choose an Association</h3>
            <p className="text-slate-400 text-sm">Select where your donation will go. You will earn Westies for every donation.</p>
          </div>
          
          <div className="space-y-4">
            {MOCK_ASSOCIATIONS.map((assoc) => (
              <div 
                key={assoc.id}
                onClick={() => setSelectedAssociation(assoc.id)}
                className={`glass-card rounded-xl p-4 flex items-center gap-4 border transition-all cursor-pointer ${selectedAssociation === assoc.id ? 'border-primary bg-primary/10' : 'border-white/5 hover:border-primary/30'}`}
              >
                <div className="size-16 rounded-lg overflow-hidden bg-white shrink-0">
                  <img src={assoc.logo} alt={assoc.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white">{assoc.name}</h4>
                  <p className="text-xs text-slate-400 line-clamp-2">{assoc.description}</p>
                </div>
                {selectedAssociation === assoc.id && (
                  <span className="material-symbols-outlined text-primary">check_circle</span>
                )}
              </div>
            ))}
          </div>

          <div className="fixed bottom-24 left-0 right-0 px-6 max-w-md mx-auto z-40">
            <button 
              disabled={!selectedAssociation}
              className={`w-full py-5 font-black uppercase tracking-[0.2em] text-sm rounded-lg transition-all flex items-center justify-center gap-3 ${selectedAssociation ? 'bg-primary text-white shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
            >
              DONATE NOW
              <span className="material-symbols-outlined text-[20px]">volunteer_activism</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const InventoryScreen = ({ brand }: { brand: string }) => {
  const items = MOCK_INVENTORY[brand] || [];
  const brandName = brand.charAt(0).toUpperCase() + brand.slice(1);

  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">{brandName} Inventory</h1>
        <p className="text-slate-400 text-sm mt-1">Preview of items available during the event.</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {items.map((item) => (
          <div key={item.id} className="group relative flex flex-col bg-card-dark rounded-xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all">
            <div className="aspect-square bg-cover bg-center" style={{ backgroundImage: `url(${item.image})` }}></div>
            <div className="p-3 space-y-2">
              <div className="flex items-center gap-1.5">
                {item.verified && (
                  <>
                    <span className="material-symbols-outlined text-[14px] text-primary fill-1">verified</span>
                    <span className="text-[10px] font-bold text-primary tracking-tighter uppercase">Verified</span>
                  </>
                )}
              </div>
              <p className="text-sm font-bold line-clamp-1">{item.name}</p>
              <div className="flex justify-between items-center">
                <p className="text-xs font-medium text-slate-500">{item.size}</p>
                <p className="text-sm font-bold text-primary">{item.price} €</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const EventDetailScreen = () => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto">
      <section className="relative rounded-xl overflow-hidden aspect-[16/10] flex items-end p-6 border border-primary/20 mb-8">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10"></div>
          <img src="https://images.unsplash.com/photo-1539418561314-565804e349c0?auto=format&fit=crop&q=80&w=800" alt="Event" className="w-full h-full object-cover grayscale opacity-60" />
        </div>
        <div className="relative z-20 w-full">
          <div className="inline-block px-3 py-1 bg-primary text-white text-[10px] font-bold tracking-[0.2em] rounded-full mb-3">LIVE EVENT</div>
          <h2 className="text-2xl font-black tracking-tight text-white uppercase neon-glow leading-none">WESTIE HUNT<br/><span className="text-primary">- LA DÉFENSE</span></h2>
          <div className="mt-4 flex items-center gap-2 text-slate-400">
            <span className="material-symbols-outlined text-[18px]">calendar_today</span>
            <span className="text-xs font-medium tracking-wider">MONDAY, APRIL 6, 2026</span>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent"></div>
          <span className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">Mission Brief</span>
        </div>
        <p className="text-slate-400 text-sm leading-relaxed">
          An exclusive <span className="text-white">Easter hunt</span> in the commercial center. Complete specialized challenges to earn <span className="text-white">Westies</span> and unlock premium rewards.
        </p>
      </section>

      <section className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold tracking-tight uppercase">Challenges</h3>
          <span className="text-primary text-[10px] font-black tracking-widest uppercase">3 Available</span>
        </div>
        <div className="space-y-4">
          {MOCK_CHALLENGES.map((challenge) => (
            <div key={challenge.id} className="glass-card rounded-xl p-5 flex items-center justify-between group active:scale-[0.98] transition-all">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary fill-1">{challenge.icon}</span>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold tracking-wider uppercase ${challenge.difficulty === 'EASY' ? 'text-green-500' : challenge.difficulty === 'MEDIUM' ? 'text-orange-500' : 'text-red-500'}`}>{challenge.difficulty}</span>
                    <span className="w-1 h-1 rounded-full bg-slate-700"></span>
                    <span className="text-xs font-bold text-white uppercase">{challenge.title}</span>
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[10px] text-slate-500">REWARD:</span>
                    <span className="text-xs font-bold text-primary">{challenge.reward} WESTIES</span>
                  </div>
                </div>
              </div>
              <span className="material-symbols-outlined text-slate-600 group-hover:text-primary transition-colors">chevron_right</span>
            </div>
          ))}
        </div>
      </section>

      <section className="relative overflow-hidden rounded-xl bg-gradient-to-br from-red-950 to-black p-6 border border-primary/30">
        <div className="absolute -right-12 -top-12 w-48 h-48 bg-primary/10 blur-[60px] rounded-full"></div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary fill-1">volunteer_activism</span>
            <h3 className="text-sm font-black tracking-[0.2em] uppercase text-white">DONATE FOR A CAUSE</h3>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed">
            An association for children is present in the center. Donate chocolate to children and win <span className="text-white font-bold">200 Westies</span> instantly.
          </p>
          <button className="w-full py-4 bg-primary hover:bg-red-700 text-white font-bold uppercase tracking-widest text-xs rounded-lg transition-all active:scale-95 shadow-lg shadow-primary/20">
            DONATE NOW
          </button>
        </div>
      </section>
    </div>
  );
};

const SeasonDetailScreen = () => {
  return (
    <div className="pt-24 pb-32 px-6 max-w-md mx-auto space-y-10">
      <section>
        <span className="text-[10px] tracking-[0.2em] text-slate-500 font-bold uppercase">Archive_S04_Live</span>
        <h1 className="text-5xl font-black tracking-tighter text-primary neon-glow uppercase leading-none">COMMUNAUTÉ</h1>
      </section>

      {/* Season 4 Card */}
      <section className="glass-card border border-white/10 rounded-xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[240px]">
        <div className="absolute top-4 right-4 opacity-20">
          <span className="material-symbols-outlined text-primary text-4xl">rocket_launch</span>
        </div>
        <div>
          <h2 className="text-3xl font-black tracking-tight text-white uppercase mb-2 italic">SAISON 4</h2>
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
            <span className="text-[10px] font-bold text-primary uppercase tracking-widest">LIVE COUNTDOWN</span>
          </div>
        </div>
        <div className="flex gap-6 items-end mt-8">
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black text-white">12</span>
            <span className="text-lg font-light text-slate-400">d</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-5xl font-black text-white">04</span>
            <span className="text-lg font-light text-slate-400">h</span>
          </div>
          <div className="ml-auto">
            <button className="bg-primary text-white font-bold px-4 py-3 rounded-lg shadow-[0_0_20px_rgba(255,0,0,0.4)] active:scale-95 transition-transform uppercase text-xs tracking-tighter">
              DÉCOUVREZ VOTRE RANG
            </button>
          </div>
        </div>
      </section>

      {/* Prize Pool */}
      <section className="bg-white/5 border border-white/5 rounded-xl p-6">
        <span className="text-[10px] text-slate-500 mb-6 tracking-widest uppercase font-bold block">Global Prize Pool</span>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-primary/5 border border-primary/20 rounded-lg shadow-[0_0_15px_rgba(255,0,0,0.1)]">
            <div className="flex flex-col">
              <span className="text-[10px] text-primary font-bold uppercase">LEGENDARY</span>
              <span className="text-xl font-black text-white uppercase italic">TOP 1</span>
            </div>
            <span className="text-3xl font-black text-primary tracking-tighter">+5,000 W</span>
          </div>
          <div className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-lg">
            <div className="flex flex-col">
              <span className="text-[10px] text-slate-400 font-bold uppercase">ELITE</span>
              <span className="text-xl font-black text-white uppercase italic">TOP 10</span>
            </div>
            <span className="text-2xl font-black text-white/80 tracking-tighter">+1,000 W</span>
          </div>
        </div>
      </section>

      {/* Friends Rankings */}
      <section className="space-y-6">
        <div className="flex items-center justify-between border-b border-white/5 pb-4">
          <h2 className="text-xl font-black tracking-tight text-white uppercase italic">CLASSEMENT DE MES AMIS</h2>
          <div className="flex items-center gap-2">
             <button className="flex items-center gap-1 px-2 py-1 rounded-full border border-primary/40 bg-primary/5 text-[8px] font-bold text-primary uppercase">
                <span className="material-symbols-outlined text-xs">person_add</span>
                AJOUTER DES AMIS
             </button>
             <span className="text-[8px] text-slate-500 uppercase font-bold">Updating live...</span>
          </div>
        </div>

        <div className="space-y-3">
          {/* Rank 1 */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-4">
              <span className="text-xl font-black text-slate-600 w-6 italic">01</span>
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10">
                <img src={MOCK_FRIENDS[0].avatar} className="w-full h-full object-cover" alt="Friend" />
              </div>
              <div>
                <p className="font-bold text-white uppercase tracking-tight">FELIX_VR</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Pro Hunter • Tier 5</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black text-white">42,900</p>
              <p className="text-[9px] text-primary font-bold uppercase tracking-widest">+12% WEEK</p>
            </div>
          </div>

          {/* Self Rank 2 */}
          <div className="flex items-center justify-between p-5 rounded-xl bg-primary/10 border-2 border-primary shadow-[0_0_20px_rgba(255,0,0,0.2)] relative overflow-hidden">
            <div className="absolute -right-4 top-1/2 -translate-y-1/2 rotate-12 opacity-10">
              <span className="text-7xl font-black text-primary uppercase italic">RARE</span>
            </div>
            <div className="flex items-center gap-4 relative z-10">
              <span className="text-2xl font-black text-primary w-6 italic">02</span>
              <div className="relative">
                <div className="w-14 h-14 rounded-lg overflow-hidden border-2 border-primary shadow-[0_0_15px_rgba(255,0,0,0.3)]">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuC6KtI_ksIYc5Ibw-QE42kEjpOi5ibF6dFSP5YNgo5tFxvg_oLWM2pZ49QW_nnfai1lyEposVKKIy9wGUOphuShoS16p-z9Sph2SE7-brQTzGd8kX3Vw6iKD3SSbyiZUzuPIn-bxiVqxkIDf7u3O2LsT3voZNCQyL6-pb9zYLZK1MRg-7gFBak2Qv5bq9LqmGt29mJbNvmriIJCBeRG-rXjw44tCjSVOezhxElo8GXtDDYzk1mZe7hb-W19KRtgVy9yU_oqL1eFlrw" className="w-full h-full object-cover" alt="User" />
                </div>
                <span className="absolute -bottom-2 -right-2 bg-primary text-white text-[8px] font-black px-1.5 py-0.5 rounded uppercase">YOU</span>
              </div>
              <div>
                <p className="text-lg font-black text-white uppercase tracking-tight italic">ZAZOUILLE</p>
                <p className="text-[10px] text-primary font-black uppercase tracking-widest">STATUS: ELITE SCINNER</p>
              </div>
            </div>
            <div className="text-right relative z-10">
              <p className="text-3xl font-black text-white tracking-tighter">38,150</p>
              <p className="text-[10px] text-primary font-bold uppercase tracking-widest">RARE GROWTH</p>
            </div>
          </div>

          {/* Rank 3 */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5">
            <div className="flex items-center gap-4">
              <span className="text-xl font-black text-slate-600 w-6 italic">03</span>
              <div className="w-12 h-12 rounded-lg overflow-hidden border border-white/10">
                <img src={MOCK_FRIENDS[1].avatar} className="w-full h-full object-cover" alt="Friend" />
              </div>
              <div>
                <p className="font-bold text-white uppercase tracking-tight">LUNA_GRID</p>
                <p className="text-[10px] text-slate-500 uppercase font-bold">Digital Nomad • Tier 4</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-black text-white">35,400</p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest">+4% WEEK</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="grid grid-cols-2 gap-4 pt-4">
        <div className="border-l-2 border-primary pl-4 py-2">
          <p className="text-[10px] text-slate-500 uppercase font-bold">ACTIVE_NODES</p>
          <p className="text-xl font-bold text-white">1,248</p>
        </div>
        <div className="border-l-2 border-white/10 pl-4 py-2">
          <p className="text-[10px] text-slate-500 uppercase font-bold">GLOBAL_VOL</p>
          <p className="text-xl font-bold text-white">842.1M</p>
        </div>
        <div className="border-l-2 border-white/10 pl-4 py-2">
          <p className="text-[10px] text-slate-500 uppercase font-bold">S04_REWARD</p>
          <p className="text-xl font-bold text-white">450K W</p>
        </div>
        <div className="border-l-2 border-white/10 pl-4 py-2">
          <p className="text-[10px] text-slate-500 uppercase font-bold">NETWORK_LAT</p>
          <p className="text-xl font-bold text-white">14ms</p>
        </div>
      </section>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [currentScreen, setCurrentScreen] = useState('home');
  const [selectedBrand, setSelectedBrand] = useState('nike');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'levelDetails':
        return <LevelDetailsScreen onBack={() => setCurrentScreen('home')} />;
      case 'projectDetail':
        return <ProjectDetailScreen onNavigate={setCurrentScreen} />;
      case 'contribution':
        return <ContributionScreen onBack={() => setCurrentScreen('projectDetail')} />;
      case 'eventDetail':
        return <EventDetailScreen />;
      case 'destockage':
        return <DestockageScreen onNavigate={setCurrentScreen} onSelectBrand={setSelectedBrand} />;
      case 'eventShop':
        return <EventShopScreen />;
      case 'inventory':
        return <InventoryScreen brand={selectedBrand} />;
      case 'community':
        return <CommunityScreen onNavigate={setCurrentScreen} />;
      case 'seasonDetail':
        return <SeasonDetailScreen />;
      default:
        switch (activeTab) {
          case 'home': return <HomeScreen onNavigate={setCurrentScreen} />;
          case 'community': return <CommunityScreen onNavigate={setCurrentScreen} />;
          case 'invest': return <InvestScreen onNavigate={setCurrentScreen} />;
          case 'wallet': return <WalletScreen />;
          case 'events': return <EventsScreen onNavigate={setCurrentScreen} onSelectBrand={setSelectedBrand} />;
          default: return <HomeScreen onNavigate={setCurrentScreen} />;
        }
    }
  };

  const getTitle = () => {
    if (currentScreen === 'levelDetails') return 'Levels';
    if (currentScreen === 'projectDetail') return 'Project';
    if (currentScreen === 'contribution') return 'Block Westies';
    if (currentScreen === 'eventDetail') return 'Easter Hunt';
    if (currentScreen === 'destockage') return 'Destockage - La Défense';
    if (currentScreen === 'eventShop') return 'Seconde Main';
    if (currentScreen === 'inventory') return 'Inventory';
    if (currentScreen === 'seasonDetail') return 'COMMUNAUTÉ';
    switch (activeTab) {
      case 'home': return 'WEST-UP';
      case 'community': return 'COMMUNAUTÉ';
      case 'invest': return 'Réinvestir';
      case 'wallet': return 'WEST-UP Wallet';
      case 'events': return 'Événements';
      default: return 'WEST-UP';
    }
  };

  const handleBack = () => {
    if (currentScreen === 'levelDetails') setCurrentScreen('home');
    else if (currentScreen === 'projectDetail') setCurrentScreen('home');
    else if (currentScreen === 'contribution') setCurrentScreen('projectDetail');
    else if (currentScreen === 'eventDetail') setCurrentScreen('home');
    else if (currentScreen === 'destockage') setCurrentScreen('home');
    else if (currentScreen === 'eventShop') setCurrentScreen('destockage');
    else if (currentScreen === 'inventory') setCurrentScreen('destockage');
    else if (currentScreen === 'seasonDetail') setCurrentScreen('home');
  };

  const isChildScreen = ['levelDetails', 'projectDetail', 'contribution', 'eventDetail', 'destockage', 'eventShop', 'inventory', 'seasonDetail'].includes(currentScreen);

  return (
    <div className="min-h-screen bg-background-dark text-white selection:bg-primary/30">
      <TopNav 
        title={getTitle()} 
        onBack={isChildScreen ? handleBack : undefined}
        showSettings={activeTab === 'wallet'}
      />
      
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen + activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {!['contribution'].includes(currentScreen) && (
        <BottomNav activeTab={activeTab} setActiveTab={(tab) => {
          setActiveTab(tab);
          setCurrentScreen('home');
        }} />
      )}
    </div>
  );
}
