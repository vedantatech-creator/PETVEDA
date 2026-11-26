import React from 'react';
import { ShieldAlert } from 'lucide-react';

export default function PricingDisclaimer({ className = '' }) {
  return (
    <div className={`p-4 sm:p-5 bg-slate-50 border border-slate-200/90 rounded-2xl text-xs text-slate-600 shadow-2xs ${className}`}>
      <div className="flex items-start gap-3">
        <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-200/80 flex items-center justify-center text-blue-700 shrink-0 mt-0.5">
          <ShieldAlert className="w-4 h-4" />
        </div>
        <p className="leading-relaxed text-slate-700">
          <strong className="text-slate-900">Indicative Factory Pricing Note:</strong> Listed prices exclude 18% GST and custom mould/chiller configurations; confirm exact specifications and current dispatch pricing via an itemized quotation before order commitment.
        </p>
      </div>
    </div>
  );
}
