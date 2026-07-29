import React, { useState, useEffect } from 'react';
import { Zap, Smartphone, Bike, Car, Play, Pause, RefreshCw, CheckCircle2, TrendingUp, Clock, DollarSign, Shield, Filter } from 'lucide-react';
import { VehicleType, RideRequest, DriverStats } from '../types';
import { SAMPLE_RIDES } from '../data';

interface LiveSimulatorProps {
  selectedVehicle: VehicleType;
  setSelectedVehicle: (v: VehicleType) => void;
  isAutoClickActive: boolean;
  setIsAutoClickActive: React.Dispatch<React.SetStateAction<boolean>>;
}

export const LiveSimulator: React.FC<LiveSimulatorProps> = ({
  selectedVehicle,
  setSelectedVehicle,
  isAutoClickActive,
  setIsAutoClickActive
}) => {
  const [rides, setRides] = useState<RideRequest[]>(SAMPLE_RIDES);
  const [clickSpeed, setClickSpeed] = useState<number>(0.05); // seconds
  const [minFare, setMinFare] = useState<number>(100);
  const [stats, setStats] = useState<DriverStats>({
    totalRidesAccepted: 142,
    timeSavedMinutes: 270,
    extraEarningsINR: 1250,
    activeStreakDays: 14
  });
  const [simulationStatus, setSimulationStatus] = useState<string>('Ready for incoming rides...');

  // Simulate incoming rides periodically when auto-click is active
  useEffect(() => {
    let timer: any;
    if (isAutoClickActive) {
      timer = setInterval(() => {
        // Generate a new random ride request
        const names = ['Karthik Raja', 'Deepak Kumar', 'Suresh Babu', 'Meena Kumari', 'Vigneshwaran', 'Selvam'];
        const locations = [
          { pickup: 'Central Bus Stand', dropoff: 'IT Park Gate 1', fare: 240, dist: '4.5 km' },
          { pickup: 'Railway Junction P1', dropoff: 'Mega Mall', fare: 310, dist: '6.2 km' },
          { pickup: 'Airport Arrival', dropoff: 'Grand Hotel', fare: 680, dist: '12.5 km' },
          { pickup: 'Beach Road Square', dropoff: 'University Campus', fare: 150, dist: '2.8 km' }
        ];

        const randomLoc = locations[Math.floor(Math.random() * locations.length)];
        const randomName = names[Math.floor(Math.random() * names.length)];

        const newRide: RideRequest = {
          id: 'ride-' + Date.now(),
          customerName: randomName,
          pickup: randomLoc.pickup,
          dropoff: randomLoc.dropoff,
          fare: randomLoc.fare,
          distance: randomLoc.dist,
          vehicleType: selectedVehicle,
          timeAgo: 'Just now',
          status: 'pending'
        };

        setRides((prev) => [newRide, ...prev.slice(0, 4)]);

        // If auto-click is active and fare >= minFare, auto-accept immediately!
        if (newRide.fare >= minFare) {
          setSimulationStatus(`⚡ Auto-clicked & Accepted ride for ${newRide.customerName} (₹${newRide.fare}) in ${clickSpeed}s!`);
          
          setTimeout(() => {
            setRides((current) =>
              current.map((r) => (r.id === newRide.id ? { ...r, status: 'accepted' } : r))
            );
            setStats((prevStats) => ({
              ...prevStats,
              totalRidesAccepted: prevStats.totalRidesAccepted + 1,
              timeSavedMinutes: prevStats.timeSavedMinutes + 2,
              extraEarningsINR: prevStats.extraEarningsINR + Math.round(newRide.fare * 0.15)
            }));
          }, clickSpeed * 1000);
        } else {
          setSimulationStatus(`⚠️ Ride fare ₹${newRide.fare} below min threshold (₹${minFare}). Skipped.`);
          setTimeout(() => {
            setRides((current) =>
              current.map((r) => (r.id === newRide.id ? { ...r, status: 'rejected' } : r))
            );
          }, 1000);
        }
      }, 5000);
    } else {
      setSimulationStatus('Auto-Clicker Paused. Toggle ON to start auto-accepting.');
    }

    return () => clearInterval(timer);
  }, [isAutoClickActive, selectedVehicle, minFare, clickSpeed]);

  const handleManualAccept = (id: string) => {
    setRides((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'accepted' } : r))
    );
    setStats((prev) => ({
      ...prev,
      totalRidesAccepted: prev.totalRidesAccepted + 1,
      extraEarningsINR: prev.extraEarningsINR + 50
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Top Banner & Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Rides Auto-Accepted</div>
            <div className="text-2xl font-black text-white">{stats.totalRidesAccepted}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Time Saved</div>
            <div className="text-2xl font-black text-white">{stats.timeSavedMinutes} mins</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
            <DollarSign className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Extra Earnings</div>
            <div className="text-2xl font-black text-emerald-400">₹{stats.extraEarningsINR}</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex items-center space-x-4">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-400 font-medium">Active Streak</div>
            <div className="text-2xl font-black text-white">{stats.activeStreakDays} Days</div>
          </div>
        </div>

      </div>

      {/* Main Simulator Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Control Panel & Settings */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Shield className="w-5 h-5 text-amber-500" />
                <span>Auto-Clicker Controls</span>
              </h3>
              <p className="text-xs text-slate-400">Configure instant tap speeds and vehicle modes</p>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-bold ${
              isAutoClickActive ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-slate-800 text-slate-400'
            }`}>
              {isAutoClickActive ? 'ACTIVE ⚡' : 'PAUSED'}
            </div>
          </div>

          {/* Vehicle Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Select Vehicle Fleet</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { id: 'bike', label: 'Rapido Bike', icon: Bike },
                { id: 'auto', label: 'Auto Rickshaw', icon: () => <span className="text-lg">🛺</span> },
                { id: 'taxi', label: 'Taxi Car', icon: Car }
              ].map((v) => {
                const Icon = v.icon;
                const isSelected = selectedVehicle === v.id;
                return (
                  <button
                    key={v.id}
                    onClick={() => setSelectedVehicle(v.id as VehicleType)}
                    className={`p-3 rounded-2xl border flex flex-col items-center justify-center space-y-2 transition-all ${
                      isSelected
                        ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-lg shadow-amber-500/20'
                        : 'bg-slate-950 text-slate-300 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-xs">{v.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Click Speed Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Auto-Accept Speed</span>
              <span className="text-amber-400 font-mono">{clickSpeed} seconds (Instant)</span>
            </div>
            <input
              type="range"
              min="0.01"
              max="0.5"
              step="0.01"
              value={clickSpeed}
              onChange={(e) => setClickSpeed(parseFloat(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0.01s (Hyper)</span>
              <span>0.25s (Normal)</span>
              <span>0.5s (Safe)</span>
            </div>
          </div>

          {/* Minimum Fare Filter */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-bold">
              <span className="text-slate-300">Minimum Fare Filter</span>
              <span className="text-emerald-400 font-mono">₹{minFare}</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              step="10"
              value={minFare}
              onChange={(e) => setMinFare(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            <p className="text-[11px] text-slate-400">Rides below ₹{minFare} will be automatically skipped to maximize earnings.</p>
          </div>

          {/* Status Live Feed */}
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-2">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Live System Log</div>
            <div className="text-xs font-mono text-amber-300 bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20">
              {simulationStatus}
            </div>
          </div>

          <button
            onClick={() => setIsAutoClickActive(!isAutoClickActive)}
            className={`w-full py-3.5 rounded-2xl font-extrabold text-sm tracking-wide shadow-lg transition-all flex items-center justify-center space-x-2 ${
              isAutoClickActive
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-red-500/30'
                : 'bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 shadow-amber-500/30'
            }`}
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>{isAutoClickActive ? 'STOP AUTO-CLICKER' : 'START AUTO-CLICKER NOW'}</span>
          </button>

        </div>

        {/* Right: Ride Request Simulator Display */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-6">
          
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                <Smartphone className="w-5 h-5 text-amber-500" />
                <span>Simulated Ride Feed ({selectedVehicle.toUpperCase()})</span>
              </h3>
              <p className="text-xs text-slate-400">Incoming ride requests from Rapido / Uber / Ola simulation</p>
            </div>
            <button
              onClick={() => {
                const manualRide: RideRequest = {
                  id: 'ride-' + Date.now(),
                  customerName: 'Test Passenger',
                  pickup: 'Central Square',
                  dropoff: 'Tech Boulevard',
                  fare: 290,
                  distance: '5.1 km',
                  vehicleType: selectedVehicle,
                  timeAgo: 'Just now',
                  status: 'pending'
                };
                setRides([manualRide, ...rides]);
              }}
              className="text-xs bg-slate-800 hover:bg-slate-700 text-white font-bold px-3 py-1.5 rounded-xl border border-slate-700 transition"
            >
              + Simulate Ride
            </button>
          </div>

          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {rides.map((ride) => {
              const isAccepted = ride.status === 'accepted';
              const isRejected = ride.status === 'rejected';

              return (
                <div
                  key={ride.id}
                  className={`p-5 rounded-2xl border transition-all space-y-3 ${
                    isAccepted
                      ? 'bg-emerald-500/10 border-emerald-500/50 shadow-lg shadow-emerald-500/10'
                      : isRejected
                      ? 'bg-red-500/5 border-red-500/30 opacity-60'
                      : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                      <span className="text-xs font-bold text-white">{ride.customerName}</span>
                      <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono">
                        {ride.distance}
                      </span>
                    </div>
                    <div className="text-lg font-black text-emerald-400">₹{ride.fare}</div>
                  </div>

                  <div className="space-y-1 text-xs text-slate-300">
                    <div className="flex items-center space-x-2">
                      <span className="text-amber-400">📍 Pickup:</span>
                      <span className="font-medium text-white">{ride.pickup}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-emerald-400">🏁 Drop:</span>
                      <span className="font-medium text-white">{ride.dropoff}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                    <span className="text-[11px] text-slate-400 font-mono">{ride.timeAgo}</span>

                    {isAccepted ? (
                      <span className="bg-emerald-500 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-xl flex items-center space-x-1 shadow">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>AUTO-ACCEPTED</span>
                      </span>
                    ) : isRejected ? (
                      <span className="bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded-xl">
                        SKIPPED (below ₹{minFare})
                      </span>
                    ) : (
                      <button
                        onClick={() => handleManualAccept(ride.id)}
                        className="bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-extrabold px-4 py-1.5 rounded-xl shadow transition"
                      >
                        Accept Now
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
};
