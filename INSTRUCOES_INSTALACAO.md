# Instruções de Instalação - Site de Cadastro Formatura IF Goiano

## Requisitos

- Servidor web com PHP (XAMPP, WAMP, LAMP ou similar)
- PHP 7.4 ou superior
- MySQL 5.7 ou superior
- Extensões PHP: PDO, PDO_MySQL

## Passo a Passo para XAMPP (Windows)

### 1. Instalar XAMPP

1. Baixe o XAMPP em https://www.apachefriends.org
2. Instale e inicie o Apache e MySQL pelo painel de controle

### 2. Colocar os Arquivos

1. Copie TODOS os arquivos do projeto para: `C:\xampp\htdocs\formatura\`
2. Estrutura deve ficar assim:
   \`\`\`
   C:\xampp\htdocs\formatura\
   ├── index.html
   ├── cadastro.html
   ├── sucesso.html
   ├── admin.html
   ├── login-admin.html
   ├── styles.css
   ├── cadastro.js
   ├── admin.js
   ├── login-admin.js
   ├── config.php
   ├── salvar-cadastro.php
   ├── listar-cadastros.php
   ├── verificar-login.php
   ├── verificar-sessao.php
   ├── logout.php
   ├── teste-conexao.php
   └── database.sql
   \`\`\`

### 3. Criar o Banco de Dados

1. Abra o navegador e acesse: `http://localhost/phpmyadmin`
2. Clique em "Novo" no menu lateral
3. Nome do banco: `formatura_if_goiano`
4. Clique em "Criar"
5. Clique na aba "SQL"
6. Copie e cole o conteúdo do arquivo `database.sql`
7. Clique em "Executar"

### 4. Configurar Conexão (se necessário)

O arquivo `config.php` já está configurado para XAMPP padrão:
\`\`\`php
define('DB_HOST', 'localhost');
define('DB_NAME', 'formatura_if_goiano');
define('DB_USER', 'root');
define('DB_PASS', ''); // Vazio por padrão no XAMPP
\`\`\`

### 5. Testar a Instalação

1. **Teste o servidor PHP:**
   - Acesse: `http://localhost/formatura/teste-conexao.php`
   - Deve aparecer: `{"status":"ok","message":"Servidor PHP está funcionando!"...}`

2. **Teste a página inicial:**
   - Acesse: `http://localhost/formatura/index.html`
   - Deve aparecer a página de boas-vindas

3. **Teste o cadastro:**
   - Acesse: `http://localhost/formatura/cadastro.html`
   - Preencha o formulário e envie
   - Deve redirecionar para a página de sucesso

4. **Teste o painel admin:**
   - Acesse: `http://localhost/formatura/admin.html`
   - Será redirecionado para a página de login
   - Digite a senha: `admim_123@FT_aib`
   - Deve listar os cadastros realizados

### 6. Upload dos Arquivos

Faça upload de todos os arquivos para o diretório do seu servidor web:

- index.html
- cadastro.html
- sucesso.html
- admin.html
- login-admin.html
- styles.css
- cadastro.js
- admin.js
- login-admin.js
- config.php
- salvar-cadastro.php
- listar-cadastros.php
- verificar-login.php
- verificar-sessao.php
- logout.php
- teste-conexao.php
- database.sql

### 7. Permissões

Certifique-se de que o servidor web tem permissão de leitura nos arquivos PHP:

\`\`\`bash
chmod 644 *.php
chmod 644 *.html
chmod 644 *.css
chmod 644 *.js
\`\`\`

### 8. Testar

Acesse o site pelo navegador:

\`\`\`
http://seu-dominio.com/index.html
\`\`\`

## Estrutura de Arquivos

\`\`\`
/
├── index.html              # Página inicial
├── cadastro.html           # Formulário de cadastro
├── sucesso.html            # Página de confirmação
├── admin.html              # Painel administrativo
├── login-admin.html        # Página de login do admin
├── styles.css              # Estilos globais
├── cadastro.js             # Lógica do formulário
├── admin.js                # Lógica do painel admin
├── login-admin.js          # Lógica do login do admin
├── config.php              # Configuração do banco
├── salvar-cadastro.php     # API para salvar cadastro
├── listar-cadastros.php    # API para listar cadastros
├── verificar-login.php     # Verifica login do admin
├── verificar-sessao.php    # Verifica sessão do admin
├── logout.php              # Encerra sessão do admin
├── teste-conexao.php       # Teste de conexão PHP
└── database.sql            # Script de criação do banco
\`\`\`

## Solução de Problemas Comuns

### ❌ Erro: "Erro ao conectar com o servidor"

**Causas possíveis:**

1. **Apache não está rodando**
   - Solução: Abra o painel do XAMPP e inicie o Apache

2. **Arquivos não estão na pasta htdocs**
   - Solução: Verifique se os arquivos estão em `C:\xampp\htdocs\formatura\`

3. **URL incorreta**
   - Solução: Use `http://localhost/formatura/cadastro.html` (não abra o arquivo diretamente)

