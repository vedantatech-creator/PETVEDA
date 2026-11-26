import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MessageSquare, 
  FileText, 
  CheckCircle2, 
  Clock,
  ShieldCheck
} from 'lucide-react';
import { VEDANTA_CATALOG } from '../data/catalog';
import { submitRfq } from '../lib/submitRfq';

export default function FastEnquirySection() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    city: '',
    modelCode: 'VT-BLOW-A4',
    dailyTarget: '25,000 Bottles/Day',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitError, setSubmitError] = useState('');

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
      setSubmitError('');
      return;
    }
    setFieldErrors({});
    setSubmitting(true);
    setSubmitError('');
    try {
      await submitRfq(formData);
      setSubmitted(true);
    } catch (error) {
      setSubmitError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleWhatsApp = () => {
    const text = encodeURIComponent(
      `*New Factory RFQ Inquiry - Vedanta Technologies*\n\n` +
      `*Client:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*City:* ${formData.city || 'India'}\n` +
      `*Model/Plant:* ${formData.modelCode}\n` +
      `*Target Output:* ${formData.dailyTarget}\n` +
      `*Notes:* ${formData.notes || 'Please provide quotation and specifications.'}`
    );
    window.open(`https://wa.me/918850848971?text=${text}`, '_blank');
  };

  return (
    <section id="fast-rfq" className="py-10 lg:py-14 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="industrial-card p-6 sm:p-10 bg-slate-50/70 border border-slate-200">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Direct Factory Helpline (Placed after form on phones so buyers can inquire first) */}
            <div className="order-2 lg:order-1 lg:col-span-5 space-y-5">
              <span className="text-xs font-semibold text-blue-800 bg-blue-50 border border-blue-200 px-3 py-1 rounded-full inline-block">
                OEM Technical & Sales Helpline
              </span>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-950 tracking-tight leading-tight">
                Direct Vasai Factory Sales Desk
              </h2>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Speak directly with our Vasai application engineers for machine specifications, electrical SLD utilities, and BIS IS:14543 plant layout assistance.
              </p>

              <div className="space-y-3 pt-1 text-xs text-slate-700">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-600 text-xs block font-medium">Direct Technical Helpline:</span>
                    <a href="tel:+918850848971" className="text-slate-900 font-bold font-mono text-sm hover:text-blue-700">
                      +91 8850848971
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-600 text-xs block font-medium">Official Inquiries & RFPs:</span>
                    <a href="mailto:vedantatechn@gmail.com" className="text-slate-900 font-mono text-sm hover:text-blue-700">
                      vedantatechn@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-700 shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-slate-600 text-xs block font-medium">Factory Working Hours:</span>
                    <span className="text-slate-900 font-medium">Monday to Saturday: 9:00 AM – 7:00 PM IST</span>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex items-center gap-2 text-xs text-blue-800 font-semibold">
                <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" />
                <span>GSTIN 27CJGPS6985P1ZX • Vasai Virar Industrial Estate</span>
              </div>
            </div>

            {/* Inline RFQ Form (Leads on mobile) */}
            <div className="order-1 lg:order-2 lg:col-span-7 bg-white p-5 sm:p-8 rounded-xl border border-slate-200 shadow-sm">
              {!submitted ? (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="border-b border-slate-100 pb-3">
                    <h2 className="text-lg font-bold text-slate-950">
                      Request Official Itemized Proposal
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Enter your project requirements to receive pricing, power load specs, and floor layout options.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                    <div>
                      <label htmlFor="rfq-name" className="block text-slate-800 font-semibold mb-1">Full Name *</label>
                      <input
                        id="rfq-name"
                        type="text"
                        required
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? 'rfq-name-err' : undefined}
                        placeholder="e.g. Deepak Sharma"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (fieldErrors.name) setFieldErrors((p) => ({ ...p, name: '' }));
                        }}
                        className={`w-full bg-white rounded-lg px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none ${
                          fieldErrors.name ? 'border-2 border-red-600 focus:border-red-700' : 'border border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {fieldErrors.name && (
                        <p id="rfq-name-err" role="alert" className="text-[11px] text-red-700 font-medium mt-1">
                          {fieldErrors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-phone" className="block text-slate-800 font-semibold mb-1">Phone / WhatsApp *</label>
                      <input
                        id="rfq-phone"
                        type="tel"
                        required
                        aria-invalid={Boolean(fieldErrors.phone)}
                        aria-describedby={fieldErrors.phone ? 'rfq-phone-err' : undefined}
                        placeholder="+91 98200 12345"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData({ ...formData, phone: e.target.value });
                          if (fieldErrors.phone) setFieldErrors((p) => ({ ...p, phone: '' }));
                        }}
                        className={`w-full bg-white rounded-lg px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none ${
                          fieldErrors.phone ? 'border-2 border-red-600 focus:border-red-700' : 'border border-slate-300 focus:border-blue-700'
                        }`}
                      />
                      {fieldErrors.phone && (
                        <p id="rfq-phone-err" role="alert" className="text-[11px] text-red-700 font-medium mt-1">
                          {fieldErrors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="rfq-city" className="block text-slate-800 font-semibold mb-1">Your City / State</label>
                      <input
                        id="rfq-city"
                        type="text"
                        placeholder="e.g. Pune / Maharashtra"
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 placeholder-slate-400 focus:outline-none focus:border-blue-700"
                      />
                    </div>

                    <div>
                      <label htmlFor="rfq-model" className="block text-slate-800 font-semibold mb-1">Machine / Plant Category</label>
                      <select
                        id="rfq-model"
                        value={formData.modelCode}
                        onChange={(e) => setFormData({ ...formData, modelCode: e.target.value })}
                        className="w-full bg-white border border-slate-300 rounded-xl pl-3.5 pr-8 py-2.5 text-slate-900 focus:outline-none focus:border-blue-700 focus:ring-1 focus:ring-blue-700 font-mono text-xs shadow-2xs cursor-pointer truncate"
                      >
                        {VEDANTA_CATALOG.map((m) => (
                          <option key={m.model_code} value={m.model_code}>
                            {m.model_code} ({m.price_indicative})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-800 font-semibold text-xs mb-1">Target Daily Production</label>
                    <div role="radiogroup" aria-label="Target Daily Production" className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                      {['10K Bottles', '25K Bottles', '60K Bottles', '20L Jars'].map((target) => (
                        <button
                          key={target}
                          type="button"
                          role="radio"
                          aria-checked={formData.dailyTarget === target}
                          onClick={() => setFormData({ ...formData, dailyTarget: target })}
                          className={`py-2 px-2 text-center rounded-lg border font-semibold transition-all cursor-pointer ${
                            formData.dailyTarget === target
                              ? 'bg-blue-700 text-white border-blue-700'
                              : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                          }`}
                        >
                          {target}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="rfq-notes" className="block text-slate-800 font-semibold text-xs mb-1">Additional Project Details</label>
                    <textarea
                      id="rfq-notes"
                      rows={2}
                      placeholder="Specify container sizes (e.g. 500ml/1L), raw water source TDS, or floor space available..."
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      className="w-full bg-white border border-slate-300 rounded-lg px-3 py-2 text-slate-900 placeholder-slate-400 text-xs focus:outline-none focus:border-blue-700"
                    />
                  </div>

                  <div className="pt-1 flex flex-col gap-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold text-xs py-3 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <FileText className="w-4 h-4" />
                      <span>{submitting ? 'Submitting Inquiry…' : 'Request Quotation'}</span>
                    </button>
                    {submitError && <p role="alert" className="text-xs text-red-700 font-medium text-center">{submitError}</p>}
                    <p className="text-[11px] text-slate-600 text-center pt-1 leading-relaxed">
                      Privacy notice: Used solely by Vedanta Technologies to prepare your engineering quotation & CAD layout — never sold or shared with brokers. Indicative pricing is subject to raw material & mould revisions.
                    </p>
                  </div>
                </form>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-12 h-12 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950">
                    RFQ Saved Successfully!
                  </h3>
                  <p className="text-xs text-slate-600 max-w-md mx-auto">
                    Thank you, <strong className="text-slate-900">{formData.name}</strong>. Your inquiry for <strong className="text-blue-800 font-mono">{formData.modelCode}</strong> is saved. Use WhatsApp below to contact the sales team directly.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3 max-w-sm mx-auto pt-2">
                    <button
                      onClick={handleWhatsApp}
                      className="flex-1 flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs py-3 px-4 rounded-lg shadow-sm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp (+91 8850848971)</span>
                    </button>

                    <button
                      onClick={() => setSubmitted(false)}
                      className="py-3 px-4 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs"
                    >
                      New RFQ
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
