import React from 'react';
import { Zap, Play, Smartphone, Mic, Video, Calculator, Settings, ShieldCheck, Instagram } from 'lucide-react';
import { VehicleType } from '../types';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedVehicle: VehicleType;
  setSelectedVehicle: (v: VehicleType) => void;
  isAutoClickActive: boolean;
  setIsAutoClickActive: React.Dispatch<React.SetStateAction<boolean>>;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  selectedVehicle,
  setSelectedVehicle,
  isAutoClickActive,
  setIsAutoClickActive
}) => {
  return (
    <header className="bg-slate-900 text-white sticky top-0 z-50 shadow-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('simulator')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-yellow-400 flex items-center justify-center shadow-lg shadow-amber-500/30">
              <Zap className="w-6 h-6 text-slate-950 fill-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-amber-400 via-yellow-200 to-white bg-clip-text text-transparent">
                  SuperClicker
                </h1>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full font-medium border border-amber-500/30">
                  v2.4 Pro
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Lightning Auto-Accept for Drivers</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <nav className="hidden md:flex items-center space-x-1">
            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'simulator'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Live Simulator</span>
            </button>

            <button
              onClick={() => setActiveTab('video')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'video'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Play className="w-4 h-4" />
              <span>30s Video Flow</span>
            </button>

            <button
              onClick={() => setActiveTab('instagram')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'instagram'
                  ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-md shadow-pink-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Instagram className="w-4 h-4 text-pink-400" />
              <span>Instagram Reel</span>
            </button>

            <button
              onClick={() => setActiveTab('voiceover')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'voiceover'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Mic className="w-4 h-4" />
              <span>Voiceover Script</span>
            </button>

            <button
              onClick={() => setActiveTab('prompts')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'prompts'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>AI Video Prompts</span>
            </button>

            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'calculator'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Calculator className="w-4 h-4" />
              <span>Earnings</span>
            </button>

            <button
              onClick={() => setActiveTab('setup')}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all flex items-center space-x-2 ${
                activeTab === 'setup'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              <span>Setup Guide</span>
            </button>
          </nav>

          {/* Quick Vehicle & Master Switch */}
          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                onClick={() => setSelectedVehicle('bike')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  selectedVehicle === 'bike' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                🛵 Bike
              </button>
              <button
                onClick={() => setSelectedVehicle('auto')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  selectedVehicle === 'auto' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                🛺 Auto
              </button>
              <button
                onClick={() => setSelectedVehicle('taxi')}
                className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                  selectedVehicle === 'taxi' ? 'bg-amber-500 text-slate-950 shadow' : 'text-slate-400 hover:text-white'
                }`}
              >
                🚗 Taxi
              </button>
            </div>

            <button
              onClick={() => setIsAutoClickActive(!isAutoClickActive)}
              className={`relative inline-flex h-7 w-14 items-center rounded-full transition-colors focus:outline-none ${
                isAutoClickActive ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <span
                className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                  isAutoClickActive ? 'translate-x-8' : 'translate-x-1'
                }`}
              />
              <span className="sr-only">Toggle Auto-Click</span>
            </button>
          </div>

        </div>

        {/* Mobile Navigation Bar */}
        <div className="flex md:hidden overflow-x-auto py-2 space-x-2 border-t border-slate-800 no-scrollbar">
          {[
            { id: 'simulator', label: 'Simulator', icon: Smartphone },
            { id: 'video', label: '30s Video', icon: Play },
            { id: 'instagram', label: 'Instagram Reel', icon: Instagram },
            { id: 'voiceover', label: 'Voiceover', icon: Mic },
            { id: 'prompts', label: 'AI Prompts', icon: Video },
            { id: 'calculator', label: 'Earnings', icon: Calculator },
            { id: 'setup', label: 'Setup', icon: ShieldCheck }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center space-x-1.5 ${
                  activeTab === tab.id
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </header>
  );
};
