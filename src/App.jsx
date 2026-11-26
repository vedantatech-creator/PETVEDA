import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import QuoteModal from './components/QuoteModal';
import MobileBottomNav from './components/MobileBottomNav';
import LoadingScreen from './components/LoadingScreen';
import ErrorBoundary from './components/ErrorBoundary';

// Landing page stays eager for fast initial paint; secondary routes load on demand
import Home from './pages/Home';
const MachinesPage = lazy(() => import('./pages/MachinesPage'));
const ProductDetailPage = lazy(() => import('./pages/ProductDetailPage'));
const TurnkeyPage = lazy(() => import('./pages/TurnkeyPage'));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage'));
const RoiPage = lazy(() => import('./pages/RoiPage'));
const PlantLayoutPage = lazy(() => import('./pages/PlantLayoutPage'));
const CompliancePage = lazy(() => import('./pages/CompliancePage'));
const FactoryPage = lazy(() => import('./pages/FactoryPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const BuyerGuidesPage = lazy(() => import('./pages/BuyerGuidesPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

import { MessageSquare } from 'lucide-react';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteDefaultModel, setQuoteDefaultModel] = useState('');

  const handleOpenQuote = (modelCode = '') => {
    setQuoteDefaultModel(typeof modelCode === 'string' ? modelCode : '');
    setQuoteModalOpen(true);
  };

  return (
    <BrowserRouter>
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      <ScrollToTop />
      <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-blue-700 selection:text-white overflow-x-clip">
        {/* Navigation Header */}
        <Navbar onOpenQuote={() => handleOpenQuote()} />

        {/* Multi-Page Routes with Scoped ErrorBoundary & On-Demand Route Splitting */}
        <main className="flex-1 bg-white">
          <ErrorBoundary>
            <Suspense fallback={<div className="min-h-[65vh] bg-white" aria-busy="true" />}>
              <Routes>
                <Route path="/" element={<Home onOpenQuote={handleOpenQuote} />} />
                <Route path="/machines" element={<MachinesPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/machine/:modelCode" element={<ProductDetailPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/turnkey" element={<TurnkeyPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/plant-layout" element={<PlantLayoutPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/calculator" element={<CalculatorPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/roi" element={<RoiPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/compliance" element={<CompliancePage onOpenQuote={handleOpenQuote} />} />
                <Route path="/factory" element={<FactoryPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/guides" element={<BuyerGuidesPage onOpenQuote={handleOpenQuote} />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </main>

        {/* Global Footer */}
        <Footer onOpenQuote={handleOpenQuote} />

        {/* Request Official Quotation & CAD Layout Modal */}
        {quoteModalOpen && (
          <QuoteModal
            key={quoteDefaultModel || 'default'}
            isOpen={quoteModalOpen}
            onClose={() => setQuoteModalOpen(false)}
            defaultModel={quoteDefaultModel}
          />
        )}

        {/* Desktop Floating WhatsApp Support Pill (hidden on mobile where sticky bar provides WhatsApp) */}
        <aside aria-label="Desktop Quick WhatsApp" className="hidden lg:flex fixed bottom-5 right-5 z-40 items-end">
          <a
            href="https://wa.me/918850848971?text=Hello%20Vedanta%20Technologies,%20I%20am%20interested%20in%20PET%20Blow%20Moulding%20Machines%20and%20Turnkey%20Bottling%20Plants.%20Please%20share%20quotation."
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-4 flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg transition-all hover:scale-105 text-xs font-semibold"
            title="Chat on WhatsApp (+91 8850848971)"
            aria-label="Chat on WhatsApp (+91 8850848971)"
          >
            <MessageSquare className="w-4 h-4 text-white shrink-0" />
            <span>WhatsApp</span>
          </a>
        </aside>

        {/* Dedicated Mobile Sticky Action Bar for Phones */}
        <MobileBottomNav onOpenQuote={handleOpenQuote} />
      </div>
    </BrowserRouter>
  );
}
