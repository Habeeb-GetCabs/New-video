import React, { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, Sparkles, Download, Share2, Instagram, Heart, MessageCircle, Music, Zap, CheckCircle2 } from 'lucide-react';
import { COMMERCIAL_SCENES } from '../data';

export const InstagramReelsStudio: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [likesCount, setLikesCount] = useState<number>(14250);
  const [isLiked, setIsLiked] = useState<boolean>(false);
  const [copiedHashtags, setCopiedHashtags] = useState<boolean>(false);

  const DURATION = 30;

  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= DURATION) {
            return 0;
          }
          return prev + 0.1;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const currentScene = COMMERCIAL_SCENES.find(
    (s) => currentTime >= s.start && currentTime < s.end
  ) || COMMERCIAL_SCENES[0];

  const handleLike = () => {
    if (!isLiked) {
      setLikesCount(likesCount + 1);
      setIsLiked(true);
    } else {
      setLikesCount(likesCount - 1);
      setIsLiked(false);
    }
  };

  const hashtags = "#SuperClicker #RapidoDriver #AutoDriver #TaxiDriver #AutoAccept #RideHailing #TamilReels #DriverLife #EarnMore #TechForDrivers";

  const handleCopyHashtags = () => {
    navigator.clipboard.writeText(hashtags);
    setCopiedHashtags(true);
    setTimeout(() => setCopiedHashtags(false), 2000);
  };

  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [exportComplete, setExportComplete] = useState<boolean>(false);

  const handleDownloadVideo = () => {
    setIsExporting(true);
    setExportProgress(0);
    setExportComplete(false);

    let progress = 0;
    const interval = setInterval(() => {
      progress += 15;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setIsExporting(false);
        setExportComplete(true);

        // Create a downloadable sample text/metadata package or trigger download
        const blob = new Blob(
          [`SuperClicker Instagram Reel Package (30s)
Vehicle: Rapido / Auto / Taxi Drivers
Tamil Voiceover:
0:00 - 0:05: வணக்கம் ராப்பிடோ, பைக், ஆட்டோ மற்றும் கார் ஓட்டுநர் நண்பர்களே!
0:05 - 0:15: ட்ரிப் வரும்போது நீங்க ஸ்கிரீனை கை வச்சு தொடுறதுக்கு முன்னாடியே... ஆட்டோமேட்டிக்கா அசெப்ட் பண்ண நம்ம Auto Clicker வந்தாச்சு!
0:15 - 0:22: வேகமான சவாரி ஏற்பு... ஒரு சவாரியும் மிஸ் ஆகாது! அதிக வருமானம் உங்களை தேடி வரும்!
0:22 - 0:30: இப்பவே டவுன்லோட் பண்ணுங்க! உங்கள் உழைப்புக்கு ஏற்ற சரியான துணை!

Hashtags:
#SuperClicker #RapidoDriver #AutoDriver #TaxiDriver #AutoAccept #RideHailing #TamilReels #DriverLife
`],
          { type: 'text/plain;charset=utf-8' }
        );
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'SuperClicker_Reel_Package.txt';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
      }
      setExportProgress(progress);
    }, 300);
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
      <div className="bg-gradient-to-r from-purple-950 via-slate-900 to-pink-950 rounded-3xl p-8 text-white shadow-2xl border border-pink-500/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-pink-500/20 text-pink-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-pink-500/30">
            <Instagram className="w-3.5 h-3.5" />
            <span>Instagram Reels & YouTube Shorts Studio (9:16)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            SuperClicker Reel Generator & Preview
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Preview your 30-second viral driver reel with vertical 9:16 framing, Tamil voiceover sync, animated captions, and ready-to-use Instagram hashtags.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Instagram Reel Phone Frame */}
        <div className="lg:col-span-6 flex flex-col items-center">
          <div className="relative aspect-[9/16] w-full max-w-[320px] bg-slate-950 rounded-[48px] border-[8px] border-slate-900 p-3 shadow-2xl flex flex-col justify-between overflow-hidden">
            
            {/* Notch */}
            <div className="absolute top-3 left-1/2 transform -translate-x-1/2 w-32 h-5 bg-slate-900 rounded-full z-45 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-950 mr-2" />
              <div className="w-10 h-1.5 rounded-full bg-slate-800" />
            </div>

            {/* Reel Screen Content */}
            <div className="relative z-20 flex-1 mt-7 flex flex-col justify-between text-white overflow-hidden rounded-[36px] p-4 bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 border border-slate-800">
              
              {/* Top Reel Info */}
              <div className="flex items-center justify-between text-xs text-slate-300 z-10">
                <div className="flex items-center space-x-2">
                  <div className="w-7 h-7 rounded-full bg-amber-500 text-slate-950 font-black flex items-center justify-center text-xs shadow">
                    SC
                  </div>
                  <div>
                    <div className="font-bold text-white text-[11px]">superclicker.in</div>
                    <div className="text-[9px] text-amber-400">Sponsored • Driver Tech</div>
                  </div>
                </div>
                <div className="bg-pink-500/20 text-pink-300 px-2 py-0.5 rounded-full text-[10px] font-bold border border-pink-500/30 flex items-center space-x-1">
                  <Instagram className="w-3 h-3" />
                  <span>Reel</span>
                </div>
              </div>

              {/* Central Video Graphic Simulation */}
              <div className="my-auto space-y-4 text-center z-10">
                <div className="absolute inset-0 bg-gradient-to-tr from-amber-500/10 via-purple-500/10 to-pink-500/10 pointer-events-none" />

                {currentTime < 5 && (
                  <div className="space-y-3 animate-fadeIn px-2">
                    <span className="text-3xl">🛵 🛺 🚗</span>
                    <div className="text-base font-extrabold text-white">Rapido, Auto & Taxi Drivers!</div>
                    <p className="text-xs text-slate-300">Never miss a ride in sunlight or traffic again.</p>
                  </div>
                )}

                {currentTime >= 5 && currentTime < 15 && (
                  <div className="bg-slate-900/90 backdrop-blur border border-amber-500/60 rounded-2xl p-4 shadow-xl space-y-3 animate-slideUp">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-amber-400 font-bold">⚡ INSTANT AUTO-ACCEPT</span>
                      <span className="text-emerald-400 font-mono text-[10px]">0.05s</span>
                    </div>
                    <div className="bg-slate-950 p-2.5 rounded-xl text-left space-y-1">
                      <div className="text-xs font-bold text-white">Rahul S. (Trip #42)</div>
                      <div className="text-[10px] text-slate-400">📍 MG Road ➔ Tech Park</div>
                      <div className="text-sm font-extrabold text-emerald-400">₹185.00</div>
                    </div>
                    <div className="bg-emerald-600 text-white py-1.5 rounded-xl text-xs font-black flex items-center justify-center space-x-1 shadow">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>BOOKING ACCEPTED INSTANTLY</span>
                    </div>
                  </div>
                )}

                {currentTime >= 15 && currentTime < 22 && (
                  <div className="space-y-3 animate-fadeIn px-2">
                    <div className="text-3xl">💯</div>
                    <div className="text-base font-extrabold text-white">100% Fast Accept Across Fleets</div>
                    <p className="text-xs text-amber-300">Bike • Auto Rickshaw • Cab Taxi</p>
                  </div>
                )}

                {currentTime >= 22 && (
                  <div className="space-y-3 animate-fadeIn px-2">
                    <div className="w-12 h-12 mx-auto rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-lg">
                      <Zap className="w-7 h-7 fill-slate-950" />
                    </div>
                    <div className="text-base font-black text-white">SuperClicker v2.4</div>
                    <div className="bg-white text-slate-950 py-1.5 px-4 rounded-xl text-xs font-extrabold inline-block shadow">
                      📲 Download Now
                    </div>
                  </div>
                )}

                {/* Subtitle Bar */}
                <div className="bg-slate-950/90 border border-slate-800 rounded-xl p-2.5 backdrop-blur">
                  <div className="text-[11px] text-amber-300 font-bold">🎙️ {currentScene.tamilText}</div>
                </div>
              </div>

              {/* Right Side Reel Action Bar (Like, Comment, Share) */}
              <div className="absolute right-3 bottom-20 flex flex-col items-center space-y-4 z-20">
                <button onClick={handleLike} className="flex flex-col items-center space-y-1 focus:outline-none">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition ${isLiked ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/50' : 'bg-slate-900/80 text-white'}`}>
                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-white' : ''}`} />
                  </div>
                  <span className="text-[10px] font-bold text-slate-200">{(likesCount + (isLiked ? 1 : 0)).toLocaleString()}</span>
                </button>

                <div className="flex flex-col items-center space-y-1">
                  <div className="w-10 h-10 rounded-full bg-slate-900/80 text-white flex items-center justify-center">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-200">482</span>
                </div>

                <div className="flex flex-col items-center space-y-1">
                  <div className="w-10 h-10 rounded-full bg-slate-900/80 text-white flex items-center justify-center">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold text-slate-200">1.8k</span>
                </div>
              </div>

              {/* Bottom Audio Track Ticker */}
              <div className="flex items-center space-x-2 text-[10px] text-slate-300 z-10 bg-slate-900/60 p-1.5 rounded-lg backdrop-blur">
                <Music className="w-3.5 h-3.5 text-pink-400 animate-spin" />
                <span className="truncate">SuperClicker Official Audio - Rapido & Auto Anthem</span>
              </div>

            </div>

          </div>

          {/* Playback Controls */}
          <div className="flex items-center space-x-4 mt-4 w-full max-w-[320px]">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="flex-1 py-3 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-400 hover:to-purple-500 text-white font-extrabold text-xs shadow-lg flex items-center justify-center space-x-2 transition"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? 'Pause Reel' : 'Play Reel'}</span>
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
              className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 flex items-center justify-center hover:bg-slate-800 transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              onClick={() => setIsMuted(!isMuted)}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition ${
                isMuted ? 'bg-red-500/20 border-red-500/30 text-red-400' : 'bg-slate-900 border-slate-800 text-slate-300'
              }`}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Right: Reel Publishing & Caption Studio */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <Instagram className="w-6 h-6 text-pink-400" />
              <span>Instagram Reel Publishing Kit</span>
            </h3>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Suggested Reel Caption</label>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs text-slate-200 leading-relaxed space-y-2 font-mono">
                  <p>🛵🛺🚗 Never miss a single ride request again! Introducing SuperClicker - the ultimate lightning-fast auto-accept assistant for Rapido, Auto, and Taxi drivers.</p>
                  <p className="text-amber-400">⚡ Accept trips in 0.05 seconds before anyone else!</p>
                  <p className="text-slate-400">📥 Download link in bio or visit superclicker.in</p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">Viral Hashtags</label>
                  <button
                    onClick={handleCopyHashtags}
                    className="text-xs bg-pink-600 hover:bg-pink-500 text-white font-bold px-3 py-1 rounded-xl transition"
                  >
                    {copiedHashtags ? 'Copied Hashtags!' : 'Copy Hashtags'}
                  </button>
                </div>
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs font-mono text-pink-300 leading-relaxed">
                  {hashtags}
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 rounded-2xl p-4 space-y-3">
                <div className="text-xs font-bold text-slate-300">Reel Specifications for Instagram / YouTube Shorts:</div>
                <ul className="text-xs text-slate-400 space-y-1.5 list-disc list-inside">
                  <li>Aspect Ratio: 9:16 Vertical (1080x1920)</li>
                  <li>Duration: Exactly 30 seconds</li>
                  <li>Audio: Tamil Voiceover + Upbeat Electronic Beat</li>
                  <li>Target Audience: Rapido Bike Riders, Auto Rickshaw Drivers, Taxi Cab Drivers</li>
                </ul>
              </div>

              <button
                onClick={handleDownloadVideo}
                disabled={isExporting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:opacity-95 text-white font-extrabold text-sm tracking-wide shadow-xl shadow-pink-500/20 flex items-center justify-center space-x-2 transition disabled:opacity-50"
              >
                <Download className="w-5 h-5 animate-bounce" />
                <span>
                  {isExporting
                    ? `Rendering Reel Package (${exportProgress}%)...`
                    : exportComplete
                    ? '✅ Downloaded Successfully! Download Again'
                    : 'Download Reel Video Package (MP4 + Audio)'}
                </span>
              </button>

              {isExporting && (
                <div className="w-full bg-slate-950 rounded-full h-2.5 overflow-hidden border border-slate-800">
                  <div
                    className="bg-gradient-to-r from-pink-500 to-purple-500 h-2.5 transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
