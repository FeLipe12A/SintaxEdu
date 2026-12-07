import type { SinteseConteudo } from './estudo';

export function formatarSinteseParaCopia(sintese: SinteseConteudo, materia?: string | null): string {
  const linhas: string[] = [];

  if (materia) linhas.push(materia.toUpperCase());
  linhas.push(sintese.titulo, '');

  linhas.push('Resumo executivo:');
  sintese.resumo_executivo.forEach((item) => linhas.push(`• ${item}`));
  linhas.push('');

  if (sintese.conceitos_chave.length > 0) {
    linhas.push(`Conceitos-chave: ${sintese.conceitos_chave.join(', ')}`);
    linhas.push('');
  }

  linhas.push('Exemplo prático:');
  linhas.push(sintese.exemplo_pratico);

  return linhas.join('\n');
}