4. **Porta 80 ocupada**
   - Solução: No XAMPP, configure o Apache para usar outra porta (ex: 8080)

### ❌ Erro: "Erro na conexão com o banco de dados"

**Causas possíveis:**

1. **MySQL não está rodando**
   - Solução: Abra o painel do XAMPP e inicie o MySQL

2. **Banco de dados não foi criado**
   - Solução: Acesse phpMyAdmin e execute o script `database.sql`

3. **Credenciais incorretas**
   - Solução: Verifique o arquivo `config.php` (padrão XAMPP: user=root, pass=vazio)

### ❌ Erro: "Página em branco" ou "Erro 500"

**Solução:**

1. Ative a exibição de erros criando um arquivo `debug.php`:
   \`\`\`php
   <?php
   ini_set('display_errors', 1);
   error_reporting(E_ALL);
   require_once 'salvar-cadastro.php';
   ?>
   \`\`\`

2. Acesse `http://localhost/formatura/debug.php` para ver o erro real

3. Verifique os logs em: `C:\xampp\apache\logs\error.log`

### ❌ Emails não estão sendo enviados

**Nota:** O envio de emails pelo PHP requer configuração SMTP adicional.

**Soluções:**

1. **Para desenvolvimento/teste:** Os cadastros funcionam normalmente, apenas os emails não são enviados

2. **Para produção:** Configure PHPMailer (veja seção abaixo)

## Configurar Envio de Email (Opcional)

### 1. Configurar o Banco de Dados

Execute o arquivo `database.sql` no seu MySQL:

\`\`\`bash
mysql -u root -p < database.sql
\`\`\`

Ou importe pelo phpMyAdmin.

### 2. Configurar Conexão com Banco

Edite o arquivo `config.php` e ajuste as credenciais:

\`\`\`php
define('DB_HOST', 'localhost');
define('DB_NAME', 'formatura_if_goiano');
define('DB_USER', 'seu_usuario');
define('DB_PASS', 'sua_senha');
\`\`\`

### 3. Configurar Envio de Email

Para o envio de emails funcionar, você precisa configurar o servidor SMTP no PHP ou usar uma biblioteca como PHPMailer.

**Opção 1: Configurar php.ini (mais simples)**

Edite o arquivo `php.ini` e configure:

\`\`\`ini
[mail function]
SMTP = smtp.gmail.com
smtp_port = 587
sendmail_from = formaturaurutai@gmail.com
\`\`\`

**Opção 2: Usar PHPMailer (recomendado)**

Instale o PHPMailer via Composer:

\`\`\`bash
composer require phpmailer/phpmailer
\`\`\`

E modifique a função `enviarEmail()` em `salvar-cadastro.php` para usar PHPMailer com autenticação SMTP do Gmail.

## Segurança

Para produção, considere:

1. Usar HTTPS
2. Implementar proteção contra SQL Injection (já implementado com PDO)
3. Adicionar autenticação para o painel admin
4. Implementar rate limiting para evitar spam
5. Validar e sanitizar todos os inputs
6. Usar variáveis de ambiente para credenciais sensíveis

## Suporte

Se continuar com problemas:

1. Verifique se seguiu TODOS os passos acima
2. Teste cada URL mencionada na seção "Testar a Instalação"
3. Verifique os logs de erro do Apache
4. Certifique-se de que está acessando via `http://localhost/` e não abrindo os arquivos diretamente
