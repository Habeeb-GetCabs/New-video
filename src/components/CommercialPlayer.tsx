import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Zap, CheckCircle2, Smartphone, Bike, Car } from 'lucide-react';
import { COMMERCIAL_SCENES } from '../data';
import { VehicleType } from '../types';

export const CommercialPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [selectedSceneId, setSelectedSceneId] = useState<number>(1);
  const [activeVehicleTab, setActiveVehicleTab] = useState<VehicleType>('auto');

  const DURATION = 30; // 30 seconds

  // Timer for video playback simulation
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= DURATION) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Update current scene based on time
  useEffect(() => {
    const currentScene = COMMERCIAL_SCENES.find(
      (s) => currentTime >= s.start && currentTime < s.end
    );
    if (currentScene) {
      setSelectedSceneId(currentScene.id);
    }
  }, [currentTime]);

  const activeScene = COMMERCIAL_SCENES.find((s) => s.id === selectedSceneId) || COMMERCIAL_SCENES[0];

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);
  };

  const speakTamil = (text: string) => {
    if ('speechSynthesis' in window && !isMuted) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ta-IN';
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-amber-950 rounded-3xl p-8 text-white shadow-2xl border border-amber-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-amber-500/20 text-amber-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-amber-500/30">
            <Sparkles className="w-3.5 h-3.5" />
            <span>30-Second Promotional Video Flow & Commercial Suite</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            SuperClicker Commercial Preview
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Experience the 30-second commercial workflow featuring instant auto-accept for Rapido, Auto, and Taxi drivers, complete with Tamil voiceover scripts and AI video prompt sequences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive Video Player Stage */}
        <div className="lg:col-span-7 bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-6">
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                LIVE 30s PREVIEW PLAYER
              </span>
            </div>
            <div className="flex items-center space-x-2 text-xs font-mono bg-slate-800 px-3 py-1 rounded-lg text-amber-400 border border-slate-700">
              <span>{currentTime.toFixed(1)}s</span>
              <span>/</span>
              <span>30.0s</span>
            </div>
          </div>

          {/* Simulated Mobile Device Display */}
          <div className="relative aspect-[9/16] max-h-[500px] w-full max-w-[280px] mx-auto bg-slate-950 rounded-[40px] border-4 border-slate-800 p-3 shadow-2xl flex flex-col justify-between overflow-hidden">
            
            {/* Notch */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-28 h-4 bg-slate-900 rounded-full z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-950 mr-2" />
              <div className="w-8 h-1 rounded-full bg-slate-800" />
            </div>

            {/* Screen Content based on Current Time / Scene */}
            <div className="relative z-20 flex-1 mt-6 flex flex-col justify-between text-white overflow-hidden rounded-3xl p-4 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800">
              
              {/* App Bar */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <div className="flex items-center space-x-1 text-amber-400 font-bold">
                  <Zap className="w-3.5 h-3.5 fill-amber-400" />
                  <span>SuperClicker Active</span>
                </div>
                <span className="bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded text-[10px] font-bold">
                  ONLINE
                </span>
              </div>

              {/* Dynamic Visual Simulation */}
              <div className="my-auto space-y-4 text-center">
                {currentTime < 5 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="w-16 h-16 mx-auto rounded-full bg-amber-500/20 border-2 border-amber-500 flex items-center justify-center text-amber-400 shadow-lg shadow-amber-500/30">
                      <Smartphone className="w-8 h-8 animate-bounce" />
                    </div>
                    <div className="text-sm font-bold">Waiting for Ride Request...</div>
                    <p className="text-[11px] text-slate-400">Handlebar Mounted • GPS Locked</p>
                  </div>
                )}

                {currentTime >= 5 && currentTime < 15 && (
                  <div className="bg-slate-900/90 backdrop-blur border border-amber-500/50 rounded-2xl p-4 shadow-xl space-y-3 animate-slideUp">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-400 font-bold">⚡ NEW RIDE ALERT!</span>
                      <span className="text-slate-400 font-mono">1.2 km away</span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl text-left space-y-1">
                      <div className="text-xs font-bold text-white">Rahul Sharma</div>
                      <div className="text-[10px] text-slate-400 truncate">📍 MG Road Metro ➔ Cyber City</div>
                      <div className="text-sm font-extrabold text-emerald-400">₹185.00</div>
                    </div>
                    <div className="relative pt-2">
                      <div className="absolute -top-4 right-2 bg-amber-500 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full shadow-lg animate-ping">
                        AUTO-CLICKED! 0.05s
                      </div>
                      <div className="bg-emerald-600 text-white py-2 rounded-xl text-xs font-extrabold flex items-center justify-center space-x-1 shadow-lg shadow-emerald-600/30">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>BOOKING ACCEPTED</span>
                      </div>
                    </div>
                  </div>
                )}

                {currentTime >= 15 && currentTime < 22 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="grid grid-cols-3 gap-1">
                      <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 text-center">
                        <Bike className="w-5 h-5 mx-auto text-amber-400 mb-1" />
                        <span className="text-[10px] font-bold">Rapido</span>
                      </div>
                      <div className="bg-slate-900 p-2 rounded-xl border border-amber-500/50 text-center bg-amber-500/10">
                        <span className="text-xl">🛺</span>
                        <span className="text-[10px] font-bold text-amber-300">Auto</span>
                      </div>
                      <div className="bg-slate-900 p-2 rounded-xl border border-slate-800 text-center">
                        <Car className="w-5 h-5 mx-auto text-amber-400 mb-1" />
                        <span className="text-[10px] font-bold">Taxi</span>
                      </div>
                    </div>
                    <div className="bg-emerald-500/10 border border-emerald-500/30 p-3 rounded-xl">
                      <div className="text-xs font-bold text-emerald-400">100% Fast Accept</div>
                      <div className="text-[10px] text-slate-300 mt-0.5">Zero missed rides across all fleets!</div>
                    </div>
                  </div>
                )}

                {currentTime >= 22 && (
                  <div className="space-y-3 animate-fadeIn">
                    <div className="w-12 h-12 mx-auto rounded-xl bg-amber-500 flex items-center justify-center text-slate-950 shadow-lg shadow-amber-500/30">
                      <Zap className="w-7 h-7 fill-slate-950" />
                    </div>
                    <div className="text-sm font-black tracking-tight text-white">SuperClicker</div>
                    <p className="text-[11px] text-amber-300 font-medium">Download Now on Play Store</p>
                    <div className="bg-white text-slate-950 py-1.5 px-3 rounded-lg text-xs font-extrabold inline-block shadow">
                      📲 Install Free App
                    </div>
                  </div>
                )}
              </div>

              {/* Status footer inside phone */}
              <div className="text-center pt-2 border-t border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono">
                  Scene {activeScene.id} of 4 • {activeScene.title}
                </span>
              </div>

            </div>

          </div>

          {/* Player Controls & Scrubber */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={handlePlayPause}
                className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 hover:bg-amber-400 flex items-center justify-center shadow-lg shadow-amber-500/30 transition-transform active:scale-95"
              >
                {isPlaying ? <Pause className="w-6 h-6 fill-slate-950" /> : <Play className="w-6 h-6 fill-slate-950 ml-0.5" />}
              </button>

              <button
                onClick={handleReset}
                className="w-10 h-10 rounded-2xl bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center transition"
                title="Reset Player"
              >
                <RotateCcw className="w-5 h-5" />
              </button>

              <div className="flex-1">
                <input
                  type="range"
                  min="0"
                  max="30"
                  step="0.1"
                  value={currentTime}
                  onChange={handleSeek}
                  className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`w-10 h-10 rounded-2xl flex items-center justify-center transition ${
                  isMuted ? 'bg-red-500/20 text-red-400' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>
            </div>
          </div>

        </div>

        {/* Right Column: Scene Timeline & Scripts */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl border border-slate-800 space-y-4">
            <h3 className="text-lg font-bold text-white flex items-center space-x-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <span>30-Second Flow Breakdown</span>
            </h3>

            <div className="space-y-3">
              {COMMERCIAL_SCENES.map((scene) => {
                const isSelected = selectedSceneId === scene.id;
                const isCurrent = currentTime >= scene.start && currentTime < scene.end;

                return (
                  <div
                    key={scene.id}
                    onClick={() => {
                      setSelectedSceneId(scene.id);
                      setCurrentTime(scene.start);
                    }}
                    className={`p-4 rounded-2xl cursor-pointer transition-all border ${
                      isCurrent
                        ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-500/10'
                        : isSelected
                        ? 'bg-slate-800 border-slate-700'
                        : 'bg-slate-950/50 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">
                        {scene.start}s - {scene.end}s
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        Scene {scene.id}
                      </span>
                    </div>

                    <h4 className="text-sm font-bold text-white mb-1">{scene.title}</h4>
                    <p className="text-xs text-slate-300 mb-2">{scene.description}</p>

                    <div className="bg-slate-950 p-2.5 rounded-xl space-y-1 text-xs">
                      <div className="text-amber-300 font-medium flex items-center justify-between">
                        <span>🎙️ {scene.tamilText}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            speakTamil(scene.tamilText);
                          }}
                          className="text-[10px] bg-amber-500 text-slate-950 font-bold px-2 py-0.5 rounded hover:bg-amber-400"
                        >
                          Listen
                        </button>
                      </div>
                      <div className="text-slate-400 text-[11px]">📺 {scene.englishText}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
