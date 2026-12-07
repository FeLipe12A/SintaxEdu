import { removerToken } from './sessao';

const BASE_URL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:3000';

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// Callback registrado pelo layout raiz para redirecionar ao login
let aoSessaoExpirada: (() => void) | null = null;

export function definirAoSessaoExpirada(fn: (() => void) | null) {
  aoSessaoExpirada = fn;
}

export async function requisitar<T>(
  caminho: string,
  opcoes: { metodo?: 'GET' | 'POST' | 'PATCH'; corpo?: unknown; token?: string | null } = {},
): Promise<T> {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (opcoes.token) headers.Authorization = `Bearer ${opcoes.token}`;

  const resposta = await fetch(`${BASE_URL}${caminho}`, {
    method: opcoes.metodo ?? 'GET',
    headers,
    body: opcoes.corpo !== undefined ? JSON.stringify(opcoes.corpo) : undefined,
  });

  const dados = await resposta.json().catch(() => ({}));

  if (!resposta.ok) {
    // 401 com token significa sessão expirada ou inválida.
    // No login, a requisição não envia token, então o 401 de senha errada não cai aqui.
    if (resposta.status === 401 && opcoes.token) {
      await removerToken();
      aoSessaoExpirada?.();
    }
    throw new ApiError(resposta.status, dados.erro ?? 'Erro de comunicação com o servidor');
  }

  return dados as T;
}