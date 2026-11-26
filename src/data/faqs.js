// Master FAQ dataset for Vedanta Technologies
// Used across FaqSection component and Schema.org FAQPage structured data
import {
  WATER_500ML_TOTAL_COST,
  WATER_500ML_DEFAULT_WHOLESALE,
  WATER_500ML_DEFAULT_MARGIN
} from './benchmarks';

export const VEDANTA_FAQS = [
  {
    category: "Pricing & Investment",
    question: "What is the price of a fully automatic PET blow moulding machine in India?",
    answer: "Vedanta Technologies manufactures fully automatic PET blow moulding machines starting from ₹11,00,000 for a 2-cavity unit (VT-BLOW-A2, 1,800 - 2,200 BPH) up to ₹28,00,000 - ₹36,00,000 for high-speed 6-cavity servo models (VT-BLOW-A6, 6,000 - 8,000 BPH). Semi-automatic 2-cavity models start at ₹3,00,000 for VT-BLOW-S2 Auto-Drop and ₹3,50,000 - ₹4,50,000 for VT-BLOW-S2. All prices exclude 18% GST (HSN Code 84773000) and include a 12-month comprehensive OEM warranty."
  },
  {
    category: "Turnkey Project Cost",
    question: "What is the total project cost to set up a 40 BPM mineral water bottling plant?",
    answer: "A complete turnkey 40 BPM (2,400 bottles/hour) packaged drinking water plant (VT-TURNKEY-40BPM) is priced indicatively at ₹28,00,000 - ₹34,00,000. Scope includes a 3,000 LPH dual-pass RO water treatment system with UV/Ozone disinfection, VT-BLOW-A4 automatic PET blow moulder, RFC 12-12-4 SS316 monoblock, online batch coding, BOPP labeling, shrink tunnel packaging, and mandatory BIS IS:14543 laboratory setup."
  },
  {
    category: "Technical & Power",
    question: "What is the connected electrical load and power consumption for a 4-cavity machine?",
    answer: "A Vedanta 4-cavity automatic machine has a total connected electrical load of 32 kW to 42 kW, with an average running power consumption of 22 kW to 26 kW. Our machines feature 8-zone independent PID infrared quartz heating tunnels with preform rotation, cutting preform heating energy by up to 30% compared to conventional tubular heaters. We also integrate an air recovery unit that recirculates 25-30% of blowing air back into pneumatic operations."
  },
  {
    category: "Compliance & BIS",
    question: "What laboratory equipment is mandatory for BIS IS:14543 mineral water certification?",
    answer: "Under Bureau of Indian Standards IS:14543 (Packaged Drinking Water), every licensed plant must maintain an on-site physical, chemical, and microbiological testing laboratory. Mandatory equipment includes: Laminar Air Flow bench (ISO Class 5 / Class 100 local zone), Autoclave, B.O.D. Incubator, Bacteriological Incubator, Colony Counter, Turbidity Meter, pH Meter, TDS Meter, Spectrophotometer, and NABL-traceable glassware. Vedanta supplies turnkey BIS laboratory equipment packages (BIS licence is issued by BIS after inspection)."
  },
  {
    category: "Operations & Tooling",
    question: "How long does a mold changeover take, and what bottle volumes are supported?",
    answer: "With Vedanta's quick-clamp mold locking system, two trained operators can complete a full mold changeover in under 25 minutes. Our machines support bottle volumes from 100 ml to 2,000 ml (2 Litres) with neck finishes ranging from 28 mm PCO 1810/1881 to 38 mm wide-mouth juice and edible oil necks. For 20-litre (5-gallon) commercial water jars, we manufacture dedicated heavy-duty stretch blow machines."
  },
  {
    category: "Profitability",
    question: "What is the expected profit margin per 500ml water bottle produced?",
    answer: `Based on our Indian 11.5g preform manufacturing benchmark, direct ex-factory production cost for a 500ml bottle is approximately ₹${WATER_500ML_TOTAL_COST.toFixed(2)} (Preform 11.5g: ₹1.44, Cap: ₹0.32, BOPP label: ₹0.18, Power & RO: ₹0.22, Shrink film: ₹0.24, Labor & spares: ₹0.20). At a typical wholesale dispatch rate of ₹${WATER_500ML_DEFAULT_WHOLESALE.toFixed(2)} (market range ₹4.80 - ₹6.50), ex-factory gross manufacturing margin averages ₹${WATER_500ML_DEFAULT_MARGIN.toFixed(2)} per bottle before outbound logistics, GST, and distribution discounts.`
  },
  {
    category: "Service & Support",
    question: "Where is Vedanta Technologies located and what are your delivery lead times?",
    answer: "Our primary manufacturing facility is located in Vasai-Virar (Tirupati Venture Industrial Estate, Palghar, Maharashtra). Standard PET blow moulding machines have a factory dispatch lead time of 20 to 25 working days. Complete turnkey bottling lines require 35 to 45 days. We provide Pan-India engineer dispatch for on-site commissioning, civil foundation drawings, and lifetime technical support with genuine spare parts stocked in Mumbai, Delhi, Bengaluru, and Ahmedabad."
  }
];
