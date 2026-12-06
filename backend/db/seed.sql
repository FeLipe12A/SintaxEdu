-- Matérias
INSERT INTO materias (id, nome, cor) VALUES
  (1, 'Cálculo I',      '#38BDF8'),
  (2, 'Álgebra Linear', '#818CF8'),
  (3, 'Física I',       '#F59E0B'),
  (4, 'Biologia',       '#10B981')
ON CONFLICT (id) DO NOTHING;

-- Tópico da tela de leitura (conteúdo vem do topico/[id].tsx)
INSERT INTO topicos_estudo (id, materia_id, titulo, nivel, tempo_leitura_min, conteudo) VALUES
(
  1,
  1,
  'Regra da Cadeia',
  'Médio',
  8,
  '{
    "contextualizacao": "A regra da cadeia é uma das ferramentas mais importantes do cálculo diferencial. Ela permite derivar funções compostas — funções que estão “dentro” de outras funções.",
    "definicaoFormal": "Se y = f(g(x)), então a derivada de y em relação a x é o produto das derivadas externa e interna.",
    "teorema": {
      "formula": "dy/dx = f''(g(x)) · g''(x)",
      "formulaComposta": "(f ∘ g)''(x) = f''(g(x)) · g''(x)"
    },
    "passos": [
      "Identifique a função externa e a função interna.",
      "Derive a função externa mantendo a interna intacta.",
      "Multiplique pela derivada da função interna."
    ],
    "exemplo": "Para y = sin(x²), temos a derivada externa cos(x²) multiplicada pela derivada interna 2x, resultando em 2x · cos(x²)."
  }'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- Ajusta a sequência para que novos IDs não colidam com os inseridos manualmente
SELECT setval('materias_id_seq', (SELECT MAX(id) FROM materias));
SELECT setval('topicos_estudo_id_seq', (SELECT MAX(id) FROM topicos_estudo));