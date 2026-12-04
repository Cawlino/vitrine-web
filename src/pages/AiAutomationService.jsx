import React, { useState } from 'react';
import { ArrowRight, Bot, BrainCircuit, CheckCircle2, ChevronDown, Database, ShieldCheck, Workflow } from 'lucide-react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { MobileWhatsAppFab } from '../components/satellite/MobileWhatsAppFab';
import { LeadBriefingSection } from '../components/LeadBriefingSection';
import { Footer } from '../components/Footer';

const capabilities = [
  {
    icon: Bot,
    title: 'Agentes Comerciais e Atendimento no WhatsApp',
    desc: 'Qualificação 24/7 com linguagem natural que consulta agenda, estoque e regras de negócio, encaminhando leads prontos para fechamento com resumo completo para o vendedor.',
  },
  {
    icon: Database,
    title: 'Busca Inteligente em Documentos (RAG Corporativo)',
    desc: 'Conectamos manuais, contratos, catálogos técnicos e histórico do seu ERP em uma base privada com respostas citando a fonte exata e zero vazamento de dados.',
  },
  {
    icon: Workflow,
    title: 'Automação de Backoffice, Triagem e APIs',
    desc: 'Leitura automática de PDFs, pedidos, notas e formulários com validação estruturada e lançamento direto no seu sistema interno, CRM ou financeiro.',
  },
  {
    icon: ShieldCheck,
    title: 'Guardrails, Custos Controlados e Observabilidade',
    desc: 'Limites claros de permissão por perfil, monitoramento de consumo de tokens e transbordo imediato para humanos em negociações complexas.',
  },
];

const faqs = [
  {
    q: 'O agente de IA pode consultar dados do meu sistema ou planilha?',
    a: 'Sim. Conectamos o agente com segurança às suas APIs, banco de dados, CRM ou ERP para consultar disponibilidade, status de pedidos, catálogo e registrar leads automaticamente.',
  },
  {
    q: 'É possível transferir o atendimento da IA para um humano no WhatsApp?',
    a: 'Sim. Projetamos regras claras de transbordo para que casos comerciais complexos ou sensíveis sejam encaminhados imediatamente à sua equipe com o resumo completo da conversa.',
  },
  {
    q: 'Quais modelos de IA vocês integram?',
    a: 'Trabalhamos de forma agnóstica com Google Gemini, OpenAI (GPT) e Anthropic Claude, escolhendo o modelo com melhor relação velocidade, precisão e custo por token para cada fluxo.',
  },
  {
    q: 'Os dados da minha empresa são usados para treinar modelos públicos?',
    a: 'Não. Utilizamos APIs corporativas com retenção controlada e arquitetura privada (RAG), mantendo os dados da sua operação sob seu controle exclusivo.',
  },
];

