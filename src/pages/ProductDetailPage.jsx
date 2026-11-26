import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  CheckCircle2,
  FileText,
  MessageSquare,
  ShieldCheck,
  ChevronRight,
  Play,
  Layers,
  Printer
} from 'lucide-react';
import MetaSEO from '../components/MetaSEO';
import FaqSection from '../components/FaqSection';
import { VEDANTA_CATALOG } from '../data/catalog';
import { VEDANTA_INFO } from '../data/benchmarks';
import PricingDisclaimer from '../components/PricingDisclaimer';
import SpecTooltip from '../components/SpecTooltip';
import AutoDropCycleVisualizer from '../components/AutoDropCycleVisualizer';

const SPEC_DEFINITIONS = {
  'Theoretical Output': 'Maximum blown containers per hour under optimal cycle timing and standard 500ml preform weight.',
  'Blowing Air Pressure': 'High-pressure air (25 to 35 Bar / ~500 PSI) delivered by a dedicated 3-stage compressor to form the bottle in the mould.',
  'Low Pressure Air': 'Standard 8-10 Bar utility air used for pneumatic cylinder movements, toggle clamping, and auto-ejection.',
  'Total Connected Load': 'Peak electrical power (kW) required to run infrared heating ovens, servo motors, and controls.',
  'Clamping Force': 'Mechanical toggle or hydraulic tonnage keeping mould platens sealed tight against blowing pressure.',
  'Heating Zones': 'Independent infrared quartz heating channels fine-tuned along the preform neck, body, and base.',
  'Clamping Cylinder': 'Primary pneumatic/hydraulic cylinder generating tonnage to hold the mould closed without parting flash.',
  'Tie-Rods': 'Four high-tensile chrome shafts guiding platen alignment so bottles blow evenly without neck tilt.',
  'PLC Controller': 'Industrial programmable controller managing preform heating timing, stretching stroke, and blow steps.'
};

function getContextualFaqCategories(category = '') {
  const c = category.toLowerCase();
  if (c.includes('turnkey')) return ['Turnkey Project Cost', 'Compliance & BIS', 'Service & Support'];
  if (c.includes('laboratory') || c.includes('regulatory')) return ['Compliance & BIS', 'Turnkey Project Cost', 'Service & Support'];
  return ['Pricing & Investment', 'Technical & Power', 'Operations & Tooling'];
}

