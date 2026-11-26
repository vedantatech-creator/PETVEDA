import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Flame, Lock, Wind, ArrowDownCircle, Maximize2 } from 'lucide-react';

const STAGES = [
  {
    id: 0,
    title: '1. 950mm Infrared Heating',
    subtitle: '3-Foot (950mm) Quartz Oven',
    detail: 'Preforms rotate through the 950mm 3-foot heater tunnel under SARIKA PLC temperature timing.',
    icon: Flame,
    badge: 'SARIKA PLC'
  },
  {
    id: 1,
    title: '2. 6-Ton Mercury Clamping',
    subtitle: '4 × 35mm Tie-Rods + 35mm Plate',
    detail: '200-bore 6-ton Mercury cylinder & Mercury valves lock the 35mm plate / 32mm finish mould.',
    icon: Lock,
    badge: '6 Ton / 200 Bore'
  },
  {
    id: 2,
    title: '3. 2-Cavity Stretch & Blow',
    subtitle: '4-Tie-Rod Stretching Plate',
    detail: '4-tie-rod guided stretching plate extends while 20-25 Bar air forms 2 bottles simultaneously.',
    icon: Wind,
    badge: '2-Cavity Blow'
  },
  {
    id: 3,
    title: '4. Auto-Drop Ejection',
    subtitle: 'Hands-Free Chute Discharge',
    detail: 'Platen opens automatically and finished bottles drop cleanly down the front discharge chute.',
    icon: ArrowDownCircle,
    badge: 'Auto Drop'
  }
];

