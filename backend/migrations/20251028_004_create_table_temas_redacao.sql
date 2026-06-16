-- Migration: Criar tabela temas_redacao
-- Data: 2025-01-15
-- Descrição: Tabela para armazenar os temas das redacoes dos anos anteriores do ENEM no sistema

USE synapsys_redacao;

CREATE TABLE IF NOT EXISTS temas_redacao (
    temas_redacao_id INT PRIMARY KEY AUTO_INCREMENT,
    titulo VARCHAR(255) NOT NULL,
    descricao TEXT,
    ano INT NOT NULL,
    ativo BOOLEAN DEFAULT TRUE
);