export default function ProductDetailPage({ onOpenQuote }) {
  const { modelCode } = useParams();
  const [activeTab, setActiveTab] = useState('specs');
  const [videoSignal, setVideoSignal] = useState(0);

  const product = VEDANTA_CATALOG.find(
    (m) =>
      m.model_code.toLowerCase() === (modelCode || '').toLowerCase() ||
      m.slug.toLowerCase() === (modelCode || '').toLowerCase()
  );

  if (!product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-16 text-center max-w-2xl mx-auto">
        <MetaSEO
          title="Machine Model Not Found | Vedanta Technologies"
          description="The requested machinery model could not be found. Browse our full PET blow moulding catalog."
          canonicalUrl="https://vedantatechnologies.in/machines"
        />
        <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500 mb-4 border border-slate-200 shadow-2xs">
          <Layers className="w-8 h-8" />
        </div>
        <span className="text-xs font-semibold text-blue-800 bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200 mb-3">
          Catalog Resolution Notice
        </span>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-950 mb-2">
          Machine Model Not Found
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 mb-6 max-w-md">
          The requested model "{modelCode}" does not match our active production catalog or has moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/machines"
            className="inline-flex items-center gap-2 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-2.5 px-5 rounded-full transition-colors shadow-2xs"
          >
            <span>Browse Active Machinery Catalog</span>
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs py-2.5 px-5 rounded-full border border-slate-300 transition-colors shadow-2xs"
          >
            <span>Contact Factory Engineering</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `Hello Vedanta Technologies, I am inquiring about model ${product.model_code}: ${product.name}. Please share pricing, lead time, and technical brochure.`
    );
    window.open(`https://wa.me/${VEDANTA_INFO.whatsappDigits}?text=${text}`, '_blank');
  };

  const handleVideoAction = () => {
    if (product.video) {
      setVideoSignal((s) => s + 1);
      const el = document.getElementById('machine-demo');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      const text = encodeURIComponent(
        `Hello Vedanta Technologies, please share a factory trial video of ${product.model_code}: ${product.name} on WhatsApp.`
      );
      window.open(`https://wa.me/${VEDANTA_INFO.whatsappDigits}?text=${text}`, '_blank');
    }
  };

  const handlePrintDatasheet = () => {
    if (typeof window !== 'undefined' && window.print) {
      window.print();
    }
  };

  const related = VEDANTA_CATALOG.filter(
    (m) => m.category === product.category && m.model_code !== product.model_code
  ).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: [`https://vedantatechnologies.in${product.image}`],
    description: product.description,
    sku: product.model_code,
    mpn: product.model_code,
    brand: { "@type": "Brand", name: VEDANTA_INFO.brandName },
    category: product.category,
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "INR",
      lowPrice: product.price_value_lakhs ? product.price_value_lakhs * 100000 : 1500000,
      highPrice: (product.price_value_lakhs ? product.price_value_lakhs * 100000 : 1500000) * 1.35,
      offerCount: "1",
      availability: "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
      priceValidUntil: "2027-12-31",
      seller: { "@type": "Organization", name: VEDANTA_INFO.brandName }
    },
    additionalProperty: Object.entries(product.specifications || {}).map(([key, val]) => ({
      "@type": "PropertyValue",
      name: key,
      value: val
    }))
  };

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "PET Machinery Catalog", path: "/machines" },
    { name: product.name, path: `/machine/${product.slug}` }
  ];

  return (
    <div className="bg-white min-h-screen py-6 sm:py-8 lg:py-12">
      <MetaSEO
        title={`${product.model_code} | ${product.name}`}
        description={`${product.name} manufactured by Vedanta Technologies in Vasai, Maharashtra. Speed: ${product.production_capacity_bph || product.line_speed}. Indicative Ex-Factory Price: ${product.price_indicative}. Total Connected Load: ${product.total_connected_load_kw || product.power_required_kw || 'Standard'}.`}
        keywords={`${product.name}, ${product.model_code}, ${product.sub_category}, PET blow moulding machine India, Vedanta Technologies`}
        canonicalUrl={`https://vedantatechnologies.in/machine/${product.slug}`}
        ogImage={`https://vedantatechnologies.in${product.image}`}
        ogType="product"
        schemaData={productSchema}
        breadcrumbs={breadcrumbs}
      />

      {/* Print-Only OEM Datasheet Header */}
      <div className="hidden print:block border-b-2 border-slate-900 pb-4 mb-6 max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-start">
          <div>
            <div className="text-lg font-black uppercase tracking-tight text-slate-950">{VEDANTA_INFO.brandName}</div>
            <div className="text-xs font-mono text-slate-600">{VEDANTA_INFO.addressFull}</div>
          </div>
          <div className="text-right text-xs font-mono text-slate-700">
            <div>GSTIN: {VEDANTA_INFO.gstin}</div>
            <div>{VEDANTA_INFO.phoneDisplay} | {VEDANTA_INFO.email}</div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="no-print flex items-center gap-1.5 sm:gap-2 text-xs text-slate-600 mb-5 flex-wrap">
          <Link to="/" className="hover:text-blue-700 transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <Link to="/machines" className="hover:text-blue-700 transition-colors">Machinery</Link>
          <ChevronRight className="w-3 h-3 text-slate-400" />
          <span className="font-mono text-slate-900 font-semibold truncate max-w-[180px] sm:max-w-none">{product.model_code}</span>
        </nav>

        {/* Title */}
        <div className="space-y-2 mb-6 sm:mb-7">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono font-bold text-blue-800 bg-blue-50 px-3 py-1 rounded-full border border-blue-200">
              {product.model_code}
            </span>
            <span className="text-xs text-slate-600 font-medium">
              {product.series} • {product.sub_category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-[42px] font-black text-slate-950 tracking-tight leading-tight">
            {product.name}
          </h1>
        </div>

        {/* Summary & Action Bar */}
        <div className="industrial-card p-4 sm:p-5 bg-slate-50/80 border border-slate-200 mb-8 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
          <div className="flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            <div>
              <span className="text-[11px] text-slate-600 uppercase font-mono block font-semibold">Ex-Factory Vasai Benchmark:</span>
              <span className="text-xl sm:text-2xl font-black text-slate-950 font-mono whitespace-nowrap">
                {product.price_indicative}
              </span>
            </div>
            <span className="text-xs text-slate-600 font-mono">
              + {product.gst_rate || '18% GST Applicable'}
            </span>
            {product.lead_time_days && (
              <span className="text-xs bg-white text-slate-700 px-2.5 py-0.5 rounded-full border border-slate-200 font-mono font-medium">
                Lead Time: {product.lead_time_days}
              </span>
            )}
          </div>

          <div className="no-print grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 w-full lg:w-auto shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote(product.model_code)}
              className="inline-flex items-center justify-center gap-1.5 bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-2.5 px-4 rounded-full shadow-2xs transition-all cursor-pointer whitespace-nowrap"
            >
              <FileText className="w-3.5 h-3.5 shrink-0" />
              <span>Request Quote</span>
            </button>

            <button
              type="button"
              onClick={handlePrintDatasheet}
              className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-xs py-2.5 px-4 rounded-full transition-all cursor-pointer shadow-2xs whitespace-nowrap"
              title="Save or Print OEM Technical Datasheet PDF"
            >
              <Printer className="w-3.5 h-3.5 text-slate-700 shrink-0" />
              <span>PDF Datasheet</span>
            </button>

            <button
              type="button"
              onClick={handleVideoAction}
              className="inline-flex items-center justify-center gap-1.5 bg-white hover:bg-blue-50 text-blue-800 border border-blue-300 font-semibold text-xs py-2.5 px-4 rounded-full transition-all cursor-pointer shadow-2xs whitespace-nowrap"
            >
              <Play className="w-3.5 h-3.5 text-blue-700 fill-blue-700 shrink-0" />
              <span>{product.video ? 'Watch 18s Run Video' : 'Request Floor Video'}</span>
            </button>

            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold text-xs py-2.5 px-4 rounded-full transition-all cursor-pointer whitespace-nowrap"
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
              <span>WhatsApp Chat</span>
            </button>
          </div>
        </div>

        {/* Main Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-12 sm:mb-14">
          <div className="lg:col-span-6 bg-slate-50 rounded-2xl border border-slate-200 p-5 sm:p-7 h-64 sm:h-80 lg:h-96 flex flex-col items-center justify-center relative overflow-hidden">
            <img
              src={product.image}
              alt={`Vedanta Technologies ${product.name} ${product.model_code}`}
              width="600"
              height="450"
              fetchPriority="high"
              className="max-h-full max-w-full object-contain"
            />
            <div className="absolute top-3 left-3 bg-white/95 px-2.5 py-0.5 rounded-full text-[11px] text-slate-700 border border-slate-200 font-mono font-semibold shadow-2xs">
              {product.production_capacity_bph ? product.production_capacity_bph.split('(')[0] : product.line_speed}
            </div>
            <div className="no-print absolute bottom-2.5 right-3 text-[11px] text-slate-600 font-medium bg-white/90 px-2.5 py-0.5 rounded-full border border-slate-200">
              OEM Configuration Preview
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div>
              <h2 className="text-xs sm:text-sm font-mono uppercase tracking-wider text-slate-600 font-bold mb-2">
                Executive Overview
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 text-xs">
              {(product.production_capacity_bph || product.line_speed) && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-600 uppercase font-mono block font-semibold">Speed / Throughput</span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 font-mono mt-0.5 block">
                    {product.production_capacity_bph || product.line_speed}
                  </span>
                </div>
              )}

              {(product.container_volume_range || product.water_flow_rate_lph || product.automation_grade) && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-600 uppercase font-mono block font-semibold">
                    {product.container_volume_range
                      ? 'Container Range'
                      : product.water_flow_rate_lph
                        ? 'Filtration Capacity'
                        : 'Automation Grade'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 font-mono mt-0.5 block">
                    {product.container_volume_range || product.water_flow_rate_lph || product.automation_grade}
                  </span>
                </div>
              )}

              {(product.blowing_pressure_bar || product.footprint_required) && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-600 uppercase font-mono block font-semibold">
                    {product.blowing_pressure_bar ? 'Blowing Pressure' : 'Plant Footprint'}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 font-mono mt-0.5 block">
                    {product.blowing_pressure_bar || product.footprint_required}
                  </span>
                </div>
              )}

              {(product.total_connected_load_kw || product.power_required_kw) && (
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[11px] text-slate-600 uppercase font-mono block font-semibold">Power Requirement</span>
                  <span className="text-xs sm:text-sm font-bold text-blue-800 font-mono mt-0.5 block">
                    {product.total_connected_load_kw || product.power_required_kw}
                  </span>
                </div>
              )}
            </div>

            {product.warranty && (
              <div className="bg-slate-50 border border-slate-200 p-3 sm:p-3.5 rounded-xl text-xs text-slate-700 flex items-center gap-2.5 sm:gap-3">
                <ShieldCheck className="w-5 h-5 text-blue-700 shrink-0" />
                <span><strong>OEM Warranty:</strong> {product.warranty} with Pan-India service engineer support.</span>
              </div>
            )}
          </div>
        </div>

        {/* Interactive Animated Working Cycle & Video Demo */}
        {(product.hasAnimatedDemo || product.video) && (
          <div id="machine-demo" className="no-print">
            <AutoDropCycleVisualizer videoSrc={product.video} forceVideoSignal={videoSignal} />
          </div>
        )}

        {/* Tabbed Engineering Data (Print always shows Specifications table too) */}
        <div className="mb-12 sm:mb-16">
          <div className="no-print flex border-b border-slate-200 gap-2 mb-6 sm:mb-8 text-xs font-semibold overflow-x-auto whitespace-nowrap scrollbar-none pb-1">
            <button
              type="button"
              onClick={() => setActiveTab('specs')}
              className={`pb-3 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'specs' ? 'border-blue-700 text-blue-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Technical Specifications
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('usps')}
              className={`pb-3 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'usps' ? 'border-blue-700 text-blue-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Engineered Advantages
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('applications')}
              className={`pb-3 px-3 border-b-2 transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'applications' ? 'border-blue-700 text-blue-700 font-bold' : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Target Applications
            </button>
          </div>

          {activeTab === 'specs' && (
            <div className="industrial-card p-4 sm:p-8 bg-white border border-slate-200">
              <h3 className="text-base font-bold text-slate-950 mb-4">
                Factory Parameters & Mechanical Tolerances
              </h3>
              {product.specifications ? (
                <div className="overflow-x-auto -mx-2 sm:mx-0">
                  <table className="w-full min-w-[460px] text-left border-collapse border border-slate-200 text-xs">
                    <tbody>
                      {Object.entries(product.specifications).map(([key, val], idx) => (
                        <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-slate-50'}>
                          <td className="p-3 border border-slate-200 font-semibold text-slate-800 w-1/3">
                            {SPEC_DEFINITIONS[key] ? <SpecTooltip term={key} definition={SPEC_DEFINITIONS[key]} /> : key}
                          </td>
                          <td className="p-3 border border-slate-200 text-slate-700 font-mono">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className="text-xs text-slate-600">Contact factory engineers for custom CAD drawings and parameter sheets.</p>
              )}

              <PricingDisclaimer className="mt-5" />
            </div>
          )}

          {activeTab === 'usps' && (
            <div className="industrial-card p-4 sm:p-8 bg-white border border-slate-200">
              <h3 className="text-base font-bold text-slate-950 mb-4">
                Engineering Highlights & Built-in Efficiencies
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-xs text-slate-700">
                {product.usps.map((usp, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                    <span className="leading-relaxed font-medium">{usp}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {activeTab === 'applications' && (
            <div className="industrial-card p-4 sm:p-8 bg-white border border-slate-200">
              <h3 className="text-base font-bold text-slate-950 mb-4">
                Recommended Packaging Verticals
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-xs">
                {product.target_applications.map((app, idx) => (
                  <div key={idx} className="bg-slate-50 p-3.5 sm:p-4 rounded-xl border border-slate-200 font-semibold text-slate-900 flex items-center gap-2.5">
                    <span className="w-2 h-2 rounded-full bg-blue-700 shrink-0"></span>
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Related Equipment */}
        {related.length > 0 && (
          <div className="no-print border-t border-slate-200 pt-10 pb-12">
            <h3 className="text-lg sm:text-xl font-bold text-slate-950 mb-6">
              Complementary Machinery in {product.category}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
              {related.map((rel) => (
                <Link
                  key={rel.model_code}
                  to={`/machine/${rel.slug}`}
                  className="industrial-card p-4 sm:p-5 bg-white border border-slate-200 group block hover:border-blue-700 transition-colors"
                >
                  <div className="h-40 bg-slate-50 rounded-lg p-3 mb-3 flex items-center justify-center">
                    <img
                      src={rel.image}
                      alt={`Vedanta ${rel.name}`}
                      width="240"
                      height="160"
                      loading="lazy"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div className="text-xs font-mono font-bold text-blue-800">{rel.model_code}</div>
                  <div className="text-sm font-bold text-slate-950 mt-1">{rel.name}</div>
                  <div className="text-xs font-mono font-bold text-slate-700 mt-2">{rel.price_indicative}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Category-Prioritized Contextual FAQ */}
      <div className="no-print">
        <FaqSection
          onOpenQuote={onOpenQuote}
          preferredCategories={getContextualFaqCategories(product.category)}
          limit={4}
        />
      </div>
    </div>
  );
}
