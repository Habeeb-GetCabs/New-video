import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Clock, CheckCircle2, Shield } from 'lucide-react';

export const EarningsCalculator: React.FC = () => {
  const [dailyRides, setDailyRides] = useState<number>(15);
  const [avgFare, setAvgFare] = useState<number>(200);
  const [missedRidesPercent, setMissedRidesPercent] = useState<number>(25);

  // Calculations
  const missedRidesCount = Math.round(dailyRides * (missedRidesPercent / 100));
  const extraMonthlyEarnings = missedRidesCount * avgFare * 26; // 26 working days
  const timeSavedHoursPerMonth = Math.round((missedRidesCount * 26 * 1.5) / 60);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-emerald-950 rounded-3xl p-8 text-white shadow-2xl border border-emerald-500/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-emerald-500/30">
            <Calculator className="w-3.5 h-3.5" />
            <span>Driver Income Booster Calculator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Calculate Your Extra Earnings
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            See how much extra income you make every month by never missing a booking with SuperClicker's instant auto-accept.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Controls */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white flex items-center space-x-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            <span>Your Daily Driving Stats</span>
          </h3>

          {/* Slider 1 */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Average Daily Rides</span>
              <span className="text-amber-400 font-mono">{dailyRides} rides/day</span>
            </div>
            <input
              type="range"
              min="5"
              max="40"
              step="1"
              value={dailyRides}
              onChange={(e) => setDailyRides(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
          </div>

          {/* Slider 2 */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Average Fare per Trip</span>
              <span className="text-emerald-400 font-mono">₹{avgFare}</span>
            </div>
            <input
              type="range"
              min="100"
              max="600"
              step="20"
              value={avgFare}
              onChange={(e) => setAvgFare(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
          </div>

          {/* Slider 3 */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Estimated Missed Rides (Manual Tap Delay)</span>
              <span className="text-purple-400 font-mono">{missedRidesPercent}%</span>
            </div>
            <input
              type="range"
              min="10"
              max="50"
              step="5"
              value={missedRidesPercent}
              onChange={(e) => setMissedRidesPercent(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-purple-500"
            />
            <p className="text-[11px] text-slate-400">Drivers typically miss 20-30% of incoming ride alerts due to phone lock, sunlight glare, or slow tapping.</p>
          </div>
        </div>

        {/* Results Card */}
        <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
              PROJECTED MONTHLY GAIN
            </span>
            <span className="text-xs text-slate-400 font-mono">26 Working Days</span>
          </div>

          <div className="space-y-2">
            <div className="text-xs text-slate-400 font-medium">Extra Monthly Income Boost</div>
            <div className="text-4xl sm:text-5xl font-black text-emerald-400 tracking-tight">
              ₹{extraMonthlyEarnings.toLocaleString('en-IN')}
            </div>
            <p className="text-xs text-slate-300">
              By automatically capturing <span className="text-white font-bold">{missedRidesCount} additional rides</span> every single day instantly.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800">
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400">Time Saved</div>
              <div className="text-xl font-black text-white">{timeSavedHoursPerMonth} hrs/mo</div>
            </div>
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-[11px] text-slate-400">Acceptance Rate</div>
              <div className="text-xl font-black text-emerald-400">99.8%</div>
            </div>
          </div>

          <button
            onClick={() => alert('SuperClicker downloaded successfully! Ready to boost earnings.')}
            className="w-full py-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm tracking-wide shadow-xl shadow-emerald-500/20 transition"
          >
            Download SuperClicker & Start Earning
          </button>
        </div>

      </div>

    </div>
  );
};
