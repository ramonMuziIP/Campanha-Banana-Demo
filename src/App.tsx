/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Sparkles, AlertTriangle, Layers, BookOpen, RefreshCw } from "lucide-react";
import { CreativeType, GenerationSettings, Attachment, GeneratedImage } from "./types";
import Brandbook from "./components/Brandbook";
import CreativeForm from "./components/CreativeForm";
import ImageGallery from "./components/ImageGallery";

const LOADING_MESSAGES = [
  "Iniciando o motor criativo da Nana Banana...",
  "Lendo as diretrizes de cores oficiais (Amarelo e Roxo)...",
  "Esboçando o mascote Nana com seus óculos escuros pretos...",
  "Aplicando estilo de contornos vetoriais planos...",
  "Adaptando o anexo carregado à composição final...",
  "Validando proporções e enquadramento de marketing...",
  "Refinando tipografia arredondada e divertida...",
  "Polindo os contrastes finais para garantir consistência..."
];

export default function App() {
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [loadingMessage, setLoadingMessage] = useState("");
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load history from localStorage on startup
  useEffect(() => {
    const saved = localStorage.getItem("nana_banana_history");
    if (saved) {
      try {
        setImages(JSON.parse(saved));
      } catch (e) {
        console.error("Falha ao carregar histórico local:", e);
      }
    }
  }, []);

  // Cycle loading messages during image generation to keep the user engaged
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGenerating) {
      setLoadingMessage(LOADING_MESSAGES[0]);
      let index = 1;
      interval = setInterval(() => {
        setLoadingMessage(LOADING_MESSAGES[index % LOADING_MESSAGES.length]);
        index++;
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isGenerating]);

  const handleGenerate = async (
    prompt: string,
    type: CreativeType,
    settings: GenerationSettings
  ) => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          type,
          settings,
          attachment,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Ocorreu um erro ao gerar a peça de marketing.");
      }

      const newImage: GeneratedImage = {
        id: crypto.randomUUID(),
        url: data.imageUrl,
        prompt: prompt,
        adaptedPrompt: data.adaptedPrompt || "",
        type: type,
        createdAt: new Date().toISOString(),
        settings: settings,
        hasAttachment: !!attachment,
        explanation: data.explanation || ""
      };

      const updatedImages = [newImage, ...images];
      setImages(updatedImages);
      localStorage.setItem("nana_banana_history", JSON.stringify(updatedImages));
      
      // Clear current attachment once generated to allow fresh layout
      setAttachment(null);

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erro de conexão com o servidor de IA.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDelete = (id: string) => {
    const updated = images.filter((img) => img.id !== id);
    setImages(updated);
    localStorage.setItem("nana_banana_history", JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-[#0F071A] text-slate-100 flex flex-col" id="app-root">
      {/* Dynamic Loading Overlay */}
      {isGenerating && (
        <div className="fixed inset-0 bg-[#0A0514]/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-4">
          <div className="bg-[#1C0D35] rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl border border-purple-500/20 flex flex-col items-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-950 border-t-purple-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-purple-400 animate-bounce" />
              </div>
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-bold text-lg text-slate-100">
                Criando Arte Nana Banana
              </h3>
              <p className="text-xs text-purple-300 font-medium animate-pulse h-10 flex items-center justify-center">
                {loadingMessage}
              </p>
            </div>
            <div className="w-full bg-[#0A0514] rounded-full h-1.5 overflow-hidden">
              <div className="bg-purple-600 h-full animate-[loading-bar_10s_infinite_linear]"></div>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="bg-[#160B28] text-white border-b border-purple-900/30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-brand-yellow rounded-2xl flex items-center justify-center text-slate-900 shadow-sm border border-yellow-200 shrink-0 transform rotate-[-3deg]">
              <span className="font-display font-black text-2xl tracking-tighter">NB</span>
            </div>
            <div>
              <h1 className="font-display font-black text-xl tracking-tight flex items-center gap-1.5">
                Nana <span className="text-purple-400">Banana</span> AI <span className="text-[10px] uppercase bg-amber-400 text-purple-950 font-extrabold px-1.5 py-0.5 rounded-sm">Marketing IA</span>
              </h1>
              <p className="text-xs text-purple-300 font-medium">
                Criação intuitiva de ativos promocionais seguindo a identidade oficial
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-purple-900/20 px-4 py-2 rounded-2xl border border-purple-500/30 text-xs">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
            </span>
            <span className="text-purple-200 font-medium">Conectado ao Gemini 3.1</span>
          </div>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 space-y-6">
        
        {/* Error Alert Box */}
        {error && (
          <div className="bg-red-950/40 border border-red-500/30 rounded-2xl p-4 flex gap-3 text-red-200 animate-fadeIn" id="global-error-banner">
            <AlertTriangle className="w-5 h-5 text-red-500 shrink-0" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-bold">Não foi possível criar o material</p>
              <p className="text-xs text-slate-300 leading-relaxed">{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="text-red-400 hover:text-red-300 font-semibold text-xs h-fit cursor-pointer"
            >
              Fechar
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (Brandbook & Creative Setup) */}
          <div className="xl:col-span-5 space-y-6">
            <div className="bg-[#120822] rounded-3xl shadow-lg border border-purple-900/30 p-6 space-y-4">
              <h2 className="font-display font-bold text-lg text-slate-100">
                Configurar Nova Arte
              </h2>
              <p className="text-xs text-purple-300">
                Selecione as dimensões e descreva o foco do seu anúncio de marketing abaixo.
              </p>
              
              <CreativeForm
                onSubmit={handleGenerate}
                isGenerating={isGenerating}
                attachment={attachment}
                onAttachmentChange={setAttachment}
              />
            </div>

            {/* Visual Brand Guidelines panel */}
            <Brandbook />
          </div>

          {/* Right Column (Live Gallery of Creations) */}
          <div className="xl:col-span-7">
            <ImageGallery images={images} onDelete={handleDelete} />
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-[#160B28] border-t border-purple-900/30 py-6 text-center text-xs text-purple-400/80 mt-auto">
        <p>© 2026 Estúdio Nana Banana. Desenvolvido com Antigravity & Google Gemini AI.</p>
      </footer>
    </div>
  );
}
