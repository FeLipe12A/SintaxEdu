import { requisitar } from './api';
import { lerToken } from './sessao';

export interface TopicoConteudo {
  contextualizacao: string;
  definicaoFormal: string;
  teorema: { formula: string; formulaComposta: string };
  passos: string[];
  exemplo: string;
}

export interface Topico {
  id: number;
  titulo: string;
  nivel: string | null;
  tempo_leitura_min: number | null;
  conteudo: TopicoConteudo;
  concluido: boolean;
}

export async function buscarTopico(id: number): Promise<Topico> {
  const token = await lerToken();
  return requisitar<Topico>(`/topicos/${id}`, { token });
}

export async function marcarConcluido(id: number, concluido: boolean): Promise<void> {
  const token = await lerToken();
  await requisitar(`/topicos/${id}/progresso`, {
    metodo: 'POST',
    corpo: { concluido },
    token,
  });
}