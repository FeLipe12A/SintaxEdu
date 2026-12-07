import { requisitar } from './api';
import { lerToken } from './sessao';

export type ModoEstudo = 'rapido' | 'aprofundado';

export interface SinteseConteudo {
  titulo: string;
  resumo_executivo: string[];
  conceitos_chave: string[];
  exemplo_pratico: string;
}

export interface SinteseResposta extends SinteseConteudo {
  id: number;
  criadoEm: string;
}

export interface ItemSintese {
  id: number;
  modo: ModoEstudo;
  entrada: string;
  titulo: string | null;
  materia: string | null;
  criado_em: string;
}

export interface SinteseDetalhe extends SinteseConteudo {
  id: number;
  modo: ModoEstudo;
  entrada: string;
  materia: string | null;
  criado_em: string;
}

export async function listarSinteses(): Promise<ItemSintese[]> {
  const token = await lerToken();
  return requisitar<ItemSintese[]>('/estudo/sinteses', { token });
}

export async function buscarSintese(id: number): Promise<SinteseDetalhe> {
  const token = await lerToken();
  return requisitar<SinteseDetalhe>(`/estudo/sinteses/${id}`, { token });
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