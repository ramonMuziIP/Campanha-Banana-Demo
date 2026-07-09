import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Body parsers with high limit for uploading reference images in base64
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  // API Route for image generation
  app.post("/api/generate", async (req: express.Request, res: express.Response) => {
    try {
      const { prompt, type, settings, attachment } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.status(400).json({
          error: "A chave de API do Gemini (GEMINI_API_KEY) está ausente. Por favor, configure-a no painel 'Settings > Secrets'."
        });
      }

      // Initialize Gemini Client inside API handler (lazy load to avoid startup crash)
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const typeLabel = type === "post" ? "Post para Rede Social" : type === "banner" ? "Banner Comercial" : "Infográfico Educativo";

      const brandGuidelines = `
DIRETRIZES DE BRANDING DA MARCA: Nana Banana
- Nome da Marca: Nana Banana
- Produto: Produtos de alimentação saudável, snacks energéticos e mercadorias divertidas à base de banana.
- Mascote Oficial: "Nana" - uma banana de desenho animado fofa e sorridente, que sempre usa óculos escuros pretos super estilosos.
- Paleta de Cores Oficiais:
  1. Amarelo Primário: Amarelo Banana (#FFE135) - radiante, alegre e energético.
  2. Roxo de Destaque: Roxo Vibrante (#6D28D9) ou Roxo Escuro (#4C1D95) - usado para bordas, fundos contrastantes, banners e elementos que chamam a atenção. Cria um contraste perfeito com o amarelo.
  3. Neutros: Creme Suave (#FFFDF0) para fundos gerais e Branco Quente (#FAFAF6).
  4. Contornos: Linhas sólidas em cinza-escuro/grafite (#1F2937) para manter um estilo de vetor limpo.
- Tipografia da Marca: Letras arredondadas, cheias de personalidade, divertidas e amigáveis, mas altamente legíveis.
- Estilo Visual: Ilustrações em vetor plano (flat vector art), pop-art amigável ou render 3D macio estilo brinquedo de argila (clay style). Visual de alto contraste, cores vibrantes e transbordando alegria e humor. Evite realismo fotográfico detalhado, sombras sujas, texturas realistas e visuais melancólicos.
- REGRAS CRÍTICAS: Apenas são permitidos materiais promocionais de marketing (Posts, Banners ou Infográficos). Nunca crie fotos realistas fora deste estilo vibrante e divertido de desenho animado/3D suave.
`;

      const formatGuides = {
        post: "Formato: Post de Rede Social (quadrado 1:1). Centralize o mascote 'Nana' ou o produto de banana. Inclua faixas roxas e amarelas vibrantes nas bordas ou no fundo para simular um post profissional do Instagram, com manchetes em letras grandes e amigáveis de alto impacto.",
        banner: "Formato: Banner Publicitário Largo (horizontal 16:9). Disponha os elementos textuais no lado esquerdo com fundos roxos vibrantes contrastando com amarelo, e coloque o mascote 'Nana' ou o produto no lado direito apontando para uma área de chamada para ação (CTA).",
        infographic: "Formato: Infográfico Informativo (vertical 9:16). Divida a tela verticalmente em 3 seções ou passos lúdicos. Utilize ícones temáticos de banana, raios de energia ou corações, números grandes coloridos (1, 2, 3), com o mascote 'Nana' apresentando curiosidades ou benefícios saudáveis com um visual limpo e super explicativo."
      };

      let adaptedPrompt = `Crie um ativo de marketing de alta qualidade no formato: ${typeLabel}.
      
      Solicitação do Usuário: "${prompt}"
      
      ${brandGuidelines}
      
      ${formatGuides[type as "post" | "banner" | "infographic"]}
      
      Nível de Rigidez ao Brandbook: ${settings.rigidity}%.
      `;

      if (settings.rigidity > 70) {
        adaptedPrompt += `
        REGRA MANDATÓRIA: Como a rigidez é alta, você deve obedecer 100% à paleta e mascote. Use majoritariamente Amarelo Banana e Roxo Vibrante. Posicione o mascote "Nana" (banana com óculos de sol pretos) de forma clara e icônica na imagem. O estilo deve ser vetor plano ultra-limpo com linhas de contorno marcadas.`;
      } else if (settings.rigidity < 30) {
        adaptedPrompt += `
        LIBERDADE CRIATIVA: Como a rigidez é baixa, expanda o conceito de forma artística. Você pode adicionar splashes de suco, cores complementares vivas, efeitos de neon divertidos, ou layouts experimentais, mas mantendo a presença sutil do mascote ou das cores da Nana Banana.`;
      } else {
        adaptedPrompt += `
        COMPOSIÇÃO EQUILIBRADA: Equilibre a fidelidade às cores da marca (amarelo e roxo) e a presença de 'Nana' com a criatividade do cenário conforme o texto do usuário.`;
      }

      const contentsParts: any[] = [];

      // Add attached reference image if provided
      if (attachment && attachment.data) {
        const strippedData = attachment.data.replace(/^data:image\/\w+;base64,/, "");
        contentsParts.push({
          inlineData: {
            data: strippedData,
            mimeType: attachment.mimeType
          }
        });
        adaptedPrompt += `
        INSTRUÇÕES DA IMAGEM DE REFERÊNCIA ANEXADA: O usuário forneceu uma imagem de referência. Use este anexo estritamente como guia de layout, silhueta ou estrutura de posicionamento dos elementos. No entanto, você deve REESTILIZAR COMPLETAMENTE todo o conteúdo e texturas para seguir fielmente o manual de identidade visual "Nana Banana" descrito acima! Substitua as cores originais pelas cores roxa e amarela oficiais e adicione o mascote Nana se apropriado.`;
      }

      contentsParts.push({ text: adaptedPrompt });

      console.log(`[Backend] Generating image with ${settings.model}...`);
      console.log(`[Backend] Config: aspect=${settings.aspectRatio}, temp=${settings.temperature}`);

      // Generate content via SDK
      const response = await ai.models.generateContent({
        model: settings.model,
        contents: { parts: contentsParts },
        config: {
          imageConfig: {
            aspectRatio: settings.aspectRatio,
            imageSize: "1K"
          },
          temperature: settings.temperature,
          topK: settings.topK,
          topP: settings.topP,
        }
      });

      let base64Image = "";
      let detailText = "";

      if (response.candidates && response.candidates[0]?.content?.parts) {
        for (const part of response.candidates[0].content.parts) {
          if (part.inlineData) {
            base64Image = part.inlineData.data;
          } else if (part.text) {
            detailText += part.text;
          }
        }
      }

      if (!base64Image) {
        return res.status(500).json({
          error: "O modelo de IA não retornou nenhum dado de imagem. Tente ajustar o prompt ou verifique as cotas da chave de API."
        });
      }

      const imageUrl = `data:image/png;base64,${base64Image}`;

      res.json({
        imageUrl,
        adaptedPrompt,
        explanation: detailText || `Arte promocional adaptada ao branding Nana Banana para formato ${typeLabel} criada com sucesso.`
      });

    } catch (error: any) {
      console.error("[Backend Error]:", error);
      res.status(500).json({
        error: error.message || "Ocorreu um erro interno ao gerar a imagem no servidor."
      });
    }
  });

  // Integration with Vite
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Server] running on http://0.0.0.0:${PORT} in ${process.env.NODE_ENV || "development"} mode`);
  });
}

startServer();
