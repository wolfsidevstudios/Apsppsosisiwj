import React from 'react';
import { Sparkles, Rocket, Code2, Heart } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-500/10 blur-[120px] rounded-full"></div>
      
      <div className="relative z-10 max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-8 animate-in fade-in zoom-in duration-700">
          <Sparkles size={16} />
          <span>Powered by Gemini 3.0 Pro</span>
        </div>
        
        <h1 className="text-6xl font-black text-white mb-6 tracking-tight leading-tight">
          Vibe with your <br/>
          <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Imagination.
          </span>
        </h1>
        
        <p className="text-slate-400 text-xl mb-12 leading-relaxed">
          Describe the app of your dreams in the assistant panel. 
          Watch as the AI architect builds, styles, and deploys it in real-time.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {[
            { icon: Rocket, label: 'Instant Build', desc: 'Zero config needed' },
            { icon: Code2, label: 'Pure React', desc: 'Standard TSX output' },
            { icon: Heart, label: 'Modern UX', desc: 'Tailwind + Lucide' }
          ].map((item, i) => (
            <div key={i} className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-indigo-500/40 transition-all group">
              <item.icon className="text-indigo-500 mb-3 group-hover:scale-110 transition-transform" size={24} />
              <h3 className="text-white font-bold mb-1">{item.label}</h3>
              <p className="text-slate-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}