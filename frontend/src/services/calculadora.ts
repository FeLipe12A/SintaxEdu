import { requisitar } from './api';
import { lerToken } from './sessao';

export type OperacaoCalculo = 'derivada' | 'integral' | 'limite' | 'algebra';

export interface SolucaoCalculo {
  id: number;
  criadoEm: string;
  expressaoLatex: string;
  resultadoTexto: string;
  resultadoLatex: string;
  passos: string[];
}

export async function resolverExpressao(params: {
  operacao: OperacaoCalculo;
  expressao: string;
  ponto?: string;
}): Promise<SolucaoCalculo> {
  const token = await lerToken();
  return requisitar<SolucaoCalculo>('/calculadora/resolver', {
    metodo: 'POST',
    corpo: params,
    token,
  });
}