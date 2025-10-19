# Instruções para Configurar Envio de Emails

Este documento explica como configurar o envio automático de emails para `formaturaurutai@gmail.com` quando alguém se cadastrar.

## Opções Disponíveis

### Opção 1: Resend (Recomendado - Mais Fácil)

**Vantagens:** Fácil de configurar, confiável, boa entregabilidade

**Passos:**

1. Instale o pacote:
   \`\`\`bash
   npm install resend
   \`\`\`

2. Crie uma conta gratuita em: https://resend.com

3. Adicione a variável de ambiente no Vercel:
   - Nome: `RESEND_API_KEY`
   - Valor: Sua chave API do Resend

4. No arquivo `app/api/enviar-email/route.ts`, descomente a seção marcada como "OPÇÃO 1: RESEND"

5. **Importante:** Você precisará verificar um domínio no Resend. Se não tiver domínio próprio, pode usar o domínio de teste deles.

---

### Opção 2: Nodemailer com Gmail

**Vantagens:** Usa sua conta Gmail existente, sem custos adicionais

**Passos:**

1. Instale o pacote:
   \`\`\`bash
   npm install nodemailer
   \`\`\`

2. Configure uma senha de app no Gmail:
   - Acesse: https://myaccount.google.com/apppasswords
   - Faça login com: formaturaurutai@gmail.com
   - Crie uma nova senha de app (escolha "Outro" e dê um nome como "Site Formatura")
   - Copie a senha gerada (16 caracteres)

3. Adicione as variáveis de ambiente no Vercel:
   - Nome: `EMAIL_USER` | Valor: `formaturaurutai@gmail.com`
   - Nome: `EMAIL_PASS` | Valor: A senha de app gerada (16 caracteres)

4. No arquivo `app/api/enviar-email/route.ts`, descomente a seção marcada como "OPÇÃO 2: NODEMAILER"

**Nota:** Nunca use a senha normal do Gmail, sempre use senha de app!

---

### Opção 3: SendGrid

**Vantagens:** Profissional, escalável, boas ferramentas de análise

**Passos:**

1. Instale o pacote:
   \`\`\`bash
   npm install @sendgrid/mail
   \`\`\`

2. Crie uma conta gratuita em: https://sendgrid.com

3. Adicione a variável de ambiente no Vercel:
   - Nome: `SENDGRID_API_KEY`
   - Valor: Sua chave API do SendGrid

4. No arquivo `app/api/enviar-email/route.ts`, descomente a seção marcada como "OPÇÃO 3: SENDGRID"

5. Verifique um email de remetente no SendGrid

---

## Como Adicionar Variáveis de Ambiente no Vercel

1. Acesse seu projeto no Vercel
2. Vá em Settings > Environment Variables
3. Adicione as variáveis necessárias
4. Faça um novo deploy para aplicar as mudanças

---

## Testando o Envio de Emails

Após configurar:

1. Acesse o site de cadastro
2. Faça um cadastro de teste
3. Verifique se o email chegou em formaturaurutai@gmail.com
4. Verifique a pasta de spam caso não encontre

---

## Solução de Problemas

**Email não está sendo enviado:**
- Verifique se as variáveis de ambiente estão corretas
- Verifique os logs do Vercel para ver erros
- Certifique-se de que descomentou apenas UMA das opções

**Gmail bloqueando:**
- Certifique-se de usar senha de app, não a senha normal
- Verifique se a autenticação em duas etapas está ativada no Gmail

**Resend/SendGrid não funcionando:**
- Verifique se o domínio/email está verificado
- Confirme que a API key está correta

---

## Formato do Email

O email enviado incluirá:
- Nome do cadastrado
- Tipo (Convidado ou Formando)
- Curso e Série (se for formando)
- Data e hora do cadastro

O email é formatado em HTML com as cores institucionais do IF Goiano.
\`\`\`



<AssistantMessageContentPart partEncoded="eyJ0eXBlIjoidGFzay13YWl0aW5nLXYxIiwiY3JlYXRlZEF0IjoxNzYwNDg1NjMwMjc3LCJmaW5pc2hlZEF0IjoxNzYwNDg1NjMwMjc3LCJpZCI6IjRrd09CUld2b1V6Q3FDZ0YiLCJsYXN0UGFydFNlbnRBdCI6MTc2MDQ4NTYzMDI3NywicGFydHMiOlt7InR5cGUiOiJ0b29sLWNhbGxzIn1dfQ==" />



<AssistantMessageContentPart partEncoded="eyJ0eXBlIjoidGFzay1tYW5hZ2UtdG9kb3MtdjEiLCJpZCI6IjFsNllaMnA1Yk9jRmV2MVciLCJ0YXNrTmFtZUFjdGl2ZSI6IkZpbmFsaXphbmRvIHByb2pldG8iLCJ0b29sQ2FsbElkIjoidG9vbHVfMDFCUHFVc253UW5zSlh3Mzh3cGcyMUpTIiwidGFza05hbWVDb21wbGV0ZSI6IlByb2pldG8gZmluYWxpemFkbyIsImNyZWF0ZWRBdCI6MTc2MDQ4NTYzMTMyNywiZmluaXNoZWRBdCI6bnVsbCwicGFydHMiOltdLCJsYXN0UGFydFNlbnRBdCI6bnVsbH0=" />
