// Single Source of Truth for Vedanta Technologies Contact Info & Benchmark Unit Economics
// Imported cleanly across Navbar, Footer, Calculator, ROI, FAQ, Buyer Guides, and Quote Forms

export const VEDANTA_INFO = {
  brandName: 'Vedanta Technologies',
  shortTag: 'PET Machinery OEM',
  phoneDisplay: '+91 8850848971',
  phoneTel: '+918850848971',
  whatsappDigits: '918850848971',
  email: 'vedantatechn@gmail.com',
  gstin: '27CJGPS6985P1ZX',
  siteUrl: 'https://vedantatechnologies.in',
  addressShort: 'OEM Plant: Vasai, Maharashtra',
  addressFull:
    'Gala no. 13 Ground Floor, Sankalp Sidhi Complex, Tirupati Venture Industrial Estate, Vasai Virar, Maharashtra - 401208'
};

export const MONTHLY_WORKING_DAYS = 26;

// Shared 500ml Packaged Drinking Water Manufacturing Benchmarks (India, Ex-Factory)
export const WATER_500ML_COST_BREAKDOWN = [
  { item: 'PET Preform (11.5g virgin short-neck resin)', spec: '28mm PCO 1881 @ ₹125/kg', cost: 1.44, pct: '55%' },
  { item: 'HDPE Tamper-Evident Cap (28mm Alaska neck)', spec: 'Food-grade 1-piece closure', cost: 0.32, pct: '12%' },
  { item: 'BOPP Roll-Fed Label (Hot-Melt Wrap-Around)', spec: 'Pearlized roll film (vs ₹0.40 sticker)', cost: 0.18, pct: '7%' },
  { item: 'Power, Compressed Air & RO Purification', spec: 'Blowing, cooling & ozone stage', cost: 0.22, pct: '9%' },
  { item: 'Secondary LDPE Shrink Film', spec: 'Heat-shrunk 12/24 bottle pack', cost: 0.24, pct: '9%' },
  { item: 'Direct Factory Labor & Routine Spares', spec: 'Line operators & wear parts', cost: 0.20, pct: '8%' }
];

export const WATER_500ML_TOTAL_COST = Number(
  WATER_500ML_COST_BREAKDOWN.reduce((sum, r) => sum + r.cost, 0).toFixed(2)
); // ₹2.60

export const WATER_500ML_DEFAULT_WHOLESALE = 5.20; // ₹5.20 wholesale dispatch benchmark (range ₹4.80 - ₹6.50)
export const WATER_500ML_DEFAULT_MARGIN = Number(
  (WATER_500ML_DEFAULT_WHOLESALE - WATER_500ML_TOTAL_COST).toFixed(2)
); // ₹2.60 Gross Manufacturing Margin (before freight, GST & marketing)

export const MARGIN_PER_UNIT_BY_CATEGORY = {
  water: WATER_500ML_DEFAULT_MARGIN, // ₹2.60 / 500ml bottle
  csd: 3.80,   // Carbonated soft drink benchmark
  juice: 3.40, // Hot-fill / fruit drink benchmark
  jar: 15.00   // 20L returnable jar refill net operating margin (excl. jar purchase)
};

export const INQUIRY_PRESETS = [
  { value: 'CUSTOM-TURNKEY', label: 'Complete Turnkey Bottling Plant Proposal' },
  { value: 'CATALOG-DOWNLOAD', label: 'Complete Machinery Price List & Catalog Request' },
  { value: 'FACTORY-VISIT', label: 'Vasai Workshop Live Machine Trial Booking' },
  { value: 'CAD-LAYOUT', label: 'Custom 2D / 3D Factory CAD Floorplan Request' },
  { value: 'CAD-BLUEPRINT', label: '8-Stage Plant Utility & Cleanroom CAD Layout' },
  { value: 'FINANCIAL-PLAN', label: 'Bottling Project Feasibility & ROI Breakdown' },
  { value: 'FINANCIAL-MODEL', label: 'Custom ROI & Bank Loan Feasibility Sheet' },
  { value: 'PREFORM-CONSULTATION', label: 'PET Preform Weight & Neck Mould Consultation' },
  { value: 'GUIDE-CONSULT', label: 'Application Engineer Line-Sizing Consultation' },
  { value: 'TURNKEY-GENERAL', label: 'General Turnkey Plant Consultation (40-120 BPM)' },
  { value: 'BIS-LAB', label: 'Complete In-House BIS IS:14543 Lab Setup' }
];
