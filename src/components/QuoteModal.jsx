import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  MessageSquare,
  CheckCircle2,
  Download
} from 'lucide-react';
import { VEDANTA_CATALOG } from '../data/catalog';
import { VEDANTA_INFO, INQUIRY_PRESETS } from '../data/benchmarks';
import { submitRfq } from '../lib/submitRfq';

function buildInitialFormData(defaultModel) {
  const base = {
    name: '',
    phone: '',
    company: '',
    city: '',
    state: 'Maharashtra',
    modelCode: 'VT-BLOW-A4',
    dailyTarget: '25,000 Bottles/Day',
    bottleSize: '500ml',
    needsLab: false,
    notes: ''
  };
  if (!defaultModel) return base;
  if (defaultModel.startsWith('COMPARE:')) {
    const list = defaultModel.replace('COMPARE:', '').trim();
    const firstCode = list.split(',')[0]?.trim() || 'VT-BLOW-A4';
    return {
      ...base,
      modelCode: firstCode,
      notes: `Combined quotation request for compared models: ${list}`
    };
  }
  return { ...base, modelCode: defaultModel };
}

export default function QuoteModal({ isOpen, onClose, defaultModel = '' }) {
  const nameInputRef = useRef(null);
  const phoneInputRef = useRef(null);

  const [formData, setFormData] = useState(() => buildInitialFormData(defaultModel));
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [dbSynced, setDbSynced] = useState(true);
  const [prevModalProps, setPrevModalProps] = useState({ isOpen, defaultModel });

  if (isOpen !== prevModalProps.isOpen || defaultModel !== prevModalProps.defaultModel) {
    setPrevModalProps({ isOpen, defaultModel });
    if (isOpen) {
      setSubmitted(false);
      setFieldErrors({});
      if (defaultModel) {
        const parsed = buildInitialFormData(defaultModel);
        setFormData((prev) => ({
          ...prev,
          modelCode: parsed.modelCode,
          notes: parsed.notes || prev.notes
        }));
      }
    }
  }

  useEffect(() => {
    if (!isOpen) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    const focusTimer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 60);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(focusTimer);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const matchedMachine = VEDANTA_CATALOG.find((m) => m.model_code === formData.modelCode);
  const matchedPreset = INQUIRY_PRESETS.find((p) => p.value === formData.modelCode);
  const selectedSummaryLabel = matchedMachine
    ? `${matchedMachine.model_code} — ${matchedMachine.name}`
    : matchedPreset
      ? matchedPreset.label
      : formData.modelCode;

  const downloadProposalSlip = (data, savedToDb = true) => {
    const content = `=====================================================
VEDANTA TECHNOLOGIES - INDUSTRIAL MACHINERY OEM
Manufacturing Plant: ${VEDANTA_INFO.addressFull}
GSTIN: ${VEDANTA_INFO.gstin} | BIS IS:14543 Engineering Desk
Helpline & WhatsApp: ${VEDANTA_INFO.phoneDisplay} | ${VEDANTA_INFO.email}
=====================================================
QUOTATION & SPECIFICATION REQUEST SLIP
Reference ID: VT-REQ-${Date.now().toString().slice(-6)}
Timestamp: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}
-----------------------------------------------------
1. CLIENT DETAILS:
   - Full Name: ${data.name}
   - Contact / WhatsApp: ${data.phone}
   - Company / Enterprise: ${data.company || 'New Bottling Venture'}
   - Plant Location: ${data.city || 'Vasai / Mumbai'}, ${data.state}

2. REQUESTED EQUIPMENT / SCOPE:
   - Selection: ${selectedSummaryLabel}
   - Indicative Benchmark: ${matchedMachine ? (matchedMachine.price_range || matchedMachine.price_indicative) : 'Custom Quotation'}
   - Container Size: ${data.bottleSize}
   - Target Production: ${data.dailyTarget}
   - Connected Electrical Load: ${matchedMachine ? (matchedMachine.power_kw_numeric ? `${matchedMachine.power_kw_numeric} kW` : matchedMachine.total_connected_load_kw) : 'Per Plant SLD'}
   - In-House BIS IS:14543 Lab: ${data.needsLab ? 'YES (Microbiology + Chemical Lab Package)' : 'NO (Machinery Only)'}
   - Remarks: ${data.notes || 'Please share itemized quotation, utility load summary, and factory floor layout.'}

3. STATUS:
   ${savedToDb ? '[✓] Logged with Vedanta Technologies Vasai sales engineering desk' : `[!] Offline mode: Share via WhatsApp (${VEDANTA_INFO.phoneDisplay}) or ${VEDANTA_INFO.email}`}
=====================================================`;

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Vedanta_Quote_Request_${data.modelCode}_${Date.now().toString().slice(-4)}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleSendWhatsApp = () => {
    const text = encodeURIComponent(
      `*New Machinery Quotation Request - Vedanta Technologies*\n\n` +
      `*Name:* ${formData.name}\n` +
      `*Phone / WhatsApp:* ${formData.phone}\n` +
      `*Company:* ${formData.company || 'New Bottling Project'}\n` +
      `*Location:* ${formData.city || 'India'}, ${formData.state}\n` +
      `*Request / Model:* ${selectedSummaryLabel} ${matchedMachine ? `(${matchedMachine.price_indicative})` : ''}\n` +
      `*Target Output:* ${formData.bottleSize} (${formData.dailyTarget})\n` +
      `*Include BIS IS:14543 Lab:* ${formData.needsLab ? 'Yes' : 'No'}\n` +
      `*Notes:* ${formData.notes || 'Please share itemized factory quotation and utility SLD.'}`
    );
    window.open(`https://wa.me/${VEDANTA_INFO.whatsappDigits}?text=${text}`, '_blank');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errors = {};
    if (!formData.name.trim()) {
      errors.name = 'Please enter your full name.';
    }
    const digits = formData.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 13) {
      errors.phone = 'Enter a valid 10-digit mobile number (e.g. 9820012345 or +91 98200 12345).';
    }

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      if (errors.name) nameInputRef.current?.focus();
      else if (errors.phone) phoneInputRef.current?.focus();
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    let savedToDb = false;
    try {
      await submitRfq(formData);
      savedToDb = true;
    } catch (error) {
      console.warn('RFQ submission deferred or offline:', error);
    }
    setDbSynced(savedToDb);
    setSubmitted(true);
    setSubmitting(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-5 overflow-y-auto bg-slate-950/60 backdrop-blur-xs animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg bg-white border border-slate-200 rounded-2xl shadow-2xl p-4 sm:p-6 max-h-[92vh] overflow-y-auto space-y-4 text-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center text-slate-500 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
          aria-label="Close quotation dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} noValidate className="space-y-3">
            <div className="space-y-1 pr-10">
              <span className="text-[11px] font-mono uppercase tracking-wider text-blue-800 bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200 font-bold inline-block">
                Vasai OEM Quotation Desk
              </span>
              <h3 id="quote-modal-title" className="text-lg sm:text-xl font-bold text-slate-950 tracking-tight leading-snug">
                Request Official Machine Quotation
              </h3>
              <p className="text-xs text-slate-600">
                Receive an itemized ex-factory quote, utility power load (kW), and layout drawing directly from our engineering team.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <label htmlFor="quote-name" className="block text-slate-800 font-semibold mb-1 text-xs">
                  Your Full Name *
                </label>
                <input
                  ref={nameInputRef}
                  id="quote-name"
                  type="text"
                  required
                  aria-invalid={Boolean(fieldErrors.name)}
                  aria-describedby={fieldErrors.name ? 'quote-name-err' : undefined}
                  placeholder="e.g. Ramesh Patel"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: '' }));
                  }}
                  className={`w-full bg-white rounded-lg px-3 py-2 text-base sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none ${
                    fieldErrors.name
                      ? 'border-2 border-red-600 focus:border-red-700'
                      : 'border border-slate-300 focus:border-blue-700'
                  }`}
                />
                {fieldErrors.name && (
                  <p id="quote-name-err" role="alert" className="text-[11px] text-red-700 font-medium mt-1">
                    {fieldErrors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-phone" className="block text-slate-800 font-semibold mb-1 text-xs">
                  Phone / WhatsApp *
                </label>
                <input
                  ref={phoneInputRef}
                  id="quote-phone"
                  type="tel"
                  required
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? 'quote-phone-err' : undefined}
                  placeholder="+91 98200 12345"
                  value={formData.phone}
                  onChange={(e) => {
                    setFormData({ ...formData, phone: e.target.value });
                    if (fieldErrors.phone) setFieldErrors((prev) => ({ ...prev, phone: '' }));
                  }}
                  className={`w-full bg-white rounded-lg px-3 py-2 text-base sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none ${
                    fieldErrors.phone
                      ? 'border-2 border-red-600 focus:border-red-700'
                      : 'border border-slate-300 focus:border-blue-700'
                  }`}
                />
                {fieldErrors.phone && (
                  <p id="quote-phone-err" role="alert" className="text-[11px] text-red-700 font-medium mt-1">
                    {fieldErrors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="quote-company" className="block text-slate-800 font-semibold mb-1 text-xs">
                  Company / Brand Name
                </label>
                <input
                  id="quote-company"
                  type="text"
                  placeholder="e.g. AquaPure Beverages"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-base sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700"
                />
              </div>

              <div>
                <label htmlFor="quote-city" className="block text-slate-800 font-semibold mb-1 text-xs">
                  City / State
                </label>
                <input
                  id="quote-city"
                  type="text"
                  placeholder="e.g. Pune, Vasai, Ahmedabad"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-base sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div>
                <label htmlFor="quote-model" className="block text-slate-800 font-semibold mb-1 text-xs">
                  Machine / Request Type
                </label>
                <select
                  id="quote-model"
                  name="modelCode"
                  value={formData.modelCode}
                  onChange={(e) => setFormData({ ...formData, modelCode: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-3 pr-8 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 font-mono cursor-pointer shadow-2xs truncate"
                >
                  <optgroup label="Machinery & Turnkey Models">
                    {VEDANTA_CATALOG.map((m) => (
                      <option key={m.model_code} value={m.model_code}>
                        {m.model_code} ({m.price_indicative})
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Engineering & Documentation Requests">
                    {INQUIRY_PRESETS.map((preset) => (
                      <option key={preset.value} value={preset.value}>
                        {preset.label}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label htmlFor="quote-target" className="block text-slate-800 font-semibold mb-1 text-xs">
                  Target Daily Output
                </label>
                <select
                  id="quote-target"
                  name="dailyTarget"
                  value={formData.dailyTarget}
                  onChange={(e) => setFormData({ ...formData, dailyTarget: e.target.value })}
                  className="w-full bg-white border border-slate-300 rounded-xl pl-3 pr-8 py-2 text-xs text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 cursor-pointer shadow-2xs truncate"
                >
                  <option value="10,000 Bottles/Day">Up to 10,000 Bottles/Day</option>
                  <option value="25,000 Bottles/Day">20,000 - 30,000 Bottles/Day (40 BPM)</option>
                  <option value="50,000 Bottles/Day">40,000 - 60,000 Bottles/Day (60-80 BPM)</option>
                  <option value="100,000+ Bottles/Day">100,000+ Bottles/Day (120+ BPM)</option>
                  <option value="500 - 2,000 Jars/Day">500 - 2,000 × 20L Water Jars/Day</option>
                </select>
              </div>
            </div>

            <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-2.5">
              <input
                type="checkbox"
                id="needsLab"
                checked={formData.needsLab}
                onChange={(e) => setFormData({ ...formData, needsLab: e.target.checked })}
                className="w-4 h-4 rounded border-slate-300 text-blue-700 focus:ring-blue-600 shrink-0"
              />
              <label htmlFor="needsLab" className="text-xs text-slate-700 cursor-pointer">
                Include mandatory <strong>BIS IS:14543 testing laboratory</strong> scope in proposal
              </label>
            </div>

            <div>
              <label htmlFor="quote-notes" className="block text-slate-800 text-xs font-semibold mb-1">
                Special Requirements or Remarks
              </label>
              <textarea
                id="quote-notes"
                rows={2}
                placeholder="Mention bottle neck size, borewell TDS, or shed dimensions..."
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-base sm:text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700"
              />
            </div>

            <div className="pt-1 flex flex-col gap-2">
              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-3 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{submitting ? 'Submitting Quotation Request…' : 'Submit Quotation Request'}</span>
              </button>
              <p className="text-[11px] text-slate-600 text-center leading-snug">
                Privacy notice: Your phone and project details are used solely by Vedanta Technologies to prepare your technical quote and CAD drawing — never shared or sold to brokers.
              </p>
            </div>
          </form>
        ) : (
          <div className="text-center py-4 space-y-4 animate-fade-in">
            <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mx-auto text-emerald-700">
              <CheckCircle2 className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <span
                className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded border font-bold inline-block ${
                  dbSynced ? 'text-emerald-800 bg-emerald-50 border-emerald-200' : 'text-amber-900 bg-amber-50 border-amber-200'
                }`}
              >
                {dbSynced ? 'QUOTATION REQUEST RECEIVED' : 'READY FOR INSTANT DISPATCH'}
              </span>
              <h3 className="text-xl font-bold text-slate-950">
                {dbSynced ? 'Inquiry Sent to Vasai Engineering Desk' : 'Send Your Request via WhatsApp'}
              </h3>
            </div>

            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              {dbSynced ? (
                <>Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our application engineers have logged your request. For same-day trial videos or urgent pricing, open WhatsApp below.</>
              ) : (
                <>Thank you, <strong className="text-slate-900">{formData.name}</strong>. Our online form endpoint is offline right now — tap WhatsApp below to send your pre-filled specification request directly to Vasai sales.</>
              )}
            </p>

            <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-200 text-left text-xs space-y-1 max-w-sm mx-auto font-mono text-slate-700">
              <div>Phone: <span className="text-slate-900 font-bold">{formData.phone}</span></div>
              <div className="truncate">Request: <span className="text-blue-800 font-bold">{selectedSummaryLabel}</span></div>
              <div>Target: <span className="text-slate-900 font-bold">{formData.dailyTarget}</span></div>
              <div>Location: <span className="text-slate-900 font-bold">{formData.city || 'India'}, {formData.state}</span></div>
            </div>

            <div className="pt-1 flex flex-col gap-2 max-w-sm mx-auto">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-3 px-4 rounded-xl shadow-sm transition-all cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Open Pre-Filled WhatsApp Chat</span>
              </button>

              <button
                type="button"
                onClick={() => downloadProposalSlip(formData, dbSynced)}
                className="w-full flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 font-semibold text-xs py-2.5 px-4 rounded-xl transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4 text-blue-700" />
                <span>Download Spec Summary Slip (.txt)</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="w-full py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
