/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { 
  Square, 
  RectangleHorizontal, 
  AlignLeft, 
  Upload, 
  X, 
  Sliders, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  HelpCircle,
  FileImage
} from "lucide-react";
import { CreativeType, GenerationSettings, Attachment } from "../types";

interface CreativeFormProps {
  onSubmit: (prompt: string, type: CreativeType, settings: GenerationSettings) => void;
  isGenerating: boolean;
  attachment: Attachment | null;
  onAttachmentChange: (attachment: Attachment | null) => void;
}

export default function CreativeForm({ 
  onSubmit, 
  isGenerating, 
  attachment, 
  onAttachmentChange 
}: CreativeFormProps) {
  const [prompt, setPrompt] = useState("");
  const [type, setType] = useState<CreativeType>("post");
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Advanced Generation Settings
  const [settings, setSettings] = useState<GenerationSettings>({
    temperature: 0.95,
    topK: 64,
    topP: 0.95,
    rigidity: 85, // Default is highly consistent
    aspectRatio: "1:1",
    model: "gemini-3.1-flash-lite-image"
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTypeChange = (newType: CreativeType) => {
    setType(newType);
    // Auto-update standard aspect ratio based on format
    let newAspectRatio: "1:1" | "16:9" | "9:16" = "1:1";
    if (newType === "banner") newAspectRatio = "16:9";
    if (newType === "infographic") newAspectRatio = "9:16";

    setSettings(prev => ({
      ...prev,
      aspectRatio: newAspectRatio
    }));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Por favor, selecione apenas arquivos de imagem para o rascunho de referência.");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      onAttachmentChange({
        data: reader.result as string,
        mimeType: file.type,
        name: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  const removeAttachment = () => {
    onAttachmentChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    onSubmit(prompt, type, settings);
  };

  // Human-readable summary of rigidity state
  const getRigidityLabel = (val: number) => {
    if (val >= 80) return "Fidelidade Absoluta (Max consistência visual)";
    if (val >= 40) return "Equilibrado (Adota o layout mas permite novos elementos)";
    return "Criatividade Expandida (Inspirado na marca, alta liberdade)";
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" id="creative-form">
      {/* 1. Format Selector (Marketing formats only) */}
      <div className="space-y-3">
        <label className="block text-sm font-display font-semibold text-purple-200">
          1. Selecione o Formato de Marketing
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Post Card */}
          <button
            type="button"
            id="format-post"
            onClick={() => handleTypeChange("post")}
            className={`flex flex-col items-center justify-between p-4 rounded-2xl border text-center cursor-pointer h-32 transition-all ${
              type === "post"
                ? "border-purple-500 bg-purple-500/10 text-white ring-2 ring-purple-500/20"
                : "border-purple-900/30 bg-purple-950/20 hover:border-purple-700/60 text-slate-300 hover:text-slate-100"
            }`}
          >
            <div className={`p-2 rounded-xl ${type === "post" ? "bg-purple-500/30" : "bg-[#0F071A]"}`}>
              <Square className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <p className="font-display font-bold text-sm">Post de Rede Social</p>
              <p className="text-[10px] opacity-80">Quadrado (1:1) • Instagram/Feed</p>
            </div>
          </button>

          {/* Banner Card */}
          <button
            type="button"
            id="format-banner"
            onClick={() => handleTypeChange("banner")}
            className={`flex flex-col items-center justify-between p-4 rounded-2xl border text-center cursor-pointer h-32 transition-all ${
              type === "banner"
                ? "border-purple-500 bg-purple-500/10 text-white ring-2 ring-purple-500/20"
                : "border-purple-900/30 bg-purple-950/20 hover:border-purple-700/60 text-slate-300 hover:text-slate-100"
            }`}
          >
            <div className={`p-2 rounded-xl ${type === "banner" ? "bg-purple-500/30" : "bg-[#0F071A]"}`}>
              <RectangleHorizontal className="w-5 h-5" />
            </div>
            <div className="space-y-0.5">
              <p className="font-display font-bold text-sm">Banner Comercial</p>
              <p className="text-[10px] opacity-80">Horizontal (16:9) • Web/Cabeçalho</p>
            </div>
          </button>

          {/* Infographic Card */}
          <button
            type="button"
            id="format-infographic"
            onClick={() => handleTypeChange("infographic")}
            className={`flex flex-col items-center justify-between p-4 rounded-2xl border text-center cursor-pointer h-32 transition-all ${
              type === "infographic"
                ? "border-purple-500 bg-purple-500/10 text-white ring-2 ring-purple-500/20"
                : "border-purple-900/30 bg-purple-950/20 hover:border-purple-700/60 text-slate-300 hover:text-slate-100"
            }`}
          >
            <div className={`p-2 rounded-xl ${type === "infographic" ? "bg-purple-500/30" : "bg-[#0F071A]"}`}>
              <AlignLeft className="w-5 h-5 rotate-90" />
            </div>
            <div className="space-y-0.5">
              <p className="font-display font-bold text-sm">Infográfico Explicativo</p>
              <p className="text-[10px] opacity-80">Vertical (9:16) • Stories/Mobile</p>
            </div>
          </button>
        </div>
      </div>

      {/* 2. Prompt Brief Input */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label className="block text-sm font-display font-semibold text-purple-200">
            2. Descrição da Campanha (O que quer divulgar?)
          </label>
          <span className="text-[10px] text-purple-400">Instruções simples em português</span>
        </div>
        <textarea
          value={prompt}
          id="prompt-textarea"
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ex: Divulgação do novo shake energético de Banana e Roxo Real com o mascote Nana surfando no topo de um copo gigante..."
          className="w-full h-24 p-4 text-sm rounded-2xl border border-purple-900/50 focus:outline-hidden focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10 placeholder-purple-800 bg-[#0A0514] text-slate-100 resize-none"
        />
      </div>

      {/* 3. Reference Attachment */}
      <div className="space-y-2">
        <label className="block text-sm font-display font-semibold text-purple-200">
          3. Imagem de Referência ou Esboço (Opcional)
        </label>
        
        {!attachment ? (
          <div
            id="drag-drop-zone"
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
              isDragging 
                ? "border-purple-500 bg-purple-900/20" 
                : "border-purple-800/50 bg-purple-900/5 hover:border-purple-700 hover:bg-purple-900/10"
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />
            <div className="p-2.5 bg-[#0F071A] text-purple-400 rounded-full border border-purple-900/20">
              <Upload className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">
                Arraste um layout ou clique para carregar
              </p>
              <p className="text-[10px] text-purple-400 mt-1">
                A IA adaptará a composição e os objetos ao brandbook da Nana Banana
              </p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-4 p-3 bg-purple-950/40 rounded-2xl border border-purple-900/40" id="attachment-preview-container">
            <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-purple-950 border border-purple-900/40 shrink-0">
              <img 
                src={attachment.data} 
                alt="Referência" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5 text-slate-200 font-medium text-xs truncate">
                <FileImage className="w-3.5 h-3.5 text-purple-400" />
                {attachment.name}
              </div>
              <p className="text-[10px] text-purple-300 mt-0.5">Layout de orientação ativo</p>
            </div>
            <button
              type="button"
              id="btn-remove-attachment"
              onClick={removeAttachment}
              className="p-1.5 hover:bg-purple-900/40 text-purple-400 hover:text-purple-300 rounded-full cursor-pointer transition-all"
              title="Remover anexo"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {/* 4. Collapsible Advanced Settings */}
      <div className="border border-purple-900/30 bg-[#0A0514] rounded-2xl">
        <button
          type="button"
          id="toggle-advanced-settings"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full px-4 py-3 flex items-center justify-between text-left cursor-pointer hover:bg-purple-900/10 rounded-2xl transition-all"
        >
          <div className="flex items-center gap-2 text-xs font-display font-bold text-purple-300">
            <Sliders className="w-4 h-4 text-purple-500" />
            Parâmetros Avançados da IA (Opcional)
          </div>
          {showAdvanced ? (
            <ChevronUp className="w-4 h-4 text-purple-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-purple-400" />
          )}
        </button>

        {showAdvanced && (
          <div className="px-4 pb-4 pt-1 space-y-4 border-t border-purple-900/30 text-xs" id="advanced-settings-panel">
            {/* Rigidity slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-slate-300 flex items-center gap-1">
                  Rigidez do Branding:
                  <HelpCircle className="w-3 h-3 text-purple-400 cursor-help" title="Define o quão fiel a IA deve ser ao padrão estrito de cores e mascote." />
                </span>
                <span className="font-mono text-purple-400 font-semibold">{settings.rigidity}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                value={settings.rigidity}
                onChange={(e) => setSettings(prev => ({ ...prev, rigidity: Number(e.target.value) }))}
                className="w-full accent-purple-500 cursor-pointer bg-purple-950"
              />
              <p className="text-[10px] text-purple-400 italic">
                {getRigidityLabel(settings.rigidity)}
              </p>
            </div>

            {/* Grid for parameters */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
              {/* Temperature */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-300">Criatividade (Temp):</span>
                  <span className="font-mono text-purple-400 font-semibold">{settings.temperature}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={settings.temperature}
                  onChange={(e) => setSettings(prev => ({ ...prev, temperature: Number(e.target.value) }))}
                  className="w-full accent-purple-500 cursor-pointer bg-purple-950"
                />
              </div>

              {/* Top P */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-300">Top P:</span>
                  <span className="font-mono text-purple-400 font-semibold">{settings.topP}</span>
                </div>
                <input
                  type="range"
                  min="0.1"
                  max="1.0"
                  step="0.05"
                  value={settings.topP}
                  onChange={(e) => setSettings(prev => ({ ...prev, topP: Number(e.target.value) }))}
                  className="w-full accent-purple-500 cursor-pointer bg-purple-950"
                />
              </div>

              {/* Top K */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-300">Top K:</span>
                  <span className="font-mono text-purple-400 font-semibold">{settings.topK}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={settings.topK}
                  onChange={(e) => setSettings(prev => ({ ...prev, topK: Number(e.target.value) }))}
                  className="w-full accent-purple-500 cursor-pointer bg-purple-950"
                />
              </div>
            </div>

            {/* Model & Aspect Ratio Summary */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
              <div className="space-y-1">
                <span className="block font-semibold text-slate-300">Motor de IA (Modelo Nana Banana):</span>
                <select
                  value={settings.model}
                  onChange={(e) => setSettings(prev => ({ ...prev, model: e.target.value as any }))}
                  className="w-full p-2 bg-[#120822] border border-purple-900/40 rounded-xl focus:outline-hidden focus:border-purple-500 text-xs text-slate-100"
                >
                  <option value="gemini-3.1-flash-lite-image">Nana Banana Lite (Rápido)</option>
                  <option value="gemini-3.1-flash-image">Nana Banana Premium (Alta Resolução)</option>
                </select>
              </div>

              <div className="space-y-1">
                <span className="block font-semibold text-slate-300">Proporção Forçada:</span>
                <div className="p-2 bg-purple-950/20 border border-purple-900/40 rounded-xl text-purple-300">
                  Formato selecionado fixa a proporção em <strong className="text-purple-400">{settings.aspectRatio}</strong>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        id="btn-generate-creative"
        disabled={isGenerating || !prompt.trim()}
        className={`w-full py-4 px-6 rounded-2xl font-display font-bold text-white shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-all ${
          isGenerating || !prompt.trim()
            ? "bg-purple-950/40 text-purple-600 border border-purple-900/20 cursor-not-allowed shadow-none"
            : "bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 shadow-purple-950/50 active:scale-[0.99]"
        }`}
      >
        <Sparkles className="w-5 h-5 text-amber-300" />
        {isGenerating ? "Modelando com a IA..." : "Criar Arte Nana Banana"}
      </button>
    </form>
  );
}
