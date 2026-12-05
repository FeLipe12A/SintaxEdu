CREATE TABLE usuarios (
  id          SERIAL PRIMARY KEY,
  nome        VARCHAR(120) NOT NULL,
  email       VARCHAR(255) UNIQUE NOT NULL,
  senha_hash  VARCHAR(255) NOT NULL,
  criado_em   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE materias (
  id    SERIAL PRIMARY KEY,
  nome  VARCHAR(100) NOT NULL,
  cor   VARCHAR(7)
);

CREATE TABLE topicos_estudo (
  id                 SERIAL PRIMARY KEY,
  materia_id         INT NOT NULL REFERENCES materias(id) ON DELETE CASCADE,
  titulo             VARCHAR(200) NOT NULL,
  nivel              VARCHAR(20),
  conteudo           JSONB NOT NULL,
  tempo_leitura_min  INT
);

CREATE TABLE progresso_topico (
  usuario_id     INT REFERENCES usuarios(id) ON DELETE CASCADE,
  topico_id      INT REFERENCES topicos_estudo(id) ON DELETE CASCADE,
  concluido      BOOLEAN NOT NULL DEFAULT false,
  atualizado_em  TIMESTAMPTZ NOT NULL DEFAULT now(),
  PRIMARY KEY (usuario_id, topico_id)
);

CREATE TABLE solucoes_matematicas (
  id          SERIAL PRIMARY KEY,
  usuario_id  INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  operacao    VARCHAR(20) NOT NULL,
  expressao   TEXT NOT NULL,
  resultado   JSONB NOT NULL,
  salva       BOOLEAN NOT NULL DEFAULT false,
  criado_em   TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE consultas_estudo (
  id          SERIAL PRIMARY KEY,
  usuario_id  INT NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
  materia_id  INT REFERENCES materias(id),
  modo        VARCHAR(20) NOT NULL,
  entrada     TEXT NOT NULL,
  resposta    JSONB NOT NULL,
  criado_em   TIMESTAMPTZ NOT NULL DEFAULT now()
);