import { requisitar } from './api';
import { lerToken } from './sessao';

export type OperacaoCalculo = 'derivada' | 'integral' | 'limite' | 'algebra';

export interface PassoCalculo {
  titulo: string;
  expressao: string;
  explicacao: string;
}

export interface SolucaoCalculo {
  id: number;
  criadoEm: string;
  expressaoLatex: string;
  resultadoTexto: string;
  resultadoLatex: string;
  passos: PassoCalculo[];
}

export interface SolucaoDetalhe {
  id: number;
  operacao: OperacaoCalculo;
  expressao: string;
  salva: boolean;
  criado_em: string;
  resultado: {
    expressaoLatex: string;
    resultadoTexto: string;
    resultadoLatex: string;
    passos: PassoCalculo[];
  };
}

export interface ItemHistorico {
  id: number;
  operacao: OperacaoCalculo;
  expressao: string;
  resultado_texto: string;
  salva: boolean;
  criado_em: string;
}

export async function listarSolucoes(somenteSalvas = true): Promise<ItemHistorico[]> {
  const token = await lerToken();
  return requisitar<ItemHistorico[]>(
    `/calculadora/solucoes?somenteSalvas=${somenteSalvas}`,
    { token },
  );
}

export async function buscarSolucao(id: number): Promise<SolucaoDetalhe> {
  const token = await lerToken();
  return requisitar<SolucaoDetalhe>(`/calculadora/solucoes/${id}`, { token });
}

export async function resolverExpressao(params: {
  operacao: OperacaoCalculo;
  expressao: string;
  ponto?: string;
  direcao?: '+' | '-';
}): Promise<SolucaoCalculo> {
  const token = await lerToken();
  return requisitar<SolucaoCalculo>('/calculadora/resolver', {
    metodo: 'POST',
    corpo: params,
    token,
  });
}

export async function definirSalva(id: number, salva: boolean) {
  const token = await lerToken();
  return requisitar<{ id: number; salva: boolean }>(`/calculadora/solucoes/${id}`, {
    metodo: 'PATCH',
    corpo: { salva },
    token,
  });
}