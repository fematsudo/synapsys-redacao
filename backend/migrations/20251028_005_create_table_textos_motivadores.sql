-- Migration: Criar tabela textos_motivadores
-- Data: 2025-01-15
-- Descrição: Tabela para armazenar os textos motivadores dos temas das redacoes dos anos anteriores do ENEM no sistema

USE synapsys_redacao;

CREATE TABLE IF NOT EXISTS textos_motivadores (
    textos_motivadores_id INT PRIMARY KEY AUTO_INCREMENT,
    tema_id INT NOT NULL,
    identificador VARCHAR(255) NULL,
    titulo VARCHAR(255) NULL,
    conteudo TEXT NULL,
    tipo ENUM(
        'texto',
        'imagem',
        'misto'
    ) DEFAULT 'texto',
    fonte TEXT,
    imagem_url VARCHAR(255) NULL,
    FOREIGN KEY (tema_id)
    REFERENCES temas_redacao(temas_redacao_id)
    ON DELETE CASCADE
);