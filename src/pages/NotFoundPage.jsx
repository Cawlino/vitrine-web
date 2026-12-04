import React from 'react';
import { Background2D } from '../components/Background2D';
import { SatelliteHeader } from '../components/satellite/SatelliteHeader';
import { Footer } from '../components/Footer';

export const NotFoundPage = () => {
  return (
    <div className="relative min-h-screen text-[#1E293B] antialiased">
      <SatelliteHeader currentSlug="not-found" currentPath="/" locale="pt" />
      <Background2D watermarkText="404" />

      <main className="relative z-10 pt-36 pb-20 px-4 sm:px-8 max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-widest text-blue-700">Erro 404 • Page Not Found</p>
        <h1 className="font-['Space_Grotesk'] text-4xl sm:text-6xl font-black tracking-tight mt-4">
          Página não encontrada
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-600 max-w-xl mx-auto">
          O endereço acessado não existe ou foi movido. Explore nossas páginas principais em Português ou Inglês.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="/" className="px-7 py-3.5 rounded-full bg-[#1E293B] text-white font-bold text-xs uppercase tracking-wider hover:bg-black">
            Ir para Início (PT)
          </a>
          <a href="/en" className="px-7 py-3.5 rounded-full border border-slate-400 text-[#1E293B] font-bold text-xs uppercase tracking-wider hover:border-slate-900 bg-white/70">
            Go to Global Home (EN)
          </a>
        </div>
      </main>

      <Footer locale="pt" currentPath="/" />
    </div>
  );
};
