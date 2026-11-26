import React, { useState } from 'react';
import { 
  TrendingUp, 
  Coins, 
  PieChart, 
  ArrowRight, 
  Calendar 
} from 'lucide-react';
import {
  WATER_500ML_COST_BREAKDOWN,
  WATER_500ML_TOTAL_COST,
  WATER_500ML_DEFAULT_WHOLESALE,
  MONTHLY_WORKING_DAYS
} from '../data/benchmarks';

export default function UnitEconomics({ onOpenQuote, hideHeader = false }) {
  const [dailyVolume, setDailyVolume] = useState(25000);
  const [wholesalePrice, setWholesalePrice] = useState(WATER_500ML_DEFAULT_WHOLESALE);

  const netMarginPerBottle = Number((wholesalePrice - WATER_500ML_TOTAL_COST).toFixed(2));
  const grossMarginPct = Math.round((netMarginPerBottle / wholesalePrice) * 100);
  const monthlyBottles = dailyVolume * MONTHLY_WORKING_DAYS;
  const monthlyRevenueLakhs = ((monthlyBottles * wholesalePrice) / 100000).toFixed(1);
  const monthlyProductionCostLakhs = ((monthlyBottles * WATER_500ML_TOTAL_COST) / 100000).toFixed(1);
  const monthlyNetProfitLakhs = ((monthlyBottles * netMarginPerBottle) / 100000).toFixed(1);
  const fixedOverheadLakhs = Math.max(1.2, Number(((dailyVolume / 25000) * 4.5).toFixed(1)));
  const estNetEbitdaLakhs = Math.max(0.5, Number(monthlyNetProfitLakhs) * 0.68 - fixedOverheadLakhs).toFixed(1);

  return (
    <section id="economics" className={`${hideHeader ? 'py-4 lg:py-6' : 'py-16 lg:py-24 border-b border-slate-200'} bg-slate-50/70`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Header (Only shown when not embedded in dedicated page) */}
        {!hideHeader && (
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-semibold">
              <Coins className="w-3.5 h-3.5 text-blue-700" />
              <span>Commercial Feasibility & ROI Model</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
              Transparent Unit Economics & Payback Timeline
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Why is packaged drinking water and beverage bottling considered one of India's strongest manufacturing businesses? Here is the exact cost-of-production breakdown for a standard 500ml bottle.
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Cost Breakdown Table */}
          <div className="lg:col-span-6 industrial-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-blue-700" />
                Input Cost Breakdown (500ml Bottle)
              </h3>
              <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                Indian Market Benchmarks
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              {WATER_500ML_COST_BREAKDOWN.map((row, idx) => (
                <div 
                  key={idx}
                  className="flex justify-between items-center p-2.5 rounded-lg bg-slate-50 border border-slate-200"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-blue-700 shrink-0"></span>
                    <span className="text-slate-800 font-semibold">{row.item}</span>
                  </div>
                  <div className="flex items-center gap-3 font-mono shrink-0">
                    <span className="text-slate-500 text-[11px] font-medium">{row.pct}</span>
                    <span className="text-slate-900 font-bold">₹{row.cost.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Total Cost Highlight */}
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-300 flex justify-between items-center">
              <div>
                <span className="text-xs text-slate-500 block font-mono uppercase font-semibold">Total Ex-Factory Cost</span>
                <span className="text-xs text-slate-600">Ex-factory packed in shrink bundle</span>
              </div>
              <div className="text-2xl font-black font-mono text-slate-900">
                ₹{WATER_500ML_TOTAL_COST.toFixed(2)}
              </div>
            </div>

            {/* Editable Wholesale Benchmark Slider */}
            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="flex justify-between items-center text-xs text-slate-700">
                <label htmlFor="wholesale-rate-slider" className="font-medium">
                  Assumed Wholesale Rate (Editable):
                </label>
                <span className="font-mono font-bold text-slate-900 text-sm">₹{wholesalePrice.toFixed(2)} / Bottle</span>
              </div>
              <input
                id="wholesale-rate-slider"
                type="range"
                min={4.5}
                max={6.5}
                step={0.1}
                value={wholesalePrice}
                onChange={(e) => setWholesalePrice(Number(e.target.value))}
                className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-700"
              />
            </div>

            <div className="flex justify-between items-center text-xs text-slate-700">
              <span className="font-bold text-slate-900">Gross Margin per Bottle (Excl. Freight):</span>
              <span className="font-mono font-extrabold text-blue-800 text-sm">₹{netMarginPerBottle.toFixed(2)} ({grossMarginPct}% Gross Margin)</span>
            </div>
          </div>

          {/* Right: Interactive ROI & Monthly Cashflow Simulator */}
          <div className="lg:col-span-6 industrial-card p-6 sm:p-8 bg-white border border-slate-200 space-y-6 shadow-md">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-700" />
                Monthly Revenue & Profit Simulation
              </h3>
              <span className="text-xs font-mono text-slate-500 font-semibold">26 Days / Month</span>
            </div>

            {/* Daily Volume Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label htmlFor="volume-slider" className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                  Select Production Volume
                </label>
                <span className="text-sm font-mono font-bold text-blue-800">
                  {dailyVolume.toLocaleString()} Bottles / Day
                </span>
              </div>
              <input
                id="volume-slider"
                type="range"
                min={5000}
                max={60000}
                step={2500}
                value={dailyVolume}
                aria-label="Select Production Volume"
                aria-valuemin={5000}
                aria-valuemax={60000}
                aria-valuenow={dailyVolume}
                onChange={(e) => setDailyVolume(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-700"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1 font-mono">
                <span>5,000 (Small Line)</span>
                <span>25,000 (40 BPM)</span>
                <span>60,000 (80+ BPM)</span>
              </div>
            </div>

            {/* Output Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium block">Monthly Output</span>
                <span className="text-base sm:text-lg font-black text-slate-900 font-mono mt-1 block">
                  {monthlyBottles.toLocaleString()}
                </span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium block">Production Cost</span>
                <span className="text-base sm:text-lg font-black text-slate-700 font-mono mt-1 block">
                  ₹{monthlyProductionCostLakhs} Lakhs
                </span>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium block">Gross Revenue</span>
                <span className="text-base sm:text-lg font-black text-blue-800 font-mono mt-1 block">
                  ₹{monthlyRevenueLakhs} Lakhs
                </span>
              </div>
            </div>

            {/* Gross Spread & Realistic Net Cashflow Banner */}
            <div className="bg-blue-50 border border-blue-200 p-5 rounded-lg space-y-3">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <span className="text-xs text-blue-950 font-bold block">
                    Gross Production Contribution (100% Rated Output)
                  </span>
                  <span className="text-slate-600 text-[11px]">
                    Ex-factory spread @ ₹{netMarginPerBottle.toFixed(2)}/bottle before overheads &amp; freight
                  </span>
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-blue-800 whitespace-nowrap">
                  ₹{monthlyNetProfitLakhs} L<span className="text-xs font-normal text-slate-600 font-sans"> / mo</span>
                </div>
              </div>

              <div className="pt-3 border-t border-blue-200/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <div>
                  <span className="text-xs text-slate-900 font-bold block">
                    Estimated Net Cash Surplus (~68% Ramp Utilization)
                  </span>
                  <span className="text-slate-600 text-[11px]">
                    After ~₹{fixedOverheadLakhs.toFixed(1)}L/mo shed rent, admin/sales payroll, freight &amp; BIS fees
                  </span>
                </div>
                <div className="text-xl font-black font-mono text-emerald-800 whitespace-nowrap">
                  ~₹{estNetEbitdaLakhs} L<span className="text-xs font-normal text-slate-600 font-sans"> / mo net</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-xs text-slate-700 space-y-1">
              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-blue-700" />
                Realistic Plant Payback Benchmark:
              </div>
              <p className="text-slate-600 leading-relaxed text-[11px]">
                At 25,000 bottles/day (~₹38L–₹48L turnkey CapEx) and ~₹{estNetEbitdaLakhs}L/mo net post-overhead cashflow during commercial ramp, machinery CapEx is typically recovered in <strong className="text-slate-900">6 to 9 months</strong> (excluding working capital and taxes).
              </p>
            </div>

            <button
              type="button"
              onClick={() => onOpenQuote('FINANCIAL-PLAN')}
              className="w-full py-3.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <span>Request Plant Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
