import { NextResponse } from "next/server"

export async function POST(request: Request) {
  try {
    const cadastro = await request.json()

    /* 
    ============================================
    CONFIGURAÇÃO DE ENVIO DE EMAILS
    ============================================
    
    Para enviar emails reais para formaturaurutai@gmail.com, você tem 3 opções:
    
    OPÇÃO 1: Usar Resend (Recomendado - Mais fácil)
    ------------------------------------------------
    1. Instale: npm install resend
    2. Crie conta em: https://resend.com
    3. Adicione variável de ambiente: RESEND_API_KEY
    4. Descomente o código abaixo marcado como "RESEND"
    
    OPÇÃO 2: Usar Nodemailer com Gmail
    ------------------------------------------------
    1. Instale: npm install nodemailer
    2. Configure senha de app do Gmail:
       - Vá em: https://myaccount.google.com/apppasswords
       - Crie uma senha de app
    3. Adicione variáveis de ambiente:
       - EMAIL_USER=formaturaurutai@gmail.com
       - EMAIL_PASS=sua_senha_de_app
    4. Descomente o código abaixo marcado como "NODEMAILER"
    
    OPÇÃO 3: Usar SendGrid
    ------------------------------------------------
    1. Instale: npm install @sendgrid/mail
    2. Crie conta em: https://sendgrid.com
    3. Adicione variável de ambiente: SENDGRID_API_KEY
    4. Descomente o código abaixo marcado como "SENDGRID"
    */

    console.log("[v0] Novo cadastro recebido:", {
      nome: cadastro.nome,
      tipo: cadastro.isConvidado ? "Convidado" : "Formando",
      curso: cadastro.curso,
      serie: cadastro.serie,
      dataHora: new Date(cadastro.dataHora).toLocaleString("pt-BR"),
    })

    // ============================================
    // OPÇÃO 1: RESEND (Descomente para usar)
    // ============================================
    /*
    const { Resend } = require('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    
    await resend.emails.send({
      from: 'formatura@seudominio.com', // Precisa ser um domínio verificado
      to: 'formaturaurutai@gmail.com',
      subject: `Novo Cadastro - ${cadastro.isConvidado ? 'Convidado' : 'Formando'} - ${cadastro.nome}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #2d5016; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
              .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 4px; }
              .label { font-weight: bold; color: #2d5016; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎓 Novo Cadastro - Formatura IF Goiano 2025</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Nome:</span> ${cadastro.nome}
                </div>
                <div class="info-row">
                  <span class="label">Tipo:</span> ${cadastro.isConvidado ? 'Convidado' : 'Formando'}
                </div>
                ${!cadastro.isConvidado ? `
                  <div class="info-row">
                    <span class="label">Curso:</span> ${getCursoNome(cadastro.curso)}
                  </div>
                  <div class="info-row">
                    <span class="label">Série:</span> ${cadastro.serie}
                  </div>
                ` : ''}
                <div class="info-row">
                  <span class="label">Data/Hora do Cadastro:</span> ${new Date(cadastro.dataHora).toLocaleString('pt-BR')}
                </div>
              </div>
            </div>
          </body>
        </html>
      `
    })
    */

    // ============================================
    // OPÇÃO 2: NODEMAILER (Descomente para usar)
    // ============================================
    /*
    const nodemailer = require('nodemailer')
    
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // formaturaurutai@gmail.com
        pass: process.env.EMAIL_PASS  // senha de app do Gmail
      }
    })
    
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: 'formaturaurutai@gmail.com',
      subject: `Novo Cadastro - ${cadastro.isConvidado ? 'Convidado' : 'Formando'} - ${cadastro.nome}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #2d5016; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
              .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 4px; }
              .label { font-weight: bold; color: #2d5016; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎓 Novo Cadastro - Formatura IF Goiano 2025</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Nome:</span> ${cadastro.nome}
                </div>
                <div class="info-row">
                  <span class="label">Tipo:</span> ${cadastro.isConvidado ? 'Convidado' : 'Formando'}
                </div>
                ${!cadastro.isConvidado ? `
                  <div class="info-row">
                    <span class="label">Curso:</span> ${getCursoNome(cadastro.curso)}
                  </div>
                  <div class="info-row">
                    <span class="label">Série:</span> ${cadastro.serie}
                  </div>
                ` : ''}
                <div class="info-row">
                  <span class="label">Data/Hora do Cadastro:</span> ${new Date(cadastro.dataHora).toLocaleString('pt-BR')}
                </div>
              </div>
            </div>
          </body>
        </html>
      `
    })
    */

    // ============================================
    // OPÇÃO 3: SENDGRID (Descomente para usar)
    // ============================================
    /*
    const sgMail = require('@sendgrid/mail')
    sgMail.setApiKey(process.env.SENDGRID_API_KEY)
    
    await sgMail.send({
      to: 'formaturaurutai@gmail.com',
      from: 'formatura@seudominio.com', // Precisa ser um email verificado no SendGrid
      subject: `Novo Cadastro - ${cadastro.isConvidado ? 'Convidado' : 'Formando'} - ${cadastro.nome}`,
      html: `
        <!DOCTYPE html>
        <html>
          <head>
            <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
              .container { max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: #2d5016; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
              .content { background: #f9f9f9; padding: 20px; border: 1px solid #ddd; border-radius: 0 0 8px 8px; }
              .info-row { margin: 10px 0; padding: 10px; background: white; border-radius: 4px; }
              .label { font-weight: bold; color: #2d5016; }
            </style>
          </head>
          <body>
            <div class="container">
              <div class="header">
                <h1>🎓 Novo Cadastro - Formatura IF Goiano 2025</h1>
              </div>
              <div class="content">
                <div class="info-row">
                  <span class="label">Nome:</span> ${cadastro.nome}
                </div>
                <div class="info-row">
                  <span class="label">Tipo:</span> ${cadastro.isConvidado ? 'Convidado' : 'Formando'}
                </div>
                ${!cadastro.isConvidado ? `
                  <div class="info-row">
                    <span class="label">Curso:</span> ${getCursoNome(cadastro.curso)}
                  </div>
                  <div class="info-row">
                    <span class="label">Série:</span> ${cadastro.serie}
                  </div>
                ` : ''}
                <div class="info-row">
                  <span class="label">Data/Hora do Cadastro:</span> ${new Date(cadastro.dataHora).toLocaleString('pt-BR')}
                </div>
              </div>
            </div>
          </body>
        </html>
      `
    })
    */

    return NextResponse.json({
      success: true,
      message: "Cadastro registrado. Configure o envio de emails para notificações automáticas.",
    })
  } catch (error) {
    console.error("[v0] Erro ao processar cadastro:", error)
    return NextResponse.json({ error: "Erro ao processar cadastro" }, { status: 500 })
  }
}

// Helper function para formatar nome do curso
function getCursoNome(curso: string | null): string {
  if (!curso) return "-"
  const cursos: Record<string, string> = {
    agropecuaria: "Agropecuária",
    informatica: "Informática",
    biotecnologia: "Biotecnologia",
  }
  return cursos[curso] || curso
}
