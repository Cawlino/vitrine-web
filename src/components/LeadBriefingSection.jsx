import React, { useState } from 'react';
import { Calendar, CheckCircle2, Mail, MessageSquare, Send, ShieldCheck } from 'lucide-react';
import { getAttribution, trackEvent } from '../lib/analytics';

const EN_BUDGETS = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $40,000',
  '$40,000+',
];

const PT_SERVICES = [
  'Site para Empresa / Landing Page',
  'Sistema Web Sob Medida / SaaS',
  'Sistema ERP & Gestão Empresarial',
  'Automação e Agentes de IA',
];

const EN_SERVICES = [
  'Custom Web Application / SaaS',
  'Custom ERP & Internal Operations',
  'AI Agents & Workflow Automation',
  'High-Conversion Landing Page',
];

export const LeadBriefingSection = ({
  locale = 'pt',
  defaultService = '',
  id = 'briefing',
}) => {
  const isEn = locale === 'en';
  const bookingUrl = import.meta.env.VITE_BOOKING_URL || '';
  const serviceOptions = isEn ? EN_SERVICES : PT_SERVICES;

  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: defaultService || serviceOptions[0],
    budgetTier: isEn ? '$15,000 – $40,000' : '',
    timeline: isEn ? 'Within 30 days' : 'Próximos 30 dias',
    message: '',
    website: '', // honeypot
  });

  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const [resultLinks, setResultLinks] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          locale,
          sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
          utm: getAttribution(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setErrorMessage(
          data.error ||
            (isEn
              ? 'Please review the highlighted fields and try again.'
              : 'Revise os campos obrigatórios e tente novamente.')
        );
        return;
      }

      trackEvent('lead_form_submit', {
        service_type: form.service,
        budget_tier: form.budgetTier || 'custom',
        delivery_mode: data.mode || 'email_sent',
      });

      setResultLinks(data);
      setStatus('success');
    } catch {
      setStatus('error');
      setErrorMessage(
        isEn
          ? 'Connection issue. You can reach us directly at contact@agenciavitrineweb.com.br.'
          : 'Erro de conexão. Você também pode chamar direto no WhatsApp ou e-mail.'
      );
    }
  };

  return (
    <section
      id={id}
      className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-16 sm:py-24"
    >
      <div className="rounded-3xl bg-[#0F172A] text-white p-6 sm:p-10 md:p-14 lg:p-16 shadow-2xl border border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left column: Value prop & direct channels */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-white/10 text-blue-200 border border-white/10">
              {isEn ? 'Nearshore Brazil • UTC-3 Overlap' : 'Diagnóstico Técnico Gratuito'}
            </span>
            <h2 className="mt-5 font-['Space_Grotesk'] text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
              {isEn ? 'Start Your Project Architecture Call' : 'Receba um Diagnóstico e Orçamento Sob Medida'}
            </h2>
            <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {isEn
                ? 'Speak directly with the founding engineers—no junior handoffs. We reply within 1 business day with a clear technical roadmap, timeline, and milestone proposal.'
                : 'Prefere enviar o briefing por escrito no computador ou está fora do WhatsApp? Preencha abaixo e nossos engenheiros retornam em até 1 dia útil.'}
            </p>
          </div>

          <div className="space-y-4">
            {bookingUrl && (
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-track="schedule_call"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-2xl bg-blue-500 hover:bg-blue-400 text-slate-950 font-bold text-sm uppercase tracking-wider transition-colors"
              >
                <Calendar size={18} />
                <span>{isEn ? 'Book a 20-Min Architecture Call' : 'Agendar Reunião Técnica (20 min)'}</span>
              </a>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              <a
                href="mailto:contact@agenciavitrineweb.com.br"
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-sm"
              >
                <Mail size={18} className="text-blue-300 shrink-0" />
                <span className="truncate">contact@agenciavitrineweb.com.br</span>
              </a>

              <a
                href={
                  isEn
                    ? 'https://wa.me/554488680905?text=Hi%20Vitrine%20Web!%20I%20would%20like%20to%20discuss%20a%20custom%20software%20project.'
                    : 'https://wa.me/554488680905?text=Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20um%20projeto%20com%20a%20Vitrine%20Web.'
                }
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3.5 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 transition-colors text-sm text-emerald-200"
              >
                <MessageSquare size={18} className="shrink-0" />
                <span>{isEn ? 'Quick Chat on WhatsApp' : 'Atendimento Rápido via WhatsApp'}</span>
              </a>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-400 pt-2">
              <ShieldCheck size={15} className="text-emerald-400 shrink-0" />
              <span>
                {isEn
                  ? '100% IP & source code ownership • NDA available upon request'
                  : '100% de sigilo no briefing • Propriedade integral do código-fonte'}
              </span>
            </div>
          </div>
        </div>

        {/* Right column: Interactive form */}
        <div className="lg:col-span-7 bg-white text-[#1E293B] rounded-2xl p-6 sm:p-8">
          {status === 'success' ? (
            <div className="py-10 text-center space-y-5">
              <CheckCircle2 size={48} className="mx-auto text-emerald-600" />
              <h3 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-bold">
                {isEn ? 'Brief Received!' : 'Briefing Enviado!'}
              </h3>
              <p className="text-slate-600 max-w-md mx-auto text-sm sm:text-base">
                {resultLinks?.mode === 'fallback'
                  ? isEn
                    ? 'Your brief is ready! Click below to send it directly to our engineering inbox or open WhatsApp for an immediate reply.'
                    : 'Seu resumo foi estruturado! Clique abaixo para abrir o envio imediato por WhatsApp ou e-mail.'
                  : isEn
                    ? 'Thank you! Our founding engineers received your brief and will reply within 1 business day.'
                    : 'Recebemos seu briefing com sucesso! Nossa equipe técnica responderá em até 1 dia útil.'}
              </p>
              <div className="flex flex-wrap justify-center gap-3 pt-2">
                {resultLinks?.mailtoUrl && resultLinks.mode === 'fallback' && (
                  <a
                    href={resultLinks.mailtoUrl}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0F172A] text-white font-bold text-xs uppercase tracking-wider hover:bg-black"
                  >
                    <Mail size={15} />
                    <span>{isEn ? 'Send via Email Client' : 'Enviar por E-mail'}</span>
                  </a>
                )}
                {resultLinks?.whatsappUrl && (
                  <a
                    href={resultLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider hover:bg-emerald-700"
                  >
                    <MessageSquare size={15} />
                    <span>{isEn ? 'Fast-Track via WhatsApp' : 'Acelerar no WhatsApp'}</span>
                  </a>
                )}
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor={`${id}-website`}>Website</label>
                <input
                  id={`${id}-website`}
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-name`} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    {isEn ? 'Full Name *' : 'Seu Nome *'}
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder={isEn ? 'Alex Morgan' : 'Seu nome completo'}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-email`} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    {isEn ? 'Work Email *' : 'E-mail Corporativo *'}
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder={isEn ? 'alex@company.com' : 'voce@suaempresa.com.br'}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`${id}-company`} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    {isEn ? 'Company / Organization' : 'Empresa'}
                  </label>
                  <input
                    id={`${id}-company`}
                    name="company"
                    type="text"
                    value={form.company}
                    onChange={handleChange}
                    placeholder={isEn ? 'Acme Corp' : 'Nome da sua empresa'}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-slate-900"
                  />
                </div>
                <div>
                  <label htmlFor={`${id}-service`} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                    {isEn ? 'Primary Need' : 'Tipo de Projeto'}
                  </label>
                  <select
                    id={`${id}-service`}
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm bg-white focus:outline-none focus:border-slate-900"
                  >
                    {serviceOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {isEn && (
                <div>
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                    Estimated Project Budget (USD) *
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {EN_BUDGETS.map((tier) => {
                      const active = form.budgetTier === tier;
                      return (
                        <button
                          key={tier}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, budgetTier: tier }))}
                          className={`px-3 py-2.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0F172A] text-white border-[#0F172A]'
                              : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-slate-500'
                          }`}
                        >
                          {tier}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <div>
                <label htmlFor={`${id}-message`} className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                  {isEn ? 'Project Goals & Context *' : 'Conte sobre o Projeto e Objetivo *'}
                </label>
                <textarea
                  id={`${id}-message`}
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder={
                    isEn
                      ? 'Share what you are building, target launch date, and key integrations or challenges...'
                      : 'Descreva brevemente o que sua empresa precisa, prazo desejado e se já tem site ou sistema atual...'
                  }
                  className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:outline-none focus:border-slate-900 resize-y"
                />
              </div>

              {status === 'error' && (
                <p className="text-sm text-red-600 font-medium">{errorMessage}</p>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-[#1E293B] hover:bg-black text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-lg disabled:opacity-60 cursor-pointer"
              >
                <Send size={16} />
                <span>
                  {status === 'submitting'
                    ? isEn
                      ? 'Sending...'
                      : 'Enviando...'
                    : isEn
                      ? 'Request Custom Proposal'
                      : 'Solicitar Diagnóstico Gratuito'}
                </span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
