import { requisitar } from './api';
import { lerToken } from './sessao';

export interface Materia {
  id: number;
  nome: string;
  cor: string | null;
  total: number;
  concluidos: number;
}

export async function buscarMaterias(): Promise<Materia[]> {
  const token = await lerToken();
  return requisitar<Materia[]>('/materias', { token });
}