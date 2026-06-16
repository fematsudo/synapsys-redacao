-- Migration: Criar tabela metas
-- Data: 2025-01-15
-- Descrição: Tabela para armazenar as metas dos usuários no sistema

USE synapsys_redacao;

CREATE TABLE IF NOT EXISTS metas (
    metas_id INT PRIMARY KEY AUTO_INCREMENT,
    usuario_id INT NOT NULL,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    concluida BOOLEAN DEFAULT FALSE,
    prazo DATE,
    criado_em DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (usuario_id)
    REFERENCES usuarios(usuarios_id)
    ON DELETE CASCADE
);