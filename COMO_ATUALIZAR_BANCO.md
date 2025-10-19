# Como Atualizar o Banco de Dados

## Problema: Campo "Sou convidado do aluno" não está funcionando

Se você já tinha o sistema instalado e agora o campo de seleção de aluno não está funcionando, é porque falta adicionar a coluna `convidado_por` no banco de dados.

## Solução Rápida

### Opção 1: Usando phpMyAdmin (RECOMENDADO)

1. Abra o phpMyAdmin: `http://localhost/phpmyadmin`
2. Selecione o banco de dados `formatura_if_goiano`
3. Clique na aba **SQL** no topo
4. Cole este comando e clique em **Executar**:

\`\`\`sql
ALTER TABLE cadastros ADD COLUMN convidado_por INT NULL AFTER serie;
\`\`\`

5. Pronto! Atualize a página de cadastro e teste novamente.

### Opção 2: Executando o script SQL

1. Abra o phpMyAdmin: `http://localhost/phpmyadmin`
2. Selecione o banco de dados `formatura_if_goiano`
3. Clique na aba **Importar**
4. Clique em **Escolher arquivo** e selecione o arquivo `atualizar-database.sql`
5. Clique em **Executar**

## Verificar se funcionou

1. Abra no navegador: `http://localhost/formatura/teste-sistema.html`
2. Clique em **Executar Testes**
3. Verifique se todos os testes passaram (status OK)
4. Se o teste **COLUNAS** mostrar erro, a coluna ainda não foi adicionada

## Teste o Sistema

Depois de atualizar o banco:

1. Cadastre um formando primeiro (escolha "Não, sou formando")
2. Depois cadastre um convidado (escolha "Sim, sou convidado")
3. No campo "Sou convidado do aluno", digite o nome do formando
4. Selecione o formando na lista que aparecer

## Ainda não funciona?

Execute os testes: `http://localhost/formatura/teste-sistema.html`

O teste mostrará exatamente qual é o problema:
- **CONEXÃO**: Problema com o banco de dados
- **TABELA**: Tabela não existe
- **COLUNAS**: Falta adicionar a coluna convidado_por
- **FORMANDOS**: Não há formandos cadastrados ainda
