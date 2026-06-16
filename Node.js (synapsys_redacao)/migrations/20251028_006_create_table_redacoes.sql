-- Migration: Criar tabela redacoes
-- Data: 2025-01-15
-- Descrição: Tabela para armazenar as redações dos usuários no sistema

USE synapsys_redacao;

CREATE TABLE IF NOT EXISTS redacoes (
    redacoes_id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    tema_id INT NOT NULL,
    conteudo LONGTEXT NOT NULL,
    status ENUM(
        'nao_iniciado',
        'em_andamento',
        'concluido'
    ) DEFAULT 'nao_iniciado',

    nota_competencia_1 INT DEFAULT 0,
    nota_competencia_2 INT DEFAULT 0,
    nota_competencia_3 INT DEFAULT 0,
    nota_competencia_4 INT DEFAULT 0,
    nota_competencia_5 INT DEFAULT 0,

    nota_total INT DEFAULT 0,

    feedback_ia LONGTEXT,

    feedback_competencia_1 TEXT,
    feedback_competencia_2 TEXT,
    feedback_competencia_3 TEXT,
    feedback_competencia_4 TEXT,
    feedback_competencia_5 TEXT,

    tempo_escrita INT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

    FOREIGN KEY (usuario_id)
        REFERENCES usuarios(usuarios_id)
        ON DELETE CASCADE,
    FOREIGN KEY (tema_id)
        REFERENCES temas_redacao(temas_redacao_id)
        ON DELETE CASCADE
);
