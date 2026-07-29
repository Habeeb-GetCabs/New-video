import React, { useState } from 'react';
import { Mic, Play, Volume2, Sparkles, Copy, Check, Globe } from 'lucide-react';

export const VoiceoverStudio: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const voiceoverSections = [
    {
      time: '0:00 - 0:05 (Hook)',
      tamil: 'வணக்கம் ராப்பிடோ, பைக், ஆட்டோ மற்றும் கார் ஓட்டுநர் நண்பர்களே!',
      english: '🛵 🛺 🚗 Rapido | Auto | Taxi Drivers! Welcome to SuperClicker.',
      notes: 'Energetic greeting with friendly driver tone.'
    },
    {
      time: '0:05 - 0:15 (Core Feature)',
      tamil: 'ட்ரிப் வரும்போது நீங்க ஸ்கிரீனை கை வச்சு தொடுறதுக்கு முன்னாடியே... ஆட்டோமேட்டிக்கா அசெப்ட் பண்ண நம்ம Auto Clicker வந்தாச்சு!',
      english: '⚡ Instant Auto-Accept! Ride accepted in 0.05 seconds before anyone else touches the screen!',
      notes: 'Emphasize speed and effortless auto-clicking.'
    },
    {
      time: '0:15 - 0:22 (Versatility)',
      tamil: 'வேகமான சவாரி ஏற்பு... ஒரு சவாரியும் மிஸ் ஆகாது! அதிக வருமானம் உங்களை தேடி வரும்!',
      english: '💯 Never Miss a Booking! 100% Fast Accept across all vehicle fleets.',
      notes: 'Upbeat and motivational background rhythm.'
    },
    {
      time: '0:22 - 0:30 (Call to Action)',
      tamil: 'இப்பவே டவுன்லோட் பண்ணுங்க! உங்கள் உழைப்புக்கு ஏற்ற சரியான துணை!',
      english: '📲 SuperClicker - Download Now! Your ultimate earnings companion.',
      notes: 'Clear call to action with Google Play Store branding.'
    }
  ];

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const playTTS = (text: string, lang: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang;
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 rounded-3xl p-8 text-white shadow-2xl border border-indigo-500/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-indigo-500/20 text-indigo-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-500/30">
            <Mic className="w-3.5 h-3.5" />
            <span>Option A: Tamil Voiceover & On-Screen Text Scripts</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Professional Voiceover Studio
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Designed for Tamil and English promotional videos for ride-hailing drivers. Listen to synthesized voice previews or copy scripts for video production.
          </p>
        </div>
      </div>

      {/* Script Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {voiceoverSections.map((sec, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  {sec.time}
                </span>
                <span className="text-xs text-slate-400 font-semibold">{sec.notes}</span>
              </div>

              {/* Tamil Voiceover */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span className="flex items-center space-x-1 text-amber-300">
                    <Globe className="w-3.5 h-3.5" />
                    <span>Tamil Voiceover (VO)</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => playTTS(sec.tamil, 'ta-IN')}
                      className="text-xs bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 transition"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </button>
                    <button
                      onClick={() => handleCopy(sec.tamil, `tamil-${idx}`)}
                      className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg flex items-center space-x-1 transition"
                    >
                      {copiedId === `tamil-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === `tamil-${idx}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <p className="text-sm font-semibold text-white leading-relaxed">
                  "{sec.tamil}"
                </p>
              </div>

              {/* English On-Screen Text */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
                  <span className="flex items-center space-x-1 text-emerald-300">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>On-Screen Text (OST)</span>
                  </span>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => playTTS(sec.english, 'en-US')}
                      className="text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold px-2.5 py-1 rounded-lg flex items-center space-x-1 transition"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>Play</span>
                    </button>
                    <button
                      onClick={() => handleCopy(sec.english, `english-${idx}`)}
                      className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-2.5 py-1 rounded-lg flex items-center space-x-1 transition"
                    >
                      {copiedId === `english-${idx}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                      <span>{copiedId === `english-${idx}` ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed font-medium">
                  "{sec.english}"
                </p>
              </div>

            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