export default function AutoDropCycleVisualizer({ videoSrc, forceVideoSignal = 0 }) {
  const [activeView, setActiveView] = useState('animated'); // 'animated' | 'video'
  const [stage, setStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [prevSignal, setPrevSignal] = useState(forceVideoSignal);

  if (forceVideoSignal !== prevSignal) {
    setPrevSignal(forceVideoSignal);
    if (forceVideoSignal > 0 && videoSrc) {
      setActiveView('video');
    }
  }

  useEffect(() => {
    if (!isPlaying || activeView !== 'animated') return;
    const id = setInterval(() => {
      setStage((prev) => (prev + 1) % STAGES.length);
    }, 2200);
    return () => clearInterval(id);
  }, [isPlaying, activeView]);

  const current = STAGES[stage];

  return (
    <div className="industrial-card p-4 sm:p-6 bg-white border border-slate-200 mb-12 sm:mb-16">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
            Interactive Machine Working Demo
          </span>
          <h2 className="text-lg sm:text-xl font-bold text-slate-950 mt-2">
            2-Cavity Auto-Drop Operating Cycle & Factory Run Video
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveView('animated')}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
              activeView === 'animated'
                ? 'bg-blue-700 text-white border-blue-700 shadow-2xs'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
            }`}
          >
            Animated Working Cycle
          </button>
          {videoSrc && (
            <button
              type="button"
              onClick={() => setActiveView('video')}
              className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                activeView === 'video'
                  ? 'bg-blue-700 text-white border-blue-700 shadow-2xs'
                  : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
              }`}
            >
              Factory Run Video
            </button>
          )}
        </div>
      </div>

      {activeView === 'animated' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Animated White-Theme Schematic */}
          <div className="lg:col-span-7 bg-slate-50 rounded-2xl border border-slate-200 p-4 sm:p-5 relative overflow-hidden">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[11px] font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded-full border border-slate-200">
                {current.badge}
              </span>
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-100 px-3 py-1 rounded-full border border-slate-300 cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>
            </div>

            <svg viewBox="0 0 560 250" className="w-full h-auto" role="img" aria-label="2-Cavity Auto-Drop PET Blowing Machine animated cycle">
              {/* Background grid */}
              <rect x="0" y="0" width="560" height="250" rx="12" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />

              {/* Left: 950mm 3-ft Heater Oven (White Cabinet) */}
              <rect x="24" y="95" width="165" height="125" rx="8" fill="#F8FAFC" stroke="#334155" strokeWidth="2" />
              <text x="106" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0F172A" fontFamily="monospace">
                950mm (3-FT) OVEN
              </text>
              {/* Glowing Quartz Heater Bars */}
              <motion.rect
                x="38"
                y="128"
                width="137"
                height="26"
                rx="4"
                animate={{
                  fill: stage === 0 ? '#F97316' : '#E2E8F0',
                  opacity: stage === 0 ? [0.75, 1, 0.75] : 0.6
                }}
                transition={{ duration: 0.9, repeat: stage === 0 ? Infinity : 0 }}
              />
              <text x="106" y="145" textAnchor="middle" fontSize="9" fontWeight="700" fill={stage === 0 ? '#FFFFFF' : '#475569'} fontFamily="monospace">
                IR QUARTZ HEATERS
              </text>

              {/* SARIKA PLC Box */}
              <rect x="40" y="166" width="133" height="40" rx="5" fill="#1E293B" />
              <rect x="50" y="174" width="54" height="22" rx="3" fill={stage === 0 ? '#38BDF8' : '#0EA5E9'} />
              <text x="77" y="189" textAnchor="middle" fontSize="8" fontWeight="700" fill="#0F172A" fontFamily="monospace">
                SARIKA PLC
              </text>
              <circle cx="122" cy="185" r="4" fill={stage === 0 ? '#22C55E' : '#64748B'} />
              <circle cx="138" cy="185" r="4" fill={stage === 1 || stage === 2 ? '#F59E0B' : '#64748B'} />
              <circle cx="154" cy="185" r="4" fill={stage === 3 ? '#3B82F6' : '#64748B'} />

              {/* Preform moving from oven to clamp */}
              <motion.g
                animate={{
                  x: stage === 0 ? 0 : 195,
                  opacity: stage === 3 ? 0 : 1
                }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
              >
                <rect x="85" y="72" width="12" height="24" rx="5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" />
                <rect x="115" y="72" width="12" height="24" rx="5" fill="#93C5FD" stroke="#1D4ED8" strokeWidth="1.5" />
              </motion.g>

              {/* Right: White 16-Gauge Blowing Press */}
              <rect x="235" y="20" width="295" height="200" rx="10" fill="#F8FAFC" stroke="#1E293B" strokeWidth="2.5" />
              <text x="382" y="39" textAnchor="middle" fontSize="10" fontWeight="800" fill="#1D4ED8" fontFamily="monospace">
                VEDANTA 2-CAVITY AUTO-DROP (WHITE OEM)
              </text>

              {/* 6-Ton 200-Bore Mercury Cylinder at Top */}
              <rect x="332" y="48" width="100" height="28" rx="4" fill="#E2E8F0" stroke="#334155" strokeWidth="1.5" />
              <text x="382" y="65" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#0F172A" fontFamily="monospace">
                6T / 200 MERCURY CYL
              </text>

              {/* 4 Tie-Rods (35mm) */}
              <line x1="275" y1="76" x2="275" y2="168" stroke="#64748B" strokeWidth="4" />
              <line x1="305" y1="76" x2="305" y2="168" stroke="#94A3B8" strokeWidth="3" />
              <line x1="459" y1="76" x2="459" y2="168" stroke="#94A3B8" strokeWidth="3" />
              <line x1="489" y1="76" x2="489" y2="168" stroke="#64748B" strokeWidth="4" />

              {/* Left & Right Mould Platens (35mm Plate / 32mm Finish) */}
              <motion.rect
                y="96"
                width="48"
                height="58"
                rx="4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2"
                animate={{ x: stage === 1 || stage === 2 ? 334 : 292 }}
                transition={{ duration: 0.45 }}
              />
              <motion.rect
                y="96"
                width="48"
                height="58"
                rx="4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="2"
                animate={{ x: stage === 1 || stage === 2 ? 382 : 424 }}
                transition={{ duration: 0.45 }}
              />

              {/* Stretching Plate (4-Tie-Rod) */}
              <motion.rect
                x="325"
                width="114"
                height="10"
                rx="3"
                fill="#1D4ED8"
                animate={{ y: stage === 2 ? 88 : 78 }}
                transition={{ duration: 0.4 }}
              />

              {/* Blown 2-Cavity Bottles + Auto-Drop Motion */}
              <motion.g
                animate={{
                  y: stage === 3 ? 65 : 0,
                  scale: stage === 2 || stage === 3 ? 1 : 0.72,
                  opacity: stage === 0 ? 0.15 : 1
                }}
                transition={{ duration: 0.55 }}
                style={{ transformOrigin: '382px 125px' }}
              >
                <rect x="352" y="106" width="22" height="44" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
                <rect x="390" y="106" width="22" height="44" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
              </motion.g>

              {/* Lower Auto-Drop Discharge Chute */}
              <path d="M 320 172 L 444 172 L 470 212 L 294 212 Z" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="382" y="196" textAnchor="middle" fontSize="9" fontWeight="700" fill="#1E40AF" fontFamily="monospace">
                AUTO-DROP EJECTION CHUTE
              </text>
            </svg>
          </div>

          {/* Interactive 4-Step Selector */}
          <div className="lg:col-span-5 space-y-2.5">
            {STAGES.map((item) => {
              const Icon = item.icon;
              const isActive = item.id === stage;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setStage(item.id);
                    setIsPlaying(false);
                  }}
                  className={`w-full text-left p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                    isActive
                      ? 'bg-blue-50/90 border-blue-700 shadow-2xs'
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      isActive ? 'bg-blue-700 text-white border-blue-700' : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className={`text-xs font-bold ${isActive ? 'text-blue-900' : 'text-slate-900'}`}>
                      {item.title}
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 mt-0.5">{item.subtitle}</div>
                    {isActive && (
                      <p className="text-xs text-slate-700 mt-1.5 leading-relaxed">{item.detail}</p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-200">
          <div className="p-2 sm:p-4 bg-slate-50 flex items-center justify-center">
            <video
              src={videoSrc}
              controls
              playsInline
              preload="metadata"
              className="w-full max-w-4xl aspect-video rounded-xl bg-slate-50 shadow-xs border border-slate-200/80"
            />
          </div>
          <div className="px-4 py-3 bg-white border-t border-slate-200 text-slate-600 text-xs flex flex-wrap items-center justify-between gap-3">
            <span className="font-medium text-slate-700 inline-flex items-center gap-1.5 flex-wrap">
              <span>Vasai shop-floor + White OEM demo (18s)</span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1">
                <span>Tap</span>
                <Maximize2 className="w-3.5 h-3.5 text-slate-600 inline" aria-hidden="true" />
                <span>in player for fullscreen</span>
              </span>
            </span>
            <button
              type="button"
              onClick={() => setActiveView('animated')}
              className="text-xs font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              View Schematic →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
