import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import {
  Search,
  FileText,
  ChevronRight,
  Calculator,
  SlidersHorizontal,
  X,
  Check,
  GitCompareArrows,
  ArrowUp
} from 'lucide-react';
import MetaSEO from '../components/MetaSEO';
import { VEDANTA_CATALOG } from '../data/catalog';
import ScrollReveal, { StaggerGrid } from '../components/ScrollReveal';
import PricingDisclaimer from '../components/PricingDisclaimer';

function getCompareGroup(prod) {
  const c = (prod?.category || '').toLowerCase();
  if (c.includes('blow')) return 'PET Blow Moulders';
  if (c.includes('turnkey')) return 'Turnkey Bottling Plants';
  return 'Downstream, Utilities & Lab';
}

function matchesCategory(prod, catId) {
  if (!catId || catId === 'all') return true;
  const catLower = prod.category.toLowerCase();
  const subLower = prod.sub_category.toLowerCase();
  const nameLower = prod.name.toLowerCase();
  const filterLower = catId.toLowerCase();

  if (filterLower === 'fully automatic') {
    return subLower.includes('fully automatic') || nameLower.includes('fully automatic');
  } else if (filterLower === 'semi-automatic') {
    return subLower.includes('semi-automatic') || nameLower.includes('semi');
  } else if (filterLower === 'large container') {
    return subLower.includes('jar') || nameLower.includes('jar') || nameLower.includes('20-litre');
  } else if (filterLower === 'turnkey') {
    return catLower.includes('turnkey') || nameLower.includes('turnkey') || nameLower.includes('plant');
  } else if (filterLower === 'packaging') {
    return (
      catLower.includes('labeling') ||
      catLower.includes('packaging') ||
      catLower.includes('utility') ||
      catLower.includes('auxiliary') ||
      catLower.includes('laboratory')
    );
  }
  return true;
}

