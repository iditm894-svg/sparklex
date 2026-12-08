import React from 'react';
import { Activity, Cpu, Mic, Sparkles, Target, Zap } from 'lucide-react';

export const AiLearningHeroVisual: React.FC = () => {
  return (
    <div
      className="relative w-full h-full min-h-[320px] sm:min-h-[380px] lg:min-h-[460px] bg-gradient-to-br from-[#070b14] via-[#0b1329] to-[#111838] overflow-hidden flex items-center justify-center p-4 sm:p-6 select-none"
      aria-label="SparkLex AI Learning Engine Illustration"
    >
      {/* Background Ambient Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(59,130,246,0.22),transparent_65%)] pointer-events-none" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      {/* Modern Vector Canvas: Light Trails, Neural Geometry, Digital Waveform */}
      <svg
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 540 460"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <defs>
          {/* Gradients */}
          <linearGradient id="beam1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="beam2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#818cf8" stopOpacity="0.8" />
            <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#1e3a8a" stopOpacity="0" />
          </linearGradient>

          <linearGradient id="coreGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#60a5fa" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1d4ed8" />
          </linearGradient>

          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#818cf8" stopOpacity="0.2" />
          </linearGradient>

          {/* Glow filter */}
          <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Digital Perspective Grid Lines */}
        <g stroke="#3b82f6" strokeOpacity="0.08" strokeWidth="1">
          <line x1="20" y1="230" x2="520" y2="230" />
          <line x1="20" y1="130" x2="520" y2="130" />
          <line x1="20" y1="330" x2="520" y2="330" />
          <line x1="135" y1="40" x2="135" y2="420" />
          <line x1="270" y1="40" x2="270" y2="420" />
          <line x1="405" y1="40" x2="405" y2="420" />
        </g>

        {/* Dynamic Curved Light Trails */}
        <path
          d="M 30,380 C 140,360 170,260 270,230 C 370,200 410,120 510,80"
          stroke="url(#beam1)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M 40,90 C 130,130 180,180 270,230 C 360,280 430,340 500,390"
          stroke="url(#beam2)"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeDasharray="6 6"
        />

        {/* Neural Synaptic Connections & Nodes */}
        <g stroke="#60a5fa" strokeOpacity="0.35" strokeWidth="1.5">
          {/* Left cluster to center */}
          <line x1="105" y1="150" x2="190" y2="190" />
          <line x1="105" y1="310" x2="190" y2="270" />
          <line x1="190" y1="190" x2="270" y2="230" />
          <line x1="190" y1="270" x2="270" y2="230" />

          {/* Center to right cluster */}
          <line x1="270" y1="230" x2="350" y2="185" />
          <line x1="270" y1="230" x2="350" y2="275" />
          <line x1="350" y1="185" x2="435" y2="145" />
          <line x1="350" y1="275" x2="435" y2="315" />
        </g>

        {/* Synaptic Junction Nodes */}
        <circle cx="105" cy="150" r="4.5" fill="#38bdf8" filter="url(#neonGlow)" />
        <circle cx="105" cy="310" r="4.5" fill="#818cf8" filter="url(#neonGlow)" />
        <circle cx="190" cy="190" r="3.5" fill="#60a5fa" />
        <circle cx="190" cy="270" r="3.5" fill="#60a5fa" />
        <circle cx="350" cy="185" r="3.5" fill="#60a5fa" />
        <circle cx="350" cy="275" r="3.5" fill="#60a5fa" />
        <circle cx="435" cy="145" r="4.5" fill="#38bdf8" filter="url(#neonGlow)" />
        <circle cx="435" cy="315" r="4.5" fill="#818cf8" filter="url(#neonGlow)" />

        {/* Concentric Aura Rings around Central AI Spark */}
        <circle
          cx="270"
          cy="230"
          r="95"
          stroke="#3b82f6"
          strokeOpacity="0.15"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <circle
          cx="270"
          cy="230"
          r="70"
          stroke="#60a5fa"
          strokeOpacity="0.25"
          strokeWidth="1.5"
          strokeDasharray="6 6"
        />
        <circle
          cx="270"
          cy="230"
          r="45"
          stroke="#38bdf8"
          strokeOpacity="0.45"
          strokeWidth="1.5"
        />

        {/* Digital Learning Voice Waveform (Representing Spoken English & Audio Recognition) */}
        <path
          d="M 180,230 Q 195,210 205,230 T 225,230 T 240,205 T 255,255 T 270,230 T 285,195 T 300,265 T 315,215 T 330,230 T 345,225 T 360,230"
          stroke="url(#waveGrad)"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />

        {/* Central Geometric Spark Core (The SparkLex 8-Point Diamond Symbol) */}
        <g transform="translate(270, 230)" filter="url(#neonGlow)">
          {/* Outer glowing diamond */}
          <polygon
            points="0,-32 9,-9 32,0 9,9 0,32 -9,9 -32,0 -9,-9"
            fill="url(#coreGlow)"
          />
          {/* Inner bright core */}
          <polygon
            points="0,-18 5,-5 18,0 5,5 0,18 -5,5 -18,0 -5,-5"
            fill="#ffffff"
            opacity="0.95"
          />
        </g>
      </svg>

      {/* Floating Glassmorphism Telemetry Cards */}
      <div className="relative z-10 w-full h-full max-w-[500px] flex flex-col justify-between py-2 pointer-events-none">
        {/* Top Row: AI Grammar Core + Voice Analysis */}
        <div className="flex items-start justify-between gap-3">
          {/* Top-Left Card: AI Grammar */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-blue-500/30 rounded-xl px-3 py-2 shadow-lg shadow-black/40 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-400/40 text-blue-400 flex items-center justify-center shrink-0">
              <Cpu className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-en text-[11px] font-bold text-white tracking-wide" dir="ltr">
                Neural Grammar Engine
              </div>
              <div className="text-[10px] text-blue-300 font-mono">
                Active &bull; 99.4% Precision
              </div>
            </div>
          </div>

          {/* Top-Right Card: Voice & Speech */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-cyan-500/30 rounded-xl px-3 py-2 shadow-lg shadow-black/40 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-cyan-600/20 border border-cyan-400/40 text-cyan-300 flex items-center justify-center shrink-0">
              <Mic className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-en text-[11px] font-bold text-white tracking-wide" dir="ltr">
                Voice &amp; COBE Studio
              </div>
              <div className="text-[10px] text-cyan-300 flex items-center gap-1 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Fluency &amp; Audio
              </div>
            </div>
          </div>
        </div>

        {/* Center Accent Label */}
        <div className="self-center my-auto text-center px-4 py-1.5 rounded-full bg-slate-950/70 border border-blue-400/20 backdrop-blur-sm">
          <span className="font-en text-xs font-semibold tracking-wider text-blue-200 uppercase flex items-center gap-1.5">
            <Zap className="w-3 h-3 text-cyan-400" />
            AI-Powered EFL Learning Core
          </span>
        </div>

        {/* Bottom Row: Lexical Bands + CEFR Alignment */}
        <div className="flex items-end justify-between gap-3">
          {/* Bottom-Left Card: Lexical Band II & III */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-indigo-500/30 rounded-xl px-3 py-2 shadow-lg shadow-black/40 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-600/20 border border-indigo-400/40 text-indigo-300 flex items-center justify-center shrink-0">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-en text-[11px] font-bold text-white tracking-wide" dir="ltr">
                Lexical Bands II &amp; III
              </div>
              <div className="text-[10px] text-indigo-300 font-mono">
                Spaced Repetition AI
              </div>
            </div>
          </div>

          {/* Bottom-Right Card: CEFR & Bagrut Progression */}
          <div className="bg-slate-900/80 backdrop-blur-md border border-blue-500/30 rounded-xl px-3 py-2 shadow-lg shadow-black/40 flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-blue-600/20 border border-blue-400/40 text-blue-400 flex items-center justify-center shrink-0">
              <Target className="w-3.5 h-3.5" />
            </div>
            <div>
              <div className="font-en text-[11px] font-bold text-white tracking-wide" dir="ltr">
                CEFR A2 &rarr; B2 Track
              </div>
              <div className="text-[10px] text-blue-300 font-mono">
                Grades 7–12 &bull; 5 Points
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
