/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  RefreshCw, 
  Layout, 
  Target, 
  Briefcase, 
  Zap,
  MessageCircle,
  ArrowRight
} from 'lucide-react';
import { generateAdCopies, AdVariant, AdGenerationParams } from './services/geminiService';
import { AdPreview } from './components/AdPreview';

export default function App() {
  const [params, setParams] = useState<AdGenerationParams>({
    audience: '',
    company: '',
    niche: '',
    product: '',
    tone: 'Profissional e Persuasivo',
    goal: 'Geração de Leads'
  });

  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<AdVariant[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!params.audience || !params.product) return;
    
    setLoading(true);
    try {
      const copies = await generateAdCopies(params);
      setResults(copies);
    } catch (error) {
      alert("Falha ao gerar os textos. Por favor, tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const tones = [
    'Profissional e Persuasivo',
    'Amigável e Acessível',
    'Animado e Ousado',
    'Direto e Urgente',
    'Storytelling / Emocional',
    'Curioso e Misterioso'
  ];

  const goals = [
    'Reconhecimento de Marca',
    'Tráfego no Site',
    'Geração de Leads',
    'Vendas Diretas / Conversões',
    'Instalações de App',
    'Promoção de Evento'
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#1E293B] font-sans selection:bg-blue-100 italic-serif-headers">
      {/* Navigation */}
      <nav className="border-b border-gray-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 p-1.5 rounded-lg">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="font-bold text-xl tracking-tight text-slate-800">KLIQ <span className="text-blue-600">Forge</span></span>
          </div>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-slate-500">
            <a href="#" className="hover:text-blue-600 transition-colors">Modelos</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Histórico</a>
            <a href="#" className="hover:text-blue-600 transition-colors">Configurações</a>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Input Form */}
          <div className="lg:col-span-5">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 space-y-6">
              <header>
                <h1 className="text-2xl font-bold text-slate-900">Crie sua Campanha</h1>
                <p className="text-slate-500 mt-1 text-sm">Defina os parâmetros para gerar variações de anúncios.</p>
              </header>

              <form onSubmit={handleGenerate} className="space-y-5">
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Briefcase size={14} /> Nome da Empresa
                  </label>
                  <input
                    type="text"
                    placeholder="Ex: Acme Soluções Solares"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                    value={params.company}
                    onChange={(e) => setParams({ ...params, company: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <Target size={14} /> Público-Alvo
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Proprietários de 35-55 anos em áreas litorâneas"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                    value={params.audience}
                    onChange={(e) => setParams({ ...params, audience: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <Layout size={14} /> Nicho / Área
                    </label>
                    <input
                      type="text"
                      placeholder="Ex: Energia Renovável"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                      value={params.niche}
                      onChange={(e) => setParams({ ...params, niche: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                      <Zap size={14} /> Produto / Serviço
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Painéis Solares Inteligentes"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-medium"
                      value={params.product}
                      onChange={(e) => setParams({ ...params, product: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <MessageCircle size={14} /> Tom do Anúncio
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    value={params.tone}
                    onChange={(e) => setParams({ ...params, tone: e.target.value })}
                  >
                    {tones.map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Objetivo de Marketing
                  </label>
                  <select
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all appearance-none cursor-pointer"
                    value={params.goal}
                    onChange={(e) => setParams({ ...params, goal: e.target.value })}
                  >
                    {goals.map(g => <option key={g} value={g}>{g}</option>)}
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={loading || !params.audience || !params.product}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg shadow-blue-200 flex items-center justify-center gap-2 group"
                >
                  {loading ? (
                    <RefreshCw className="animate-spin" size={20} />
                  ) : (
                    <>
                      Gerar Textos para Anúncios
                      <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Results & Previews */}
          <div className="lg:col-span-7">
            <div className="space-y-8">
              {!loading && results.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center py-20 text-center space-y-4">
                  <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400">
                    <Send size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-slate-800">Pronto para transformar seus anúncios?</h3>
                    <p className="text-slate-500 max-w-sm mx-auto mt-2">Preencha os detalhes à esquerda para ver variantes profissionais aparecerem aqui.</p>
                  </div>
                </div>
              )}

              {loading && (
                <div className="space-y-8 p-4">
                  {[1, 2].map((i) => (
                    <div key={i} className="animate-pulse space-y-4">
                      <div className="h-64 bg-slate-200 rounded-2xl w-full" />
                      <div className="h-4 bg-slate-200 rounded w-3/4" />
                      <div className="h-4 bg-slate-200 rounded w-1/2" />
                    </div>
                  ))}
                </div>
              )}

              <AnimatePresence>
                {results.map((variant, idx) => (
                  <motion.section
                    key={idx}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: idx * 0.1 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start"
                  >
                    {/* Copy Table */}
                    <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm flex flex-col">
                      <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Variante {idx + 1}</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => copyToClipboard(`${variant.headline}\n\n${variant.primaryText}`, `all-${idx}`)}
                            className="p-1.5 hover:bg-slate-200 rounded-md transition-colors text-slate-500"
                            title="Copiar Tudo"
                          >
                            {copiedId === `all-${idx}` ? <Check size={14} className="text-green-600" /> : <Copy size={14} />}
                          </button>
                        </div>
                      </div>
                      
                      <div className="p-4 space-y-4 flex-grow">
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-blue-600 uppercase">Texto Principal</span>
                            <button onClick={() => copyToClipboard(variant.primaryText, `pt-${idx}`)} className="text-slate-400 hover:text-slate-600">
                                {copiedId === `pt-${idx}` ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                            </button>
                          </div>
                          <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-wrap">{variant.primaryText}</p>
                        </div>
                        
                        <div className="pt-4 border-t border-slate-100">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-blue-600 uppercase">Título</span>
                            <button onClick={() => copyToClipboard(variant.headline, `h-${idx}`)} className="text-slate-400 hover:text-slate-600">
                                {copiedId === `h-${idx}` ? <Check size={12} className="text-green-600" /> : <Copy size={12} />}
                            </button>
                          </div>
                          <p className="text-sm font-bold text-slate-900">{variant.headline}</p>
                        </div>

                        <div className="pt-4 border-t border-slate-100">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold text-blue-600 uppercase">Descrição</span>
                          </div>
                          <p className="text-xs text-slate-500 italic">{variant.description}</p>
                        </div>
                      </div>
                    </div>

                    {/* Preview Hook */}
                    <div className="sticky top-24">
                        <AdPreview variant={variant} companyName={params.company} />
                    </div>
                  </motion.section>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>

      <footer className="mt-20 border-t border-gray-200 bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
          <p>© 2026 KLIQ Forge. Geração Avançada de Anúncios com IA.</p>
        </div>
      </footer>
    </div>
  );
}
