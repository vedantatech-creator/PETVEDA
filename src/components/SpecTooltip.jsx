import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle } from 'lucide-react';

export default function SpecTooltip({ term, definition, children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [coords, setCoords] = useState({ top: 0, left: 0, placeBelow: false });
  const containerRef = useRef(null);
  const tooltipRef = useRef(null);

  const updatePosition = useCallback(() => {
    if (!containerRef.current || typeof window === 'undefined') return;
    const rect = containerRef.current.getBoundingClientRect();
    const tooltipWidth = 256;
    const margin = 12;
    const placeBelow = rect.top < 150;
    const rawLeft = rect.left + rect.width / 2 - tooltipWidth / 2;
    const left = Math.max(margin, Math.min(rawLeft, window.innerWidth - tooltipWidth - margin));
    const top = placeBelow ? rect.bottom + 8 : rect.top - 8;
    setCoords({ top, left, placeBelow });
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    updatePosition();

    const handleClickOutside = (e) => {
      const inContainer = containerRef.current && containerRef.current.contains(e.target);
      const inTooltip = tooltipRef.current && tooltipRef.current.contains(e.target);
      if (!inContainer && !inTooltip) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('pointerdown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    return () => {
      document.removeEventListener('pointerdown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, updatePosition]);

  const tooltipNode = isOpen ? (
    <span
      ref={tooltipRef}
      role="tooltip"
      style={{
        position: 'fixed',
        top: `${coords.top}px`,
        left: `${coords.left}px`,
        transform: coords.placeBelow ? 'none' : 'translateY(-100%)',
      }}
      className="w-64 p-3 bg-slate-900 text-white text-xs rounded-xl shadow-xl z-50 pointer-events-auto leading-relaxed border border-slate-800 text-left font-sans"
    >
      <span className="block font-bold text-blue-400 mb-1 font-mono text-[11px] uppercase tracking-wide">
        {term}
      </span>
      <span className="block text-slate-200">
        {definition}
      </span>
    </span>
  ) : null;

  return (
    <span ref={containerRef} className="relative inline-flex items-center gap-1 group">
      <span className="border-b border-dotted border-slate-400 group-hover:border-blue-600 transition-colors">
        {children || term}
      </span>
      
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="text-slate-400 hover:text-blue-700 focus:text-blue-700 focus:outline-none p-0.5 rounded cursor-pointer transition-colors"
        aria-label={`Definition of ${term}`}
        aria-expanded={isOpen}
      >
        <HelpCircle className="w-3.5 h-3.5" />
      </button>

      {tooltipNode && typeof document !== 'undefined' ? createPortal(tooltipNode, document.body) : null}
    </span>
  );
}
