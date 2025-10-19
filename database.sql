-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS formatura_if_goiano CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE formatura_if_goiano;

-- Criar tabela de cadastros
CREATE TABLE IF NOT EXISTS cadastros (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    is_convidado BOOLEAN NOT NULL,
    curso VARCHAR(50) NULL,
    serie VARCHAR(50) NULL,
    convidado_por INT NULL, -- Adicionado campo para armazenar ID do formando que convidou
    data_hora TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_nome (nome),
    INDEX idx_is_convidado (is_convidado),
    INDEX idx_curso (curso),
    INDEX idx_convidado_por (convidado_por), -- Índice para melhorar performance
    FOREIGN KEY (convidado_por) REFERENCES cadastros(id) ON DELETE SET NULL -- Chave estrangeira
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
