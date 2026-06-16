-- Migration: Criar tabela competencias
-- Data: 2025-01-15
-- Descrição: Tabela para armazenar as competencias do sistema

USE synapsys_redacao;

CREATE TABLE IF NOT EXISTS competencias (
    competencias_id INT PRIMARY KEY AUTO_INCREMENT,
    nome_competencia VARCHAR(255) NOT NULL,
    descricao TEXT NOT NULL
);
