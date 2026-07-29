/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { CommercialPlayer } from './components/CommercialPlayer';
import { InstagramReelsStudio } from './components/InstagramReelsStudio';
import { LiveSimulator } from './components/LiveSimulator';
import { VoiceoverStudio } from './components/VoiceoverStudio';
import { AIPromptsView } from './components/AIPromptsView';
import { EarningsCalculator } from './components/EarningsCalculator';
import { SetupGuide } from './components/SetupGuide';
import { VehicleType } from './types';
import { Zap, Shield, Heart } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('instagram');
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>('auto');
  const [isAutoClickActive, setIsAutoClickActive] = useState<boolean>(true);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedVehicle={selectedVehicle}
        setSelectedVehicle={setSelectedVehicle}
        isAutoClickActive={isAutoClickActive}
        setIsAutoClickActive={setIsAutoClickActive}
      />

      {/* Main Content Area */}
      <main className="flex-1 pb-16">
        {activeTab === 'simulator' && (
          <LiveSimulator
            selectedVehicle={selectedVehicle}
            setSelectedVehicle={setSelectedVehicle}
            isAutoClickActive={isAutoClickActive}
            setIsAutoClickActive={setIsAutoClickActive}
          />
        )}
        {activeTab === 'video' && <CommercialPlayer />}
        {activeTab === 'instagram' && <InstagramReelsStudio />}
        {activeTab === 'voiceover' && <VoiceoverStudio />}
        {activeTab === 'prompts' && <AIPromptsView />}
        {activeTab === 'calculator' && <EarningsCalculator />}
        {activeTab === 'setup' && <SetupGuide />}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-xs text-slate-400 space-y-2">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-amber-500 flex items-center justify-center text-slate-950">
            <Zap className="w-3.5 h-3.5 fill-slate-950" />
          </div>
          <span className="font-extrabold text-white text-sm">SuperClicker Auto-Accept Assistant</span>
        </div>
        <p>Built for Rapido, Auto & Taxi Drivers • 100% Fast Accept Technology</p>
        <p className="text-[10px] text-slate-500">© 2026 SuperClicker Inc. All rights reserved.</p>
      </footer>

    </div>
  );
}

