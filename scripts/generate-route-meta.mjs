import fs from 'node:fs';
import path from 'node:path';
import { VEDANTA_CATALOG } from '../src/data/catalog.js';

const DIST = path.resolve('dist');
const BASE_URL = 'https://vedantatechnologies.in';
const templateHtml = fs.readFileSync(path.join(DIST, 'index.html'), 'utf-8');

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteHtml(meta) {
  let html = templateHtml;
  const fullUrl = `${BASE_URL}${meta.path === '/' ? '/' : meta.path}`;
  const fullTitle = meta.title.includes('Vedanta Technologies')
    ? meta.title
    : `${meta.title} | Vedanta Technologies`;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeAttr(fullTitle)}</title>`);
  html = html.replace(
    /<meta\s+name="title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="title" content="${escapeAttr(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeAttr(fullUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeAttr(fullUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeAttr(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeAttr(meta.description)}" />`
  );
  if (meta.image) {
    const imgUrl = meta.image.startsWith('http') ? meta.image : `${BASE_URL}${meta.image}`;
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta property="og:image" content="${escapeAttr(imgUrl)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
      `<meta name="twitter:image" content="${escapeAttr(imgUrl)}" />`
    );
  }
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeAttr(fullTitle)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeAttr(meta.description)}" />`
  );
  return html;
}

const staticPages = [
  {
    path: '/machines',
    title: 'PET Blow Moulding Machines Catalog & Live Prices',
    description: 'Browse 16 industrial PET blow moulding machines, turnkey bottling lines, 20L jar blowers, and utilities with indicative ex-factory pricing in Vasai.',
    image: '/images/products/vt_blow_a4_oem_v2.jpg'
  },
  {
    path: '/turnkey',
    title: 'Turnkey Packaged Drinking Water & CSD Bottling Plants (40-120 BPM)',
    description: 'Complete turnkey water and carbonated soda lines (40 to 120 BPM) engineered with RO purification, PET blowing, RFC filling, and BIS IS:14543 lab setup.',
    image: '/images/products/vt_turnkey_60bpm_oem_v2.jpg'
  },
  {
    path: '/plant-layout',
    title: 'Turnkey Bottling Plant Layout & 8-Stage CAD Blueprint',
    description: 'Interactive 8-stage bottling line flow showing raw water treatment, RO purification, PET blowing, conveying, filling, labeling, and shrink packaging.',
    image: '/images/products/vt_turnkey_120bpm_oem_v2.jpg'
  },
  {
    path: '/calculator',
    title: 'Bottling Plant Sizer, CapEx & Power Utility Estimator',
    description: 'Calculate blow moulding machine capacity, RFC speed, electrical load (kW), compressor CFM, and floor space for packaged water and beverage plants.',
    image: '/images/products/vt_blow_a4_oem_v2.jpg'
  },
  {
    path: '/roi',
    title: 'Bottle Profit & ROI Calculator (500ml Manufacturing Cost)',
    description: 'Interactive per-bottle cost breakdown and monthly operating margin simulator for packaged drinking water plants in India.',
    image: '/images/products/vt_turnkey_60bpm_oem_v2.jpg'
  },
  {
    path: '/compliance',
    title: 'BIS IS:14543 Quality Laboratory Setup & Compliance Checklist',
    description: 'Complete microbiology and chemical laboratory equipment list, NABL calibration requirements, and cleanroom zoning for BIS IS:14543 licensing.',
    image: '/images/products/vt_lab_bis_oem_v2.jpg'
  },
  {
    path: '/factory',
    title: 'Vasai OEM Manufacturing Facility & Field Support Network',
    description: 'Visit Vedanta Technologies at Tirupati Venture Industrial Estate, Vasai Virar for pre-dispatch machinery inspection and Pan-India commissioning support.',
    image: '/images/products/vt_blow_s2_ad_oem_v2.jpg'
  },
  {
    path: '/guides',
    title: 'PET Blow Moulding & Bottling Plant Buyer Decision Guides',
    description: 'Supplier-sourced buyer guides comparing semi vs fully automatic blowers, 20L jar setups, 40-120 BPM plant costs, and PET preform weights.',
    image: '/images/products/vt_blow_jar20_oem_v2.jpg'
  },
  {
    path: '/contact',
    title: 'Contact Vasai Sales Engineering Desk & Request Quotation',
    description: 'Request official machine quotations, power utility SLDs, and CAD layouts directly from Vedanta Technologies in Vasai (+91 8850848971).',
    image: '/images/products/vt_blow_a4_oem_v2.jpg'
  }
];

const routes = [...staticPages];
for (const prod of VEDANTA_CATALOG) {
  const speed = prod.production_capacity_bph || prod.line_speed || '';
  const metaBase = {
    title: `${prod.model_code} | ${prod.name}`,
    description: `${prod.name} (${speed}). Ex-Factory Benchmark: ${prod.price_indicative} + 18% GST. ${prod.lead_time_days ? `Lead time: ${prod.lead_time_days}.` : ''}`,
    image: prod.image
  };
  routes.push({ ...metaBase, path: `/machine/${prod.slug}` });
  routes.push({ ...metaBase, path: `/machine/${prod.model_code}` });
}

for (const meta of routes) {
  const targetDir = path.join(DIST, meta.path.replace(/^\//, ''));
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), buildRouteHtml(meta), 'utf-8');
}

console.log(`Generated ${routes.length} static route HTML meta previews in dist/`);
