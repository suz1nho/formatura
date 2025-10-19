-- Script para atualizar banco de dados existente
-- Execute este script se você já criou o banco anteriormente

USE formatura_if_goiano;

-- Adicionar coluna convidado_por se não existir
ALTER TABLE cadastros 
ADD COLUMN IF NOT EXISTS convidado_por INT NULL AFTER serie,
ADD INDEX IF NOT EXISTS idx_convidado_por (convidado_por),
ADD CONSTRAINT fk_convidado_por 
    FOREIGN KEY (convidado_por) 
    REFERENCES cadastros(id) 
    ON DELETE SET NULL;
