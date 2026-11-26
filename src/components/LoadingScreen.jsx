import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)
  );
}

export default function LoadingScreen({ onComplete }) {
  const [isVisible, setIsVisible] = useState(() => !prefersReducedMotion());
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('Initializing OEM Systems...');
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (prefersReducedMotion()) {
      const immediateTimer = setTimeout(() => {
        onCompleteRef.current?.();
      }, 10);
      return () => clearTimeout(immediateTimer);
    }

    // Crisp 1.4-second startup splash sequence
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const next = Math.min(100, prev + 8);
        if (next > 35 && next < 78) {
          setStatusText('Loading Engineering Catalog...');
        } else if (next >= 78) {
          setStatusText('Vedanta Technologies Ready');
        }
        return next;
      });
    }, 95);

    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 1450);

    return () => {
      clearInterval(interval);
      clearTimeout(timer);
    };
  }, []);

  const handleSkip = () => {
    setIsVisible(false);
  };

  const handleExitComplete = () => {
    if (onComplete) onComplete();
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="vedanta-splash-screen"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            scale: 1.015,
            transition: { duration: 0.35, ease: [0.16, 1, 0.3, 1] } 
          }}
          className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center p-6 select-none cursor-default"
          style={{ willChange: 'opacity, transform' }}
        >
          {/* Subtle Ambient Radial Glow */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(29,78,216,0.04)_0%,transparent_70%)] pointer-events-none" />

          {/* Centered Logo Assembling Container */}
          <div className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
            {/* Official Brand Logo + Rotating Precision Ring */}
            <div className="relative w-28 h-28 sm:w-32 sm:h-32 mb-6 flex items-center justify-center">
              <svg 
                className="absolute inset-0 w-full h-full" 
                viewBox="0 0 100 100" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#E2E8F0"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <motion.circle
                  cx="50"
                  cy="50"
                  r="45"
                  stroke="#1D4ED8"
                  strokeWidth="2.2"
                  strokeDasharray="70 200"
                  strokeLinecap="round"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1.8, ease: "linear", repeat: Infinity }}
                  style={{ transformOrigin: "50% 50%" }}
                />
              </svg>

              <motion.img
                src="/vedanta-logo.png"
                alt="Vedanta Technologies Logo"
                width="72"
                height="72"
                initial={{ opacity: 0, scale: 0.88 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="w-16 h-16 sm:w-[74px] sm:h-[74px] object-contain relative z-10"
              />
            </div>

            {/* Brand Typography Reveal (Single-line clean hierarchy) */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <div className="text-xl sm:text-2xl font-black text-slate-950 font-sans tracking-[0.18em] uppercase leading-none">
                Vedanta Technologies
              </div>
              <p className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-slate-600">
                Precision PET Machinery & Turnkey Plants
              </p>
            </motion.div>

            {/* Progress Meter (zero truncation) */}
            <div className="w-64 sm:w-72 mt-7 space-y-2">
              <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/80">
                <motion.div
                  className="h-full bg-blue-700 rounded-full"
                  initial={{ width: '0%' }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1, ease: 'easeOut' }}
                />
              </div>

              <div className="flex justify-between items-center gap-3 text-[11px] font-mono text-slate-600">
                <span className="font-medium whitespace-nowrap">{statusText}</span>
                <span className="font-bold text-slate-900 shrink-0">{progress}%</span>
              </div>
            </div>

            {/* Location & Trust Stamp */}
            <div className="mt-7 text-[11px] font-mono uppercase tracking-wider text-slate-600 border-t border-slate-200/80 pt-3 flex items-center gap-2">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-600 animate-pulse shrink-0"></span>
              <span>OEM Manufacturing Plant • Vasai, Maharashtra</span>
            </div>
          </div>

          {/* Quick Skip Button */}
          <button
            type="button"
            onClick={handleSkip}
            className="fixed bottom-6 right-6 text-xs font-mono font-semibold text-slate-600 hover:text-slate-950 transition-colors py-2 px-4 rounded-full bg-slate-100/80 hover:bg-slate-200 cursor-pointer border border-slate-200"
            aria-label="Skip loading animation"
          >
            Skip Intro →
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
