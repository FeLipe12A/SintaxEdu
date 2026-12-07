import { GoogleGenAI } from '@google/genai';
import { z } from 'zod';
import { HttpError } from '../../middlewares/errorHandler';

const SinteseSchema = z.object({
  titulo: z.string().describe('Título curto e claro do tema estudado'),
  resumo_executivo: z
    .array(z.string())
    .min(3)
    .max(5)
    .describe('De 3 a 5 tópicos diretos explicando o conceito'),
  conceitos_chave: z
    .array(z.string())
    .describe('Palavras-chave ou fórmulas fundamentais relacionadas'),
  exemplo_pratico: z
    .string()
    .describe('Um exemplo aplicado ou exercício resolvido de fixação'),
});

export type Sintese = z.infer<typeof SinteseSchema>;

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const INSTRUCAO_MODO = {
  rapido: 'Seja objetivo e direto, focando nos pontos essenciais para revisão rápida pré-prova.',
  aprofundado:
    'Forneça uma explicação detalhada, com rigor acadêmico de nível superior e demonstração clara.',
} as const;

export async function gerarSintese(
  entrada: string,
  materia: string,
  modo: keyof typeof INSTRUCAO_MODO,
): Promise<Sintese> {
  let texto: string | undefined;

  try {
    const resposta = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL!,
      contents: `Disciplina: ${materia}\nTema/Anotações do estudante:\n${entrada}`,
      config: {
        systemInstruction:
          `Você é um tutor universitário especialista em ciências exatas. ` +
          `${INSTRUCAO_MODO[modo]} Responda em português.`,
        responseMimeType: 'application/json',
        responseJsonSchema: z.toJSONSchema(SinteseSchema),
        temperature: 0.3,
      },
    });
    texto = resposta.text;
  } catch (erro) {
    // Registra o erro real para diagnóstico (aparece no terminal do npm run dev)
    console.error('[Gemini] Falha ao gerar síntese:', erro);

    const mensagem = erro instanceof Error ? erro.message : String(erro);
    if (mensagem.includes('429') || mensagem.includes('RESOURCE_EXHAUSTED')) {
        throw new HttpError(429, 'Limite de uso da IA atingido. Tente novamente em alguns minutos.');
    }
    throw new HttpError(502, 'O serviço de IA está indisponível no momento.');
    }

  if (!texto) {
    throw new HttpError(502, 'A IA não retornou conteúdo.');
  }

  // Valida o formato antes de qualquer uso; se falhar, não devolve lixo ao app
  let json: unknown;
  try {
    json = JSON.parse(texto);
  } catch {
    throw new HttpError(502, 'A IA retornou um formato inválido.');
  }

  const validado = SinteseSchema.safeParse(json);
  if (!validado.success) {
    throw new HttpError(502, 'A IA retornou dados fora do formato esperado.');
  }

  return validado.data;
}