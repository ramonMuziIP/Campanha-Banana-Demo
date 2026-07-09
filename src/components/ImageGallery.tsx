/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Download, 
  Trash2, 
  Calendar, 
  Layers, 
  Info, 
  ExternalLink,
  ChevronRight,
  ChevronDown,
  Sparkles,
  Link2
} from "lucide-react";
import { GeneratedImage } from "../types";

interface ImageGalleryProps {
  images: GeneratedImage[];
  onDelete: (id: string) => void;
}

export default function ImageGallery({ images, onDelete }: ImageGalleryProps) {
  const [selectedImageId, setSelectedImageId] = useState<string | null>(
    images.length > 0 ? images[0].id : null
  );
  
  const [expandedExplanation, setExpandedExplanation] = useState<Record<string, boolean>>({});

  // Auto-select first image if no image is selected but we have images
  if (images.length > 0 && (!selectedImageId || !images.find(img => img.id === selectedImageId))) {
    setSelectedImageId(images[0].id);
  }

  const selectedImage = images.find(img => img.id === selectedImageId);

  const toggleExplanation = (id: string) => {
    setExpandedExplanation(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleDownload = (img: GeneratedImage) => {
    const link = document.createElement("a");
    link.href = img.url;
    link.download = `nana_banana_${img.type}_${img.id.slice(0, 5)}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case "post":
        return "bg-emerald-950/30 text-emerald-400 border-emerald-900/40";
      case "banner":
        return "bg-blue-950/30 text-blue-400 border-blue-900/40";
      case "infographic":
        return "bg-indigo-950/30 text-indigo-400 border-indigo-900/40";
      default:
        return "bg-purple-950/30 text-purple-400 border-purple-900/40";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "post": return "Post Social (1:1)";
      case "banner": return "Banner (16:9)";
      case "infographic": return "Infográfico (9:16)";
      default: return type;
    }
  };

  if (images.length === 0) {
    return (
      <div className="bg-[#120822] rounded-3xl border border-purple-900/30 p-8 text-center space-y-3 shadow-lg flex flex-col items-center justify-center min-h-[300px]" id="empty-gallery">
        <div className="p-4 bg-[#0F071A] text-purple-400 border border-purple-900/20 rounded-full">
          <Layers className="w-8 h-8 opacity-75 animate-pulse" />
        </div>
        <div className="space-y-1">
          <h3 className="font-display font-bold text-slate-200">Nenhum criativo gerado</h3>
          <p className="text-xs text-purple-300 max-w-sm mx-auto">
            Preencha a descrição à esquerda e crie sua primeira peça de marketing customizada para o Nana Banana.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6" id="image-gallery-container">
      <div className="flex items-center justify-between">
        <h2 className="font-display font-bold text-lg text-slate-100 flex items-center gap-2">
          Galeria de Criações
          <span className="px-2 py-0.5 bg-purple-500/20 text-purple-300 border border-purple-500/20 font-mono text-xs font-bold rounded-full">
            {images.length}
          </span>
        </h2>
        <p className="text-xs text-purple-400">Clique para ver os detalhes da arte</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Grid of images thumbnails */}
        <div className="lg:col-span-5 space-y-3 max-h-[550px] overflow-y-auto pr-1">
          {images.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImageId(img.id)}
              className={`p-3 rounded-2xl border text-left cursor-pointer flex gap-3 transition-all ${
                selectedImageId === img.id
                  ? "border-purple-500 bg-purple-500/10 ring-2 ring-purple-500/20"
                  : "border-purple-900/30 bg-[#120822]/40 hover:border-purple-700/60"
              }`}
            >
              <div className="w-16 h-16 rounded-xl bg-[#0F071A] overflow-hidden border border-purple-900/30 shrink-0 flex items-center justify-center">
                <img 
                  src={img.url} 
                  alt={img.prompt} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 text-[9px] font-semibold rounded-md border ${getTypeBadgeColor(img.type)}`}>
                      {getTypeLabel(img.type)}
                    </span>
                    {img.hasAttachment && (
                      <span className="px-1.5 py-0.5 text-[8px] font-semibold bg-amber-950/30 text-amber-400 border border-amber-900/40 rounded">
                        Com Anexo
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-semibold text-slate-200 truncate">
                    {img.prompt}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-purple-400">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {new Date(img.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                  <span className="font-mono font-medium">
                    Rigidez: {img.settings.rigidity}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right column: Detailed View & Action panel */}
        <div className="lg:col-span-7">
          {selectedImage && (
            <div className="bg-[#120822] rounded-3xl border border-purple-900/30 overflow-hidden shadow-lg space-y-4 p-5" id="detailed-art-view">
              {/* Image Preview Area */}
              <div className="relative rounded-2xl overflow-hidden bg-[#0A0514] border border-purple-900/30 flex items-center justify-center group" style={{ minHeight: "260px" }}>
                <img
                  src={selectedImage.url}
                  alt={selectedImage.prompt}
                  className="max-w-full max-h-[380px] object-contain mx-auto rounded-xl shadow-md"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating aspect ratio and type indicator */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="px-2.5 py-1 bg-[#0F071A]/90 backdrop-blur-xs text-white text-[10px] font-semibold border border-purple-900/30 rounded-full shadow-sm">
                    {getTypeLabel(selectedImage.type)}
                  </span>
                  <span className="px-2.5 py-1 bg-purple-950/90 backdrop-blur-xs text-white text-[10px] font-semibold border border-purple-900/30 rounded-full shadow-sm font-mono">
                    {selectedImage.settings.aspectRatio}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2">
                <button
                  type="button"
                  id="btn-download-art"
                  onClick={() => handleDownload(selectedImage)}
                  className="flex-1 py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-lg shadow-purple-950/50 transition-all"
                >
                  <Download className="w-4 h-4" />
                  Baixar Arte Alta Resolução
                </button>
                <button
                  type="button"
                  id="btn-delete-art"
                  onClick={() => onDelete(selectedImage.id)}
                  className="p-3 bg-red-950/40 hover:bg-red-900/40 text-red-400 border border-red-900/40 rounded-xl cursor-pointer transition-all"
                  title="Excluir da galeria"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Details and Brand adaptation log */}
              <div className="space-y-3.5 border-t border-purple-900/20 pt-4">
                <div>
                  <h4 className="text-xs font-semibold text-purple-400 uppercase tracking-wider">
                    Briefing do Criativo (Usuário)
                  </h4>
                  <p className="text-xs text-slate-200 font-medium mt-1 leading-relaxed">
                    "{selectedImage.prompt}"
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-[#0A0514] p-3 rounded-2xl border border-purple-900/30">
                  <div>
                    <span className="text-[10px] text-purple-400 block font-medium">Motor de Geração</span>
                    <span className="text-xs font-semibold text-slate-200">
                      {selectedImage.settings.model === "gemini-3.1-flash-lite-image" ? "Nana Banana Lite" : "Nana Banana Premium"}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-purple-400 block font-medium">Rigidez do Branding</span>
                    <span className="text-xs font-semibold text-purple-300">
                      {selectedImage.settings.rigidity}% (Fidelidade)
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-purple-400 block font-medium">Criatividade (Temp)</span>
                    <span className="text-xs font-semibold text-slate-200 font-mono">
                      {selectedImage.settings.temperature}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-purple-400 block font-medium">Anexo de Referência</span>
                    <span className="text-xs font-semibold text-slate-200">
                      {selectedImage.hasAttachment ? "Adaptado da imagem" : "Nenhum"}
                    </span>
                  </div>
                </div>

                {/* Adapted Prompt Log */}
                <div className="bg-[#1C0D35]/40 rounded-2xl border border-purple-900/40 p-3.5 space-y-1.5">
                  <button
                    type="button"
                    onClick={() => toggleExplanation(selectedImage.id)}
                    className="w-full flex items-center justify-between text-left cursor-pointer"
                  >
                    <span className="text-xs font-bold text-purple-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-purple-400" />
                      Como a IA adaptou ao Brandbook?
                    </span>
                    {expandedExplanation[selectedImage.id] ? (
                      <ChevronDown className="w-4 h-4 text-purple-400 rotate-180" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-purple-400" />
                    )}
                  </button>
                  
                  {expandedExplanation[selectedImage.id] && (
                    <div className="space-y-2 mt-2 pt-2 border-t border-purple-900/20 text-[11px] text-purple-100 leading-relaxed font-sans" id="adaptation-text">
                      <p className="font-semibold text-purple-300">Configuração enviada ao Modelo:</p>
                      <div className="bg-[#0A0514] p-2.5 rounded-lg border border-purple-900/40 text-[10px] text-slate-300 font-mono max-h-32 overflow-y-auto whitespace-pre-line">
                        {selectedImage.adaptedPrompt}
                      </div>
                      <p className="text-[10px] text-purple-300 italic">
                        {selectedImage.explanation}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
