import React from 'react';
import { ShieldCheck, Smartphone, CheckCircle2, Download, HelpCircle, AlertCircle } from 'lucide-react';

export const SetupGuide: React.FC = () => {
  const steps = [
    {
      step: 1,
      title: 'Download & Install SuperClicker APK',
      desc: 'Download SuperClicker from the official website or Google Play Store. Tap APK to install on your smartphone mounted on your bike/auto handlebar.'
    },
    {
      step: 2,
      title: 'Enable Accessibility Service Permission',
      desc: 'Open SuperClicker, go to Settings, and enable Android Accessibility Permission. This allows SuperClicker to detect ride alerts on Rapido, Uber, and Ola apps.'
    },
    {
      step: 3,
      title: 'Select Vehicle & Minimum Fare',
      desc: 'Choose your vehicle type (Rapido Bike, Auto Rickshaw, or Taxi) and set your minimum fare filter (e.g., ₹100).'
    },
    {
      step: 4,
      title: 'Turn On SuperClicker & Drive!',
      desc: 'Tap Start Auto-Clicker. Now when a trip arrives, SuperClicker will instantly tap and accept it in 0.05 seconds before anyone else!'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 rounded-3xl p-8 text-white shadow-2xl border border-amber-500/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/30">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Driver Setup & Accessibility Guide</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            How to Setup SuperClicker in 2 Minutes
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Follow these simple steps to configure SuperClicker on your Android smartphone for lightning-fast ride acceptance.
          </p>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {steps.map((s) => (
          <div key={s.step} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 font-black text-lg flex items-center justify-center shadow-lg shadow-amber-500/20">
                0{s.step}
              </div>
              <h3 className="text-base font-bold text-white">{s.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
            </div>
            <div className="pt-2 border-t border-slate-800 text-[11px] text-amber-400 font-semibold flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Step Verified</span>
            </div>
          </div>
        ))}
      </div>

      {/* Download & Play Store Badge Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="space-y-2 text-center sm:text-left">
          <h3 className="text-xl font-extrabold text-white">Ready to never miss a ride?</h3>
          <p className="text-xs text-slate-400">Join over 25,000+ Rapido, Auto, and Taxi drivers using SuperClicker daily.</p>
        </div>
        <button
          onClick={() => alert('Downloading SuperClicker v2.4 APK...')}
          className="bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold px-8 py-4 rounded-2xl shadow-xl shadow-amber-500/20 flex items-center space-x-2 transition"
        >
          <Download className="w-5 h-5" />
          <span>Download APK (v2.4)</span>
        </button>
      </div>

    </div>
  );
};
