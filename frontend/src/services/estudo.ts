import { requisitar } from './api';
import { lerToken } from './sessao';

export type ModoEstudo = 'rapido' | 'aprofundado';

export interface SinteseResposta {
  id: number;
  criadoEm: string;
  titulo: string;
  resumo_executivo: string[];
  conceitos_chave: string[];
  exemplo_pratico: string;
}

export async function gerarSinteseIA(params: {
  modo: ModoEstudo;
  entrada: string;
  materiaId?: number;
}): Promise<SinteseResposta> {
  const token = await lerToken();
  return requisitar<SinteseResposta>('/estudo/sintese', {
    metodo: 'POST',
    corpo: params,
    token,
  });
}