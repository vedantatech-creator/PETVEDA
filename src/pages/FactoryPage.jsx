import React from 'react';
import MetaSEO from '../components/MetaSEO';
import WhyChooseVedanta from '../components/WhyChooseVedanta';
import LocationHubs from '../components/LocationHubs';
import FaqSection from '../components/FaqSection';
import { Factory } from 'lucide-react';

export default function FactoryPage({ onOpenQuote }) {
  const factorySchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Vedanta Technologies OEM Manufacturing Plant",
    "description": "Primary machinery fabrication and assembly plant for PET blow moulding machines, turnkey water bottling lines, and automation systems.",
    "telephone": "+918850848971",
    "email": "vedantatechn@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Gala no. 13 Ground Floor, Sankalp Sidhi Complex, Tirupati Venture Ind Estate, Vasai Virar",
      "addressLocality": "Vasai",
      "addressRegion": "Maharashtra",
      "postalCode": "401208",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 19.3919,
      "longitude": 72.8397
    },
    "openingHours": "Mo-Sa 09:00-19:00"
  };

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Manufacturing Plant & Service Hubs", path: "/factory" }
  ];

  const TRIAL_SNAPSHOTS = [
    {
      title: "VT-BLOW-A4 Automated Servo Line",
      sub: "OEM Configuration Preview • 4-Cavity 4,800 BPH",
      img: "/images/products/vt_blow_a4_oem_v2.jpg"
    },
    {
      title: "VT-BLOW-S2-AD Auto-Drop Line",
      sub: "OEM Configuration Preview • 950mm Quartz Oven",
      img: "/images/products/vt_blow_s2_ad_oem_v2.jpg"
    },
    {
      title: "RFC Turnkey Water Bottling Assembly",
      sub: "OEM Configuration Preview • SS316 Monoblock",
      img: "/images/products/vt_turnkey_60bpm_oem_v2.jpg"
    }
  ];

  return (
    <div className="bg-white min-h-screen py-8 sm:py-12">
      <MetaSEO 
        title="Vasai OEM Manufacturing Facility & Regional Service Hubs | Vedanta Technologies"
        description="Visit Vedanta Technologies manufacturing plant at Sankalp Sidhi Complex, Vasai, Maharashtra. Direct OEM supply, pre-dispatch trial runs, and Pan-India field engineering network."
        keywords="Vedanta Technologies Vasai address, PET machine manufacturer Vasai, blow moulding machine factory Maharashtra, Tirupati Venture Ind Estate Vasai"
        canonicalUrl="https://vedantatechnologies.in/factory"
        schemaData={factorySchema}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 mb-10 sm:mb-12">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-800 text-xs font-mono font-semibold">
            <Factory className="w-3.5 h-3.5 text-blue-700" />
            OEM MANUFACTURING FACILITY & HEADQUARTERS
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight">
            Our Manufacturing Facility in Vasai, Maharashtra
          </h1>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Located in Vasai Virar, Vedanta Technologies fabricates, assembles, and factory-tests stretch blow moulders and filling lines before dispatch. Book an in-person visit or live WhatsApp trial video directly from our assembly floor.
          </p>
        </div>

        {/* Honest OEM Configuration Preview Grid (Real floor video available live on request) */}
        <p className="text-[11px] text-slate-600 text-center mb-4 font-medium">
          Illustrative OEM configuration previews shown below — live Vasai shop-floor machine trial videos are shared on WhatsApp before order confirmation.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          {TRIAL_SNAPSHOTS.map((card, i) => (
            <div key={i} className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between">
              <div className="h-44 bg-white rounded-xl border border-slate-200 p-3 flex items-center justify-center mb-3 overflow-hidden">
                <img
                  src={card.img}
                  alt={card.title}
                  width="360"
                  height="200"
                  loading="lazy"
                  className="max-h-full max-w-full object-contain"
                />
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{card.title}</div>
                <div className="text-xs text-slate-600 mt-0.5">{card.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Part 1: Why Choose Vedanta Standards */}
      <WhyChooseVedanta onOpenQuote={onOpenQuote} hideHeader={true} />

      {/* Part 2: Factory Location Details & Regional Hubs */}
      <LocationHubs onOpenQuote={onOpenQuote} />

      {/* Embedded FAQ Section */}
      <FaqSection onOpenQuote={onOpenQuote} limit={3} />
    </div>
  );
}
