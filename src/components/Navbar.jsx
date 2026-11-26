import React, { useState, useRef, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Phone,
  FileText,
  MessageSquare,
  Menu,
  X,
  MapPin,
  Layers,
  Calculator,
  Droplets,
  Home as HomeIcon,
  ChevronDown,
  Coins,
  BookOpen,
  ShieldCheck,
  Factory,
  Workflow
} from 'lucide-react';
import { VEDANTA_INFO } from '../data/benchmarks';

export default function Navbar({ onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setResourcesOpen(false);
      }
    };
    const handleKey = (e) => {
      if (e.key === 'Escape') setResourcesOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  const navLinkClasses = ({ isActive }) =>
    `text-xs tracking-tight transition-colors font-medium py-1.5 px-3 rounded-full whitespace-nowrap ${
      isActive
        ? 'text-blue-700 bg-blue-50 font-semibold'
        : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
    }`;

  const resourceLinks = [
    { to: '/roi', label: 'Bottle Profit & ROI Simulator', icon: Coins },
    { to: '/guides', label: 'Equipment Buyer Guides', icon: BookOpen },
    { to: '/compliance', label: 'BIS IS:14543 Compliance Lab', icon: ShieldCheck },
    { to: '/plant-layout', label: '8-Stage Plant CAD Flow', icon: Workflow },
    { to: '/factory', label: 'Vasai Manufacturing Plant', icon: Factory }
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm'
          : 'bg-white/96 backdrop-blur-md border-b border-slate-200/70 shadow-2xs'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-slate-50/85 border-b border-slate-200/60 text-[11px] text-slate-600 py-1.5 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-2">
          <div className="flex items-center gap-2 sm:gap-3 truncate">
            <a
              href="https://www.google.com/maps/search/?api=1&query=Sankalp+Sidhi+Complex+Tirupati+Venture+Ind+Estate+Vasai+Virar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-blue-900 hover:text-blue-700 font-semibold text-[11px] sm:text-xs truncate transition-colors group"
              title={VEDANTA_INFO.addressFull}
            >
              <MapPin className="w-3.5 h-3.5 text-blue-700 shrink-0 group-hover:scale-110 transition-transform" />
              <span className="truncate group-hover:underline">{VEDANTA_INFO.addressShort}</span>
            </a>
          </div>

          <div className="flex items-center gap-3 sm:gap-4 font-mono text-[11px] shrink-0">
            <span className="hidden sm:inline text-slate-600">
              GSTIN: <span className="text-slate-900 font-bold">{VEDANTA_INFO.gstin}</span>
            </span>
            <span className="hidden sm:inline text-slate-300">|</span>
            <a
              href={`tel:${VEDANTA_INFO.phoneTel}`}
              className="text-slate-900 hover:text-blue-700 flex items-center gap-1 font-bold transition-colors py-0.5 px-1.5 rounded active:bg-slate-200"
              title="Call Vedanta Technologies Sales"
            >
              <Phone className="w-3 h-3 text-blue-700" />
              <span>{VEDANTA_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-2.5 sm:py-3 flex items-center justify-between gap-2">
        <Link
          to="/"
          onClick={() => setMobileMenuOpen(false)}
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none shrink-0"
        >
          <img
            src="/vedanta-logo.png"
            alt="Vedanta Technologies Logo"
            width="40"
            height="40"
            className="h-8 sm:h-10 w-auto object-contain transition-transform group-hover:scale-[1.02]"
          />
          <div className="border-l border-slate-200 pl-2.5 sm:pl-3">
            <div className="text-[13px] sm:text-sm uppercase tracking-tight text-slate-950 font-bold font-sans leading-none">
              {VEDANTA_INFO.brandName}
            </div>
            <div className="text-[10px] uppercase tracking-wider text-slate-600 font-medium font-mono mt-0.5">
              {VEDANTA_INFO.shortTag}
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 xl:gap-1.5" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClasses}>
            Home
          </NavLink>
          <NavLink to="/machines" className={navLinkClasses}>
            Machinery
          </NavLink>
          <NavLink to="/turnkey" className={navLinkClasses}>
            Turnkey Plants
          </NavLink>
          <NavLink to="/calculator" className={navLinkClasses}>
            Plant Calculator
          </NavLink>

          {/* Resources & Guides Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setResourcesOpen((prev) => !prev)}
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 text-xs tracking-tight transition-colors font-medium py-1.5 px-3 rounded-full cursor-pointer whitespace-nowrap ${
                resourcesOpen
                  ? 'text-blue-700 bg-blue-50 font-semibold'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
            >
              <span>Guides & ROI</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${resourcesOpen ? 'rotate-180' : ''}`} />
            </button>

            {resourcesOpen && (
              <div
                role="menu"
                className="absolute left-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl p-2 z-50 space-y-0.5"
              >
                {resourceLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      role="menuitem"
                      onClick={() => setResourcesOpen(false)}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-800 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                        }`
                      }
                    >
                      <Icon className="w-4 h-4 text-blue-700 shrink-0" />
                      <span>{item.label}</span>
                    </NavLink>
                  );
                })}
              </div>
            )}
          </div>

          <NavLink to="/contact" className={navLinkClasses}>
            Contact
          </NavLink>
        </nav>

        {/* Desktop Action Buttons */}
        <div className="hidden sm:flex items-center gap-2 shrink-0">
          <a
            href={`https://wa.me/${VEDANTA_INFO.whatsappDigits}?text=Hello%20Vedanta%20Technologies,%20I%20am%20interested%20in%20PET%20Blow%20Moulding%20Machines%20and%20Turnkey%20Bottling%20Plants.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 py-1.5 px-3 rounded-full transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-emerald-700" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onOpenQuote()}
            className="flex items-center gap-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 shadow-2xs py-1.5 px-4 rounded-full transition-all hover:scale-[1.02] cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Request Quote</span>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-11 h-11 flex items-center justify-center text-slate-800 hover:text-slate-950 active:bg-slate-100 rounded-xl transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-xl border-t border-slate-200 px-4 py-4 space-y-3 text-sm font-medium text-slate-800 shadow-2xl max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="space-y-1">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-900 font-semibold">
              <HomeIcon className="w-4 h-4 text-blue-700" />
              <span>Home Overview</span>
            </Link>
            <Link to="/machines" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-900 font-semibold">
              <div className="flex items-center gap-3">
                <Layers className="w-4 h-4 text-blue-700" />
                <span>Machinery Catalog</span>
              </div>
              <span className="font-mono text-[11px] text-blue-800 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                16 Models
              </span>
            </Link>
            <Link to="/turnkey" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-800 font-semibold">
              <Droplets className="w-4 h-4 text-blue-700" />
              <span>Turnkey Bottling Plants</span>
            </Link>
            <Link to="/calculator" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-800 font-semibold">
              <Calculator className="w-4 h-4 text-blue-700" />
              <span>Plant Sizing Calculator</span>
            </Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-800 font-semibold">
              <Phone className="w-4 h-4 text-blue-700" />
              <span>Contact & Factory RFQ</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-slate-200 space-y-1">
            <div className="px-3 py-1 text-[11px] font-mono uppercase tracking-wider text-slate-600 font-semibold">
              Planning Tools, ROI & Guides
            </div>
            {resourceLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 py-2 px-3 rounded-xl hover:bg-slate-50 text-slate-700 text-xs font-semibold"
                >
                  <Icon className="w-4 h-4 text-blue-700 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="w-full flex items-center justify-center gap-2 bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-xl text-xs cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>Request Official Quotation</span>
            </button>
            <a
              href={`https://wa.me/${VEDANTA_INFO.whatsappDigits}?text=Hello%20Vedanta%20Technologies,%20I%20am%20interested%20in%20PET%20Blow%20Moulding%20Machines.`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold py-2.5 px-4 rounded-xl text-xs"
            >
              <MessageSquare className="w-4 h-4 text-emerald-700" />
              <span>Chat on WhatsApp ({VEDANTA_INFO.phoneDisplay})</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
