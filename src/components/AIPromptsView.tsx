import React, { useState } from 'react';
import { Video, Copy, Check, Sparkles, Terminal } from 'lucide-react';
import { AI_PROMPTS } from '../data';

export const AIPromptsView: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-purple-950 rounded-3xl p-8 text-white shadow-2xl border border-purple-500/25 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl">
          <div className="inline-flex items-center space-x-2 bg-purple-500/20 text-purple-300 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-4 border border-purple-500/30">
            <Video className="w-3.5 h-3.5" />
            <span>AI Video Generation Prompts (Veo / AI Studio)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
            Cinematic Commercial Prompts
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Use these English prompts in Google AI Studio or Veo to generate 4K commercial clips for SuperClicker.
          </p>
        </div>
      </div>

      {/* Prompts List */}
      <div className="space-y-6">
        {AI_PROMPTS.map((item) => (
          <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <span className="text-xs font-semibold text-purple-300 bg-purple-500/10 px-2.5 py-0.5 rounded-full border border-purple-500/25">
                    {item.category}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleCopy(item.prompt, item.id)}
                className="bg-purple-600 hover:bg-purple-500 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 shadow-lg shadow-purple-600/20 transition"
              >
                {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                <span>{copiedId === item.id ? 'Prompt Copied!' : 'Copy Prompt'}</span>
              </button>
            </div>

            <div className="bg-slate-950 rounded-2xl p-5 border border-slate-800/80">
              <p className="text-sm font-mono text-slate-300 leading-relaxed">
                "{item.prompt}"
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};