export const AiAutomationService = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased selection:bg-[#1E293B] selection:text-white">
      <SatelliteHeader currentSlug="automacao-e-agentes-de-ia" currentPath="/automacao-e-agentes-de-ia" locale="pt" />
      <Background2D watermarkText="AGENTES DE IA" />

      <main className="relative z-10 pt-28 sm:pt-36 md:pt-40">
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 pb-16 sm:pb-24">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-slate-500 flex items-center gap-2">
            <a href="/" className="hover:text-slate-900">Início</a>
            <span>/</span>
            <span className="text-slate-800 font-semibold">Automação e Agentes de IA</span>
          </nav>

          <div className="mb-5">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-2 rounded-full border border-slate-300/80 bg-white/80 text-slate-800 backdrop-blur-md">
              <BrainCircuit size={14} className="text-blue-600" />
              <span>Engenharia de IA Aplicada • WhatsApp • RAG • Integração ERP/CRM</span>
            </span>
          </div>

          <h1 className="font-['Space_Grotesk'] text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-[1.06] text-[#1E293B] max-w-5xl">
            Automação e Agentes de IA <span className="underline decoration-blue-500/40 decoration-4">para Empresas</span>
          </h1>

          <p className="mt-6 text-base sm:text-xl text-slate-700 max-w-3xl leading-relaxed font-light">
            Desenvolvemos agentes de Inteligência Artificial sob medida conectados ao seu WhatsApp, CRM, ERP e base de documentos — eliminando trabalho manual repetitivo com governança, precisão e retorno mensurável.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            <a
              href="https://wa.me/554488680905?text=Ol%C3%A1!%20Quero%20conversar%20sobre%20automa%C3%A7%C3%A3o%20e%20agentes%20de%20IA%20para%20minha%20empresa."
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-[#1E293B] text-white font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:bg-black transition-all shadow-xl text-center"
            >
              Agendar Diagnóstico de IA no WhatsApp
            </a>
            <a
              href="/cases/pacex-ai"
              className="px-8 py-4 border border-slate-400 text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-wider rounded-full hover:border-slate-900 transition-all text-center bg-white/60"
            >
              Ver Case Real: PaceX AI
            </a>
          </div>
        </section>

        {/* Capabilities */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12 sm:py-16">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black tracking-tight mb-10">
            O que construímos em produção com IA
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-3xl bg-white/85 backdrop-blur-md border border-slate-200 p-7 sm:p-9 shadow-sm">
                  <div className="w-12 h-12 rounded-2xl bg-[#1E293B] text-white flex items-center justify-center mb-5">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-['Space_Grotesk'] text-xl sm:text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-slate-600 leading-relaxed text-sm sm:text-base">{item.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Proof & Cross-links */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-10">
          <div className="rounded-3xl bg-white/90 border border-slate-200 p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700">Case em Produção + Guia Estratégico</span>
              <h2 className="font-['Space_Grotesk'] text-2xl sm:text-3xl font-black">
                Da ideia à operação: arquitetura proprietária sem ficar refém de ferramentas no-code limitadas
              </h2>
              <ul className="space-y-2.5 text-sm sm:text-base text-slate-700">
                <li className="flex items-start gap-2.5"><CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" /><span>Integração direta com banco de dados, CRM, ERP e WhatsApp oficial</span></li>
                <li className="flex items-start gap-2.5"><CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" /><span>Orçamento sob medida com entregas em ciclos curtos e métricas claras</span></li>
                <li className="flex items-start gap-2.5"><CheckCircle2 size={18} className="text-emerald-600 shrink-0 mt-0.5" /><span>Propriedade integral do código, prompts e infraestrutura em nuvem</span></li>
              </ul>
              <div className="flex flex-wrap gap-4 pt-2">
                <a href="/blog/como-usar-agentes-de-ia-na-sua-empresa" className="inline-flex items-center gap-2 text-sm font-bold text-[#1E293B] underline underline-offset-4">
                  <span>Ler guia: Como usar Agentes de IA com ROI real</span>
                  <ArrowRight size={15} />
                </a>
                <a href="/desenvolvimento-de-sistemas-web" className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 hover:text-black underline underline-offset-4">
                  <span>Ver Sistemas Web Sob Medida</span>
                </a>
              </div>
            </div>
            <div className="lg:col-span-5">
              <img src="/pacex.png" alt="PaceX AI - Aplicativo com Inteligência Artificial desenvolvido pela Vitrine Web" className="w-full rounded-2xl border border-slate-200 shadow-lg" loading="lazy" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="max-w-[100rem] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 py-12">
          <h2 className="font-['Space_Grotesk'] text-2xl sm:text-4xl font-black mb-8">Perguntas Frequentes sobre Agentes de IA</h2>
          <div className="space-y-3 max-w-4xl">
            {faqs.map((item, idx) => (
              <div key={item.q} className="rounded-2xl bg-white/85 border border-slate-200 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setOpenFaq(openFaq === idx ? -1 : idx)}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown size={18} className={`shrink-0 transition-transform ${openFaq === idx ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === idx && <p className="px-6 pb-5 text-sm sm:text-base text-slate-600 leading-relaxed">{item.a}</p>}
              </div>
            ))}
          </div>
        </section>

        <LeadBriefingSection locale="pt" defaultService="Automação e Agentes de IA" />
        <Footer locale="pt" currentPath="/automacao-e-agentes-de-ia" />
      </main>

      <MobileWhatsAppFab serviceMessage="Ol%C3%A1!%20Gostaria%20de%20conversar%20sobre%20Agentes%20de%20IA%20para%20minha%20empresa." />
    </div>
  );
};
