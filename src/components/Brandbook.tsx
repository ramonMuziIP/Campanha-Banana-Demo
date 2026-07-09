/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { BookOpen, Sparkles, ShieldAlert, Palette, Smile } from "lucide-react";

export default function Brandbook() {
  return (
    <div className="bg-[#120822] rounded-3xl shadow-lg border border-purple-900/30 p-6 space-y-6" id="brandbook-panel">
      <div className="flex items-center gap-3 border-b border-purple-900/20 pb-4">
        <div className="p-2 bg-purple-950 text-purple-400 border border-purple-800/40 rounded-xl">
          <BookOpen className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-display font-bold text-lg text-slate-100">
            Manual de Branding: Nana Banana
          </h2>
          <p className="text-xs text-purple-300">
            Garantindo a consistência visual automática da marca
          </p>
        </div>
      </div>

      {/* Mascot Section */}
      <div className="p-4 bg-amber-950/10 rounded-2xl border border-amber-500/20 space-y-2">
        <div className="flex items-center gap-2 text-amber-400 font-display font-bold text-sm">
          <Smile className="w-4 h-4 text-amber-400 animate-bounce" />
          Mascote Oficial: Nana 🍌
        </div>
        <p className="text-xs text-amber-100/85 leading-relaxed">
          Nana é uma banana de desenho animado carismática, alegre e cheia de atitude. Sua marca registrada é um par de <strong>óculos de sol pretos</strong> escuros e estilosos. Ela sempre transmite energia saudável, felicidade e amizade.
        </p>
      </div>

      {/* Colors Section */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
          <Palette className="w-3.5 h-3.5" />
          Paleta de Cores Oficiais
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <div className="bg-[#FFE135] text-slate-900 p-3 rounded-xl border border-amber-300 flex flex-col justify-between h-20 shadow-xs">
            <span className="font-display font-bold text-xs">Amarelo Banana</span>
            <span className="font-mono text-[10px] opacity-75">#FFE135</span>
          </div>
          <div className="bg-[#6D28D9] text-white p-3 rounded-xl flex flex-col justify-between h-20 shadow-xs">
            <span className="font-display font-bold text-xs">Roxo Destaque</span>
            <span className="font-mono text-[10px] opacity-75">#6D28D9</span>
          </div>
          <div className="bg-[#FFFDF0] text-slate-800 p-3 rounded-xl border border-amber-100 flex flex-col justify-between h-20 shadow-xs">
            <span className="font-display font-bold text-xs">Creme Suave</span>
            <span className="font-mono text-[10px] opacity-75">#FFFDF0</span>
          </div>
        </div>
      </div>

      {/* Visual Identity Rules */}
      <div className="space-y-3">
        <h3 className="font-display font-semibold text-xs uppercase tracking-wider text-purple-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          Estilo e Identidade
        </h3>
        <ul className="space-y-2 text-xs text-slate-300">
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Vetor Plano & 3D Clay:</strong> Ilustrações vetorizadas limpas, contornos bem definidos em grafite escuro (#1F2937), ou estilo argila macia 3D.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Tipografia Alegre:</strong> Títulos rechonchudos, arredondados e cheios de humor, ideais para campanhas alegres de marketing.
            </span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-purple-400 font-bold">•</span>
            <span>
              <strong>Energia Positiva:</strong> Cores contrastantes e alegres. Evitar fotos realistas tristes ou fundos escuros industriais.
            </span>
          </li>
        </ul>
      </div>

      {/* Rules and Limits */}
      <div className="p-4 bg-red-950/10 rounded-2xl border border-red-500/20 space-y-2">
        <div className="flex items-center gap-2 text-red-400 font-display font-bold text-xs uppercase tracking-wider">
          <ShieldAlert className="w-4 h-4 text-red-400" />
          Regras de Conformidade
        </div>
        <p className="text-xs text-red-100/85 leading-relaxed">
          Para garantir o tom profissional, <strong>apenas formatos de marketing são permitidos</strong>. A IA rejeitará conteúdos que fujam dos três formatos homologados:
        </p>
        <div className="flex flex-wrap gap-1.5 pt-1">
          <span className="px-2 py-1 bg-[#1C0D35] border border-red-900/40 text-red-300 text-[10px] font-medium rounded-md">
            Posts 1:1
          </span>
          <span className="px-2 py-1 bg-[#1C0D35] border border-red-900/40 text-red-300 text-[10px] font-medium rounded-md">
            Banners 16:9
          </span>
          <span className="px-2 py-1 bg-[#1C0D35] border border-red-900/40 text-red-300 text-[10px] font-medium rounded-md">
            Infográficos 9:16
          </span>
        </div>
      </div>
    </div>
  );
}