export default function MachinesPage({ onOpenQuote }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('cat') || 'all';
  const urlSearch = searchParams.get('search') || '';
  const [searchTerm, setSearchTerm] = useState(urlSearch);
  const [sortBy, setSortBy] = useState('default');
  const [compareCodes, setCompareCodes] = useState([]);
  const [compareModalOpen, setCompareModalOpen] = useState(false);
  const [prevUrlSearch, setPrevUrlSearch] = useState(urlSearch);

  if (urlSearch !== prevUrlSearch) {
    setPrevUrlSearch(urlSearch);
    setSearchTerm(urlSearch);
  }

  const categories = [
    { id: 'all', label: `All Equipment (${VEDANTA_CATALOG.length})` },
    {
      id: 'Fully Automatic',
      label: `Fully Automatic (${VEDANTA_CATALOG.filter((p) => matchesCategory(p, 'Fully Automatic')).length})`
    },
    {
      id: 'Semi-Automatic',
      label: `Semi-Automatic (${VEDANTA_CATALOG.filter((p) => matchesCategory(p, 'Semi-Automatic')).length})`
    },
    {
      id: 'Large Container',
      label: `20L & 5L Jars (${VEDANTA_CATALOG.filter((p) => matchesCategory(p, 'Large Container')).length})`
    },
    {
      id: 'Turnkey',
      label: `Turnkey Plants (${VEDANTA_CATALOG.filter((p) => matchesCategory(p, 'Turnkey')).length})`
    },
    {
      id: 'Packaging',
      label: `Packaging, Utilities & Lab (${VEDANTA_CATALOG.filter((p) => matchesCategory(p, 'Packaging')).length})`
    }
  ];

  const handleSelectCategory = (catId) => {
    const next = new URLSearchParams(searchParams);
    if (catId === 'all') next.delete('cat');
    else next.set('cat', catId);
    setSearchParams(next);
  };

  const activeCompareGroup =
    compareCodes.length > 0
      ? getCompareGroup(VEDANTA_CATALOG.find((p) => p.model_code === compareCodes[0]))
      : null;

  const toggleCompare = (modelCode) => {
    const target = VEDANTA_CATALOG.find((p) => p.model_code === modelCode);
    const targetGroup = getCompareGroup(target);
    setCompareCodes((prev) => {
      if (prev.includes(modelCode)) return prev.filter((c) => c !== modelCode);
      if (prev.length > 0) {
        const firstGroup = getCompareGroup(VEDANTA_CATALOG.find((p) => p.model_code === prev[0]));
        if (targetGroup !== firstGroup) return prev;
      }
      if (prev.length >= 3) return [...prev.slice(1), modelCode];
      return [...prev, modelCode];
    });
  };

  const comparedProducts = VEDANTA_CATALOG.filter((p) => compareCodes.includes(p.model_code));

  const bestSellers = VEDANTA_CATALOG.filter((p) => p.is_best_seller).slice(0, 4);

  const normalizeQuery = (str) =>
    (str || '')
      .toLowerCase()
      .replace(/autometic/g, 'automatic')
      .replace(/moulding/g, 'molding')
      .replace(/[-_.,/\\+]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const filtered = VEDANTA_CATALOG.filter((prod) => {
    const rawSearch = searchTerm.trim();
    if (rawSearch !== '') {
      const normalizedQuery = normalizeQuery(rawSearch);
      const queryWords = normalizedQuery.split(' ').filter(Boolean);
      const targetText = normalizeQuery(
        `${prod.name} ${prod.model_code} ${prod.category} ${prod.sub_category} ${prod.description} ${prod.production_capacity_bph || ''} ${prod.total_connected_load_kw || ''} ${prod.cavity || ''} cavity ${(prod.target_applications || []).join(' ')}`
      );
      return queryWords.every((word) => targetText.includes(word));
    }
    return matchesCategory(prod, activeCategory);
  });

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === 'default') {
      if ((b.bph_numeric || 0) !== (a.bph_numeric || 0)) return (b.bph_numeric || 0) - (a.bph_numeric || 0);
      if ((b.power_kw_numeric || 0) !== (a.power_kw_numeric || 0)) return (b.power_kw_numeric || 0) - (a.power_kw_numeric || 0);
      return (b.price_value_lakhs || 0) - (a.price_value_lakhs || 0);
    }
    if (sortBy === 'bph_asc') return (a.bph_numeric || 0) - (b.bph_numeric || 0);
    if (sortBy === 'power_asc') return (a.power_kw_numeric || 0) - (b.power_kw_numeric || 0);
    if (sortBy === 'price_asc') return (a.price_value_lakhs || 0) - (b.price_value_lakhs || 0);
    if (sortBy === 'price_desc') return (b.price_value_lakhs || 0) - (a.price_value_lakhs || 0);
    return 0;
  });

  const catalogSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Vedanta Technologies PET Blow Moulding Machines Catalog",
    description:
      "Comprehensive catalog of linear stretch blow moulding machines, turnkey bottling plants, 20L jar blowers, and packaging automation.",
    itemListElement: sorted.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      url: `https://vedantatechnologies.in/machine/${item.slug}`,
      name: item.name,
      image: `https://vedantatechnologies.in${item.image}`
    }))
  };

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "PET Machinery Catalog", path: "/machines" }
  ];

  const scrollToFilterBar = () => {
    const el = document.getElementById('catalog-controls');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="bg-white min-h-screen py-8 lg:py-12">
      <MetaSEO
        title="PET Blow Moulding Machines Catalog & Live Prices | Vedanta Technologies"
        description="Browse 16 models of Fully Automatic (2 to 6 cavity) and Semi-Automatic PET Blow Moulding Machines, Turnkey Bottling Plants, and 20L Jar Blowers in Vasai, Maharashtra."
        keywords="PET blow moulding machines catalog, 4 cavity pet machine price, 2 cavity fully automatic blowing machine, 20 litre jar blowing machine, Vedanta Technologies Vasai"
        canonicalUrl="https://vedantatechnologies.in/machines"
        schemaData={catalogSchema}
        breadcrumbs={breadcrumbs}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-900 text-xs font-semibold mb-3">
            <span>Vasai OEM Manufacturing</span>
            <span className="text-slate-300">|</span>
            <span className="text-blue-700 font-semibold">{VEDANTA_CATALOG.length} Industrial Models</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-slate-950 tracking-tight leading-tight">
            Industrial PET Blow Moulding Machines & Downstream Automation
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
            Engineered in Vasai with Schneider/Delta/SARIKA PLC controls, infrared quartz heating, and 12-month OEM factory warranty.
          </p>
        </div>

        {/* Popular Flagship Shelf */}
        <section className="mb-10 sm:mb-14">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-blue-700 shrink-0" />
              <h2 className="text-sm sm:text-base font-bold text-slate-950 tracking-tight font-sans">
                Flagship Production Models
              </h2>
            </div>
            <span className="text-xs text-slate-600 font-medium">Most Requested Capacities</span>
          </div>

          <StaggerGrid className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {bestSellers.map((item) => (
              <div
                key={`bestseller-${item.model_code}`}
                className="group bg-slate-50/70 border border-slate-200 rounded-2xl p-4 flex flex-col justify-between hover:border-blue-700 hover:shadow-md hover:-translate-y-1 transition-all duration-200 shadow-2xs h-full"
              >
                <div>
                  <div className="h-40 bg-white rounded-xl p-3 mb-3 flex items-center justify-center relative border border-slate-200/80 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      width="280"
                      height="160"
                      className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
                    />
                    <div className="absolute top-2 left-2 bg-blue-700 text-white px-2 py-0.5 rounded text-[11px] font-mono font-bold">
                      {item.model_code}
                    </div>
                  </div>

                  <div className="space-y-1 mb-3">
                    <h3 className="text-sm font-bold text-slate-950 leading-snug">{item.name}</h3>
                    <div className="text-base font-black text-slate-950 font-mono pt-1 whitespace-nowrap">
                      {item.price_indicative}
                    </div>
                    <span className="block text-[11px] text-slate-600 font-mono">
                      Ex-factory + 18% GST • {item.lead_time_days}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono mb-3">
                    <div className="bg-white p-1.5 rounded border border-slate-200">
                      <span className="text-[10px] text-slate-600 block uppercase">Output</span>
                      <span className="font-bold text-slate-900 truncate block">
                        {item.bph_numeric ? `${item.bph_numeric.toLocaleString()} BPH` : 'Line Rated'}
                      </span>
                    </div>
                    <div className="bg-white p-1.5 rounded border border-slate-200">
                      <span className="text-[10px] text-slate-600 block uppercase">Power</span>
                      <span className="font-bold text-blue-800 truncate block">
                        {item.power_kw_numeric ? `${item.power_kw_numeric} kW` : 'Standard'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200 mt-auto">
                  <Link
                    to={`/machine/${item.slug}`}
                    className="flex items-center justify-center gap-1 bg-white hover:bg-slate-100 active:scale-95 text-slate-800 font-semibold text-xs py-2 rounded-full border border-slate-300 transition-all"
                  >
                    <span>View Specs</span>
                    <ChevronRight className="w-3 h-3 text-slate-600" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => onOpenQuote(item.model_code)}
                    className="flex items-center justify-center gap-1 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-semibold text-xs py-2 rounded-full transition-all cursor-pointer shadow-2xs"
                  >
                    <FileText className="w-3 h-3" />
                    <span>Request Quote</span>
                  </button>
                </div>
              </div>
            ))}
          </StaggerGrid>
        </section>

        {/* Mobile Sticky Quick Filter Summary Bar */}
        <div className="lg:hidden sticky top-[96px] z-30 -mx-4 px-4 py-2 mb-3 bg-white/95 backdrop-blur-md border-y border-slate-200 flex items-center justify-between text-xs shadow-2xs">
          <span className="font-semibold text-slate-800">
            Showing <span className="font-mono text-blue-800 font-bold">{sorted.length}</span> {activeCategory === 'all' ? 'models' : activeCategory}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={scrollToFilterBar}
              className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-800 font-semibold border border-slate-300 text-[11px] cursor-pointer"
            >
              <SlidersHorizontal className="w-3 h-3 text-blue-700" />
              <span>Filters</span>
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-100 text-slate-800 font-semibold border border-slate-300 text-[11px] cursor-pointer"
            >
              <ArrowUp className="w-3 h-3" />
              <span>Top</span>
            </button>
          </div>
        </div>

        {/* FILTER & SORT CONTROLS */}
        <div id="catalog-controls" className="bg-slate-50 border border-slate-300 rounded-2xl p-4 sm:p-5 mb-8 space-y-4 scroll-mt-28">
          <div className="relative w-full">
            <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              aria-label="Universal search across all machinery models"
              placeholder="Search models, e.g. 4 cavity, 20L, BOPP..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 bg-white border border-slate-300 rounded-xl text-xs sm:text-sm text-slate-900 placeholder-slate-500 focus:outline-none focus:border-blue-700 shadow-2xs transition-colors"
            />
            {searchTerm.trim() !== '' && (
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 p-1 rounded-full cursor-pointer"
                aria-label="Clear search"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="relative">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 pr-8 scrollbar-none text-xs">
              <span className="text-[11px] font-mono font-bold uppercase text-slate-600 shrink-0">
                Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleSelectCategory(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full whitespace-nowrap font-medium transition-all cursor-pointer shrink-0 ${
                    activeCategory === cat.id && !searchTerm.trim()
                      ? 'bg-blue-700 text-white font-semibold shadow-2xs'
                      : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-300'
                  }`}
                >
                  {cat.id === 'all' && searchTerm.trim() ? 'All Equipment' : cat.label}
                </button>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 top-0 bottom-1 w-8 bg-gradient-to-l from-slate-50 to-transparent lg:hidden"
            />
          </div>

          {searchTerm.trim() !== '' && (
            <div className="flex items-center justify-between text-xs font-mono text-slate-700 bg-blue-50/70 p-2.5 rounded-lg border border-blue-200">
              <span>
                Showing <strong>{filtered.length}</strong> matching models for: "<em>{searchTerm}</em>"
              </span>
              <button
                type="button"
                onClick={() => setSearchTerm('')}
                className="text-blue-700 font-bold hover:underline cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          )}

          <div className="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-blue-700" />
              <span className="font-mono font-bold text-slate-800 uppercase text-[11px]">Sort Catalog:</span>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {[
                { key: 'default', label: 'Output (High → Low)' },
                { key: 'bph_asc', label: 'Output (Low → High)' },
                { key: 'power_asc', label: 'Power kW (Low → High)' },
                { key: 'price_asc', label: 'Price (Low → High)' },
                { key: 'price_desc', label: 'Price (High → Low)' }
              ].map((s) => (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => setSortBy(s.key)}
                  className={`px-2.5 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    sortBy === s.key
                      ? 'bg-blue-700 text-white font-bold'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-300'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* FULL MACHINERY LISTING (Grouped cleanly by category when default view is active) */}
        {(() => {
          const showGrouped = activeCategory === 'all' && searchTerm.trim() === '' && sortBy === 'default';
          const sections = showGrouped
            ? [
                { title: 'PET Blow Moulding Machines', items: sorted.filter((p) => getCompareGroup(p) === 'PET Blow Moulders') },
                { title: 'Turnkey Water & Beverage Plants', items: sorted.filter((p) => getCompareGroup(p) === 'Turnkey Bottling Plants') },
                { title: 'Downstream Packaging, Utilities & Lab', items: sorted.filter((p) => getCompareGroup(p) === 'Downstream, Utilities & Lab') }
              ].filter((sec) => sec.items.length > 0)
            : [{ title: null, items: sorted }];

          return (
            <div className="space-y-10 mb-14">
              {sections.map((section, secIdx) => (
                <div key={section.title || secIdx}>
                  {section.title && (
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-5">
                      <h2 className="text-base sm:text-lg font-extrabold text-slate-950 tracking-tight">
                        {section.title}
                      </h2>
                      <span className="text-xs font-mono font-semibold text-slate-600">
                        {section.items.length} {section.items.length === 1 ? 'Model' : 'Models'}
                      </span>
                    </div>
                  )}
                  <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {section.items.map((prod) => {
                      const isSelected = compareCodes.includes(prod.model_code);
                      const groupMismatch = Boolean(activeCompareGroup && getCompareGroup(prod) !== activeCompareGroup && !isSelected);
                      return (
                        <div
                          key={prod.model_code}
                          className={`group bg-white border rounded-2xl p-5 flex flex-col justify-between hover:border-blue-700 hover:shadow-md hover:-translate-y-1 transition-all duration-200 shadow-2xs h-full ${
                            isSelected ? 'border-blue-700 ring-1 ring-blue-700/30' : 'border-slate-200'
                          }`}
                        >
                          <div>
                            <div className="h-52 bg-white rounded-xl p-3 mb-4 flex items-center justify-center relative overflow-hidden border border-slate-200/80">
                              <img
                                src={prod.image}
                                alt={`Vedanta Technologies ${prod.name} ${prod.model_code}`}
                                width="380"
                                height="208"
                                loading="lazy"
                                className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300 ease-out"
                              />
                              <div className="absolute top-3 left-3 bg-white px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold text-slate-800 border border-slate-200 shadow-2xs">
                                {prod.model_code}
                              </div>
                              <button
                                type="button"
                                disabled={groupMismatch}
                                onClick={() => toggleCompare(prod.model_code)}
                                aria-pressed={isSelected}
                                title={groupMismatch ? `Compare is scoped to ${activeCompareGroup}` : 'Add to side-by-side comparison'}
                                className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors inline-flex items-center gap-1 ${
                                  groupMismatch
                                    ? 'bg-slate-100 text-slate-500 border-slate-200 opacity-65 cursor-not-allowed'
                                    : isSelected
                                      ? 'bg-blue-700 text-white border-blue-700 cursor-pointer'
                                      : 'bg-white/95 text-slate-700 border-slate-300 hover:bg-slate-100 cursor-pointer'
                                }`}
                              >
                                {isSelected ? <Check className="w-3 h-3" /> : <GitCompareArrows className="w-3 h-3" />}
                                <span>{isSelected ? 'Selected' : 'Compare'}</span>
                              </button>
                            </div>

                            <div className="space-y-1 mb-4">
                              <span className="text-[11px] font-mono text-slate-600 uppercase block font-semibold">
                                {prod.series}
                              </span>
                              <h2 className="text-base font-bold text-slate-950 leading-snug">{prod.name}</h2>
                              <div className="pt-2">
                                <span className="text-[11px] text-slate-600 uppercase font-mono block">Indicative Ex-Factory:</span>
                                <span className="text-lg font-black text-slate-950 font-mono whitespace-nowrap">
                                  {prod.price_indicative}
                                </span>
                                <span className="block text-[11px] text-slate-600 font-mono mt-0.5">
                                  Excludes 18% GST • Lead time: {prod.lead_time_days}
                                </span>
                              </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs mb-4">
                              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                <span className="text-[11px] text-slate-600 block font-mono uppercase font-semibold">Capacity</span>
                                <span className="text-slate-900 font-bold font-mono text-xs block leading-snug">
                                  {prod.bph_numeric
                                    ? `${prod.bph_numeric.toLocaleString()} BPH`
                                    : prod.production_capacity_bph
                                      ? prod.production_capacity_bph.split('(')[0]
                                      : 'Line Rated'}
                                </span>
                              </div>

                              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                <span className="text-[11px] text-slate-600 block font-mono uppercase font-semibold">Power Load</span>
                                <span className="text-blue-800 font-bold font-mono text-xs block leading-snug">
                                  {prod.power_kw_numeric ? `${prod.power_kw_numeric} kW` : prod.total_connected_load_kw || 'Custom'}
                                </span>
                              </div>

                              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                <span className="text-[11px] text-slate-600 block font-mono uppercase font-semibold">
                                  {prod.container_volume_range ? 'Volume' : 'Scope'}
                                </span>
                                <span className="text-slate-900 font-bold font-mono text-xs block leading-snug">
                                  {prod.container_volume_range
                                    ? prod.container_volume_range.split('(')[0]
                                    : prod.automation_grade}
                                </span>
                              </div>

                              <div className="bg-slate-50 p-2 rounded-lg border border-slate-200">
                                <span className="text-[11px] text-slate-600 block font-mono uppercase font-semibold">
                                  {prod.chiller_requirement_tr ? 'Cooling' : 'Category'}
                                </span>
                                <span className="text-slate-900 font-bold font-mono text-xs block leading-snug">
                                  {prod.chiller_requirement_tr || prod.sub_category.split(' ')[0]}
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 pt-3 border-t border-slate-100 mt-auto">
                            <Link
                              to={`/machine/${prod.slug}`}
                              className="w-full flex items-center justify-center gap-1 bg-white hover:bg-slate-50 active:scale-95 text-slate-800 font-semibold text-xs py-2.5 rounded-full border border-slate-300 transition-all shadow-2xs"
                            >
                              <span>View Specs</span>
                              <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => onOpenQuote(prod.model_code)}
                              className="w-full flex items-center justify-center gap-1 bg-blue-700 hover:bg-blue-800 active:scale-95 text-white font-semibold text-xs py-2.5 rounded-full transition-all shadow-2xs cursor-pointer"
                            >
                              <FileText className="w-3.5 h-3.5" />
                              <span>Request Quote</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </StaggerGrid>
                </div>
              ))}
            </div>
          );
        })()}

        {sorted.length === 0 && (
          <div className="text-center py-16 bg-slate-50 rounded-2xl border border-slate-200 text-slate-600 mb-14">
            <p className="text-sm font-semibold">No machinery found matching your filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                handleSelectCategory('all');
                setSortBy('default');
              }}
              className="mt-3 text-xs text-blue-700 font-bold hover:underline cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        )}

        <ScrollReveal>
          <PricingDisclaimer className="mb-10" />
        </ScrollReveal>

        <ScrollReveal delay={0.05}>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xs">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-base font-bold text-slate-900">Need Exact Plant Sizing & Utility Estimates?</h3>
              <p className="text-xs text-slate-600 max-w-xl">
                Calculate electrical power load (kW), compressor CFM, and factory shed square footage with our sizing calculator.
              </p>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/calculator"
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white hover:bg-slate-100 text-slate-800 px-4 py-2.5 rounded-full border border-slate-300 transition-all shadow-2xs"
              >
                <Calculator className="w-3.5 h-3.5 text-blue-700" />
                <span>Open Plant Calculator</span>
              </Link>

              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-blue-700 hover:bg-blue-800 text-white px-4 py-2.5 rounded-full transition-all shadow-2xs cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request Quote</span>
              </button>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Floating Compare / Shortlist Bar (up to 3 models) */}
      {compareCodes.length > 0 && (
        <div className="fixed bottom-[72px] lg:bottom-5 left-1/2 -translate-x-1/2 z-40 w-[94vw] max-w-3xl bg-slate-950 text-white border border-slate-700 rounded-2xl px-4 py-3 shadow-2xl flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs flex-wrap">
            <span className="font-mono font-bold text-blue-300">{compareCodes.length}/3 Selected:</span>
            {compareCodes.map((c) => (
              <span key={c} className="inline-flex items-center gap-1 bg-slate-800 border border-slate-700 px-2 py-0.5 rounded-full font-mono text-[11px]">
                {c}
                <button
                  type="button"
                  onClick={() => toggleCompare(c)}
                  aria-label={`Remove ${c} from compare`}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={() => setCompareCodes([])}
              className="px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium cursor-pointer border border-slate-700"
            >
              Clear
            </button>
            {compareCodes.length >= 2 && (
              <button
                type="button"
                onClick={() => setCompareModalOpen(true)}
                className="px-3.5 py-1.5 rounded-full bg-white text-slate-950 hover:bg-slate-100 text-xs font-bold cursor-pointer"
              >
                Compare Specs
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenQuote(`COMPARE: ${compareCodes.join(', ')}`)}
              className="px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold cursor-pointer"
            >
              Request Combined Quote
            </button>
          </div>
        </div>
      )}

      {/* Side-by-Side Comparison Dialog */}
      {compareModalOpen && comparedProducts.length >= 2 && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Compare machinery specifications"
          onClick={() => setCompareModalOpen(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[88vh] overflow-y-auto p-5 sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-slate-950">Side-by-Side Machinery Comparison</h3>
                <p className="text-xs text-slate-600">Compare output, utility load, and indicative ex-factory pricing.</p>
              </div>
              <button
                type="button"
                onClick={() => setCompareModalOpen(false)}
                aria-label="Close comparison dialog"
                className="w-9 h-9 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse border border-slate-200">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="p-3 border border-slate-200 font-mono text-slate-600 uppercase">Specification</th>
                    {comparedProducts.map((p) => (
                      <th key={p.model_code} className="p-3 border border-slate-200 text-slate-950 font-bold">
                        <div className="font-mono text-blue-800">{p.model_code}</div>
                        <div className="mt-0.5">{p.name}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="p-3 border border-slate-200 font-semibold text-slate-800">Ex-Factory Price</td>
                    {comparedProducts.map((p) => (
                      <td key={p.model_code} className="p-3 border border-slate-200 font-mono font-bold text-slate-950">
                        {p.price_indicative}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="p-3 border border-slate-200 font-semibold text-slate-800">Rated Output</td>
                    {comparedProducts.map((p) => (
                      <td key={p.model_code} className="p-3 border border-slate-200 font-mono">
                        {p.production_capacity_bph || p.line_speed}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-200 font-semibold text-slate-800">Power Requirement</td>
                    {comparedProducts.map((p) => (
                      <td key={p.model_code} className="p-3 border border-slate-200 font-mono text-blue-800 font-bold">
                        {p.total_connected_load_kw || p.power_required_kw}
                      </td>
                    ))}
                  </tr>
                  <tr className="bg-slate-50">
                    <td className="p-3 border border-slate-200 font-semibold text-slate-800">Blowing Pressure</td>
                    {comparedProducts.map((p) => (
                      <td key={p.model_code} className="p-3 border border-slate-200 font-mono">
                        {p.blowing_pressure_bar || 'Utility / Line Specific'}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-3 border border-slate-200 font-semibold text-slate-800">Lead Time</td>
                    {comparedProducts.map((p) => (
                      <td key={p.model_code} className="p-3 border border-slate-200 font-mono">
                        {p.lead_time_days}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  setCompareModalOpen(false);
                  onOpenQuote(`COMPARE: ${compareCodes.join(', ')}`);
                }}
                className="px-5 py-2.5 rounded-full bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer"
              >
                Request Combined Quote ({compareCodes.length} Models)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
