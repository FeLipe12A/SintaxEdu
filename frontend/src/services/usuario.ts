import { requisitar } from './api';
import { lerToken } from './sessao';

export interface Perfil {
  id: number;
  nome: string;
  email: string;
}

export async function buscarPerfil(): Promise<Perfil> {
  const token = await lerToken();
  return requisitar<Perfil>('/auth/perfil', { token });
}