import { GoogleGenAI, Type } from "@google/genai";

export interface AdVariant {
  headline: string;
  primaryText: string;
  description: string;
  cta: string;
}

export interface AdGenerationParams {
  audience: string;
  company: string;
  niche: string;
  product: string;
  tone: string;
  goal: string;
}

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateAdCopies(params: AdGenerationParams): Promise<AdVariant[]> {
  const prompt = `Gere 3 variantes de textos de alta conversão para anúncios do Meta (Facebook/Instagram) em Português do Brasil baseados nos seguintes parâmetros:
  - Público-alvo: ${params.audience}
  - Empresa: ${params.company}
  - Área de Atuação/Nicho: ${params.niche}
  - Produto/Serviço: ${params.product}
  - Tom de Voz: ${params.tone}
  - Objetivo de Marketing: ${params.goal}

  Para cada variante, forneça:
  1. Um título chamativo (headline, máx 40 caracteres)
  2. Texto principal (corpo do anúncio, inclua ganchos e emojis)
  3. Descrição (exibida abaixo do título, máx 30 caracteres)
  4. Texto recomendado para o botão de Chamada para Ação (CTA) (ex: Comprar agora, Saiba mais, Cadastre-se)

  Garanta que o texto siga as melhores práticas do Meta: proposta de valor clara, gancho forte e um único CTA claro. Responda em Português do Brasil.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              headline: { type: Type.STRING },
              primaryText: { type: Type.STRING },
              description: { type: Type.STRING },
              cta: { type: Type.STRING },
            },
            required: ["headline", "primaryText", "description", "cta"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");
    
    return JSON.parse(text) as AdVariant[];
  } catch (error) {
    console.error("Error generating ad copies:", error);
    throw error;
  }
}
