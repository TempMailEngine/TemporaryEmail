/**
 * TempMail Pro - Email Temporário (SPA Simulação Frontend)
 * 
 * Aplicação completa de email temporário com simulação frontend.
 * Todas as funcionalidades são simuladas sem backend real.
 * 
 * @author TempMail Pro
 * @version 1.0.0
 */

// ============================================
// CONFIGURAÇÕES
// ============================================

const CONFIG = {
  // Tempo do timer em minutos
  TIMER_MINUTES: 10,
  
  // Delay de loading para geração de email (ms)
  GENERATE_LOADING_DELAY: 1500,
  
  // Delay de loading para atualização da inbox (ms)
  INBOX_LOADING_DELAY: 2000,
  
  // Delay para simular recebimento de novo email (ms)
  NEW_EMAIL_DELAY: 3000,
  
  // Domínios disponíveis para geração de email
  DOMAINS: ['maildrop.cc', 'temp-mail.io', 'guerrillamail.com', 'mailinator.com', '10minutemail.com', 'sharklasers.com', 'spam4.me', 'grr.la', 'mailnesia.com', 'tempmailo.com'],
  
  // Prefixos para geração de email
  PREFIXES: ['user', 'temp', 'email', 'dev', 'test'],
  
  // Som de notificação (desabilitado por padrão)
  ENABLE_SOUND: false
};

// ============================================
// DADOS FAKE
// ============================================

const FAKE_SENDERS = [
  { name: "Netflix", email: "info@netflix.com", color: "#e50914" },
  { name: "GitHub", email: "noreply@github.com", color: "#58a6ff" },
  { name: "Amazon", email: "shipping@amazon.com", color: "#ff9900" },
  { name: "Spotify", email: "no-reply@spotify.com", color: "#1db954" },
  { name: "Twitter", email: "info@twitter.com", color: "#1da1f2" },
  { name: "Google", email: "security@google.com", color: "#4285f4" },
  { name: "Steam", email: "noreply@steampowered.com", color: "#66c0f4" },
  { name: "Discord", email: "noreply@discord.com", color: "#5865f2" },
  { name: "LinkedIn", email: "messages@linkedin.com", color: "#0a66c2" },
  { name: "Adobe", email: "noreply@adobe.com", color: "#ff0000" }
];

const FAKE_SUBJECTS = [
  "Confirme seu endereço de email",
  "Seu código de verificação: {code}",
  "Bem-vindo! Complete seu cadastro",
  "Alerta de segurança - Novo login detectado",
  "Sua assinatura foi renovada com sucesso",
  "Você tem uma nova mensagem de {sender}",
  "Recuperação de senha - Instruções",
  "🔥 Oferta exclusiva por tempo limitado!",
  "Seu pedido #{order} foi enviado",
  "Convite para colaborar em um projeto",
  "Seu relatório mensal está disponível",
  "Atualização importante sobre sua conta",
  "Parabéns! Você ganhou um prêmio",
  "Confirmação de compra - Recibo #{order}",
  "Novo dispositivo acessou sua conta"
];

const FAKE_BODIES = [
  // 0 - Confirmação de email
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">✉️ Confirme seu Email</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Olá! Obrigado por se registrar. Para completar seu cadastro, clique no botão abaixo:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="#" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;">Confirmar Meu Email</a>
      </div>
      <p style="color: #a6adc8; font-size: 14px; text-align: center;">Este link expira em 24 horas. Se você não criou uma conta, ignore este email.</p>
    </div>
  </div>`,
  
  // 1 - Código de verificação
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">🔐 Código de Verificação</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Use o código abaixo para completar sua verificação de segurança:</p>
      <div style="background: #313244; padding: 24px; border-radius: 12px; text-align: center; margin: 24px 0;">
        <span style="font-size: 36px; letter-spacing: 12px; font-weight: bold; color: #f5c2e7; font-family: monospace;">{code}</span>
      </div>
      <p style="color: #a6adc8; font-size: 14px;">⚠️ Não compartilhe este código com ninguém. Ele expira em 10 minutos.</p>
    </div>
  </div>`,
  
  // 2 - Bem-vindo
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">🎉 Bem-vindo!</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Estamos felizes em tê-lo conosco! Complete seu perfil para aproveitar todos os recursos:</p>
      <ul style="color: #cdd6f4; font-size: 15px; line-height: 2; margin: 20px 0;">
        <li>📸 Adicione uma foto de perfil</li>
        <li>⚙️ Configure suas preferências</li>
        <li>🔗 Conecte suas redes sociais</li>
        <li>📧 Verifique seu endereço de email</li>
      </ul>
      <div style="text-align: center; margin: 24px 0;">
        <a href="#" style="background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); color: #1e1e2e; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;">Completar Meu Perfil</a>
      </div>
    </div>
  </div>`,
  
  // 3 - Alerta de segurança
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">⚠️ Alerta de Segurança</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <div style="background: #45271d; border-left: 4px solid #fee140; padding: 16px; border-radius: 8px; margin-bottom: 20px;">
        <p style="color: #fee140; margin: 0; font-weight: bold;">Novo login detectado na sua conta</p>
      </div>
      <p style="color: #cdd6f4; font-size: 15px; line-height: 1.6;"><strong>Detalhes do acesso:</strong></p>
      <table style="width: 100%; color: #cdd6f4; font-size: 14px; margin: 16px 0;">
        <tr><td style="padding: 8px 0; color: #a6adc8;">Dispositivo:</td><td>Chrome no Windows</td></tr>
        <tr><td style="padding: 8px 0; color: #a6adc8;">Localização:</td><td>São Paulo, Brasil</td></tr>
        <tr><td style="padding: 8px 0; color: #a6adc8;">Data/Hora:</td><td>{datetime}</td></tr>
        <tr><td style="padding: 8px 0; color: #a6adc8;">IP:</td><td>192.168.1.{random}</td></tr>
      </table>
      <p style="color: #a6adc8; font-size: 14px;">Se foi você que acessou, pode ignorar este email. Caso contrário, altere sua senha imediatamente.</p>
    </div>
  </div>`,
  
  // 4 - Assinatura renovada
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: #1e1e2e; margin: 0; font-size: 28px;">💳 Assinatura Renovada</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Sua assinatura foi renovada automaticamente. Confira os detalhes:</p>
      <div style="background: #313244; padding: 20px; border-radius: 12px; margin: 20px 0;">
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Plano:</strong> Premium Mensal</p>
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Valor:</strong> R$ 19,90</p>
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Próxima cobrança:</strong> {nextmonth}</p>
      </div>
      <p style="color: #a6adc8; font-size: 14px;">Para cancelar ou alterar seu plano, acesse as configurações da sua conta.</p>
    </div>
  </div>`,
  
  // 5 - Nova mensagem
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">💬 Nova Mensagem</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px;">Você recebeu uma nova mensagem de <strong style="color: #cdd6f4;">{sender}</strong>:</p>
      <div style="background: #313244; padding: 20px; border-radius: 12px; margin: 20px 0; border-left: 4px solid #667eea;">
        <p style="color: #cdd6f4; font-size: 15px; line-height: 1.6; margin: 0;">"Olá! Tudo bem? Estou entrando em contato para discutir uma oportunidade interessante. Quando você tiver um momento, podemos conversar?"</p>
      </div>
      <div style="text-align: center;">
        <a href="#" style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">Responder Mensagem</a>
      </div>
    </div>
  </div>`,
  
  // 6 - Recuperação de senha
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: #1e1e2e; margin: 0; font-size: 28px;">🔑 Recuperação de Senha</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Recebemos uma solicitação para redefinir sua senha. Clique no botão abaixo para criar uma nova senha:</p>
      <div style="text-align: center; margin: 30px 0;">
        <a href="#" style="background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%); color: #1e1e2e; padding: 14px 32px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;">Redefinir Minha Senha</a>
      </div>
      <p style="color: #a6adc8; font-size: 14px; text-align: center;">Se você não solicitou esta alteração, sua conta está segura e nenhuma ação é necessária.</p>
    </div>
  </div>`,
  
  // 7 - Oferta exclusiva
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #f5576c 0%, #ff6b6b 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">🔥 Oferta Exclusiva!</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Apenas hoje! Aproveite <strong style="color: #f5576c;">50% de desconto</strong> em todos os planos premium:</p>
      <div style="background: linear-gradient(135deg, #f5576c22, #ff6b6b22); border: 2px dashed #f5576c; padding: 24px; border-radius: 12px; text-align: center; margin: 24px 0;">
        <p style="color: #f5576c; font-size: 14px; margin: 0 0 8px 0;">Use o cupom:</p>
        <p style="color: #f5c2e7; font-size: 28px; font-weight: bold; letter-spacing: 4px; margin: 0;">TEMPMAIL50</p>
      </div>
      <p style="color: #a6adc8; font-size: 14px; text-align: center;">⏰ Oferta válida por apenas 24 horas!</p>
    </div>
  </div>`,
  
  // 8 - Pedido enviado
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">📦 Pedido Enviado!</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;">Ótimas notícias! Seu pedido <strong style="color: #38ef7d;">#{order}</strong> foi enviado e está a caminho:</p>
      <div style="background: #313244; padding: 20px; border-radius: 12px; margin: 20px 0;">
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Produto:</strong> {product}</p>
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Rastreamento:</strong> BR{tracking}</p>
        <p style="color: #cdd6f4; margin: 8px 0;"><strong>Previsão de entrega:</strong> {deliverydate}</p>
      </div>
      <div style="text-align: center;">
        <a href="#" style="background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%); color: #1e1e2e; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">Rastrear Pedido</a>
      </div>
    </div>
  </div>`,
  
  // 9 - Convite para colaborar
  `<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #5865f2 0%, #7289da 100%); padding: 30px; text-align: center; border-radius: 12px 12px 0 0;">
      <h1 style="color: white; margin: 0; font-size: 28px;">🤝 Convite para Colaborar</h1>
    </div>
    <div style="background: #1e1e2e; padding: 30px; border-radius: 0 0 12px 12px;">
      <p style="color: #cdd6f4; font-size: 16px; line-height: 1.6;"><strong style="color: #cdd6f4;">{sender}</strong> convidou você para colaborar em um projeto:</p>
      <div style="background: #313244; padding: 20px; border-radius: 12px; margin: 20px 0;">
        <p style="color: #cdd6f4; font-size: 18px; font-weight: bold; margin: 0 0 8px 0;">📁 Projeto: {project}</p>
        <p style="color: #a6adc8; font-size: 14px; margin: 0;">Descrição: Um projeto colaborativo para desenvolver soluções inovadoras.</p>
      </div>
      <div style="text-align: center; margin: 24px 0;">
        <a href="#" style="background: linear-gradient(135deg, #5865f2 0%, #7289da 100%); color: white; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block; margin-right: 12px;">Aceitar Convite</a>
        <a href="#" style="background: #45475a; color: #cdd6f4; padding: 12px 28px; border-radius: 8px; text-decoration: none; font-weight: bold; display: inline-block;">Recusar</a>
      </div>
    </div>
  </div>`
];

// ============================================
// ESTADO DA APLICAÇÃO
// ============================================

const state = {
  currentEmail: null,
  timerInterval: null,
  timeRemaining: CONFIG.TIMER_MINUTES * 60,
  emails: [],
  emailIdCounter: 0,
  isLoading: false,
  isGenerating: false,
  modalOpen: false,
  toastTimeout: null,
  autoRefreshInterval: null,
  usedSubjects: new Set(),
  cooldownEndTime: null,
  inboxGenerated: false
};

// Flag para controlar se o ciclo de emails automáticos já foi iniciado
let autoEmailStarted = false;

// Flag para controlar se é a primeira vez que gera email (notificação de caixa compartilhada)
let firstEmailGenerated = false;

// Emails iniciais fixos para a inbox (sempre os mesmos ao recarregar)
const initialEmails = [
  // === VERIFICAÇÕES E CADASTROS ===
  {
    id: 1,
    sender: "Netflix",
    senderEmail: "info@netflix.com",
    senderColor: "#e50914",
    subject: "Confirme seu endereço de email",
    preview: "Olá, clique no botão abaixo para confirmar seu endereço de email e começar a assistir.",
    body: `<div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;"><div style="background:#e50914;padding:20px;text-align:center;"><h1 style="color:white;margin:0;">Netflix</h1></div><div style="padding:30px;"><h2>Bem-vindo à Netflix!</h2><p>Olá,</p><p>Estamos quase lá! Clique no botão abaixo para confirmar seu endereço de email e começar a assistir a milhares de filmes e séries.</p><a href="#" style="display:inline-block;background:#e50914;color:white;padding:15px 30px;text-decoration:none;border-radius:4px;font-weight:bold;margin:20px 0;">Confirmar Email</a><p style="color:#666;font-size:12px;">Este link expira em 24 horas. Se você não criou uma conta, ignore este email.</p></div></div>`,
    date: new Date(Date.now() - 60000),
    read: false,
    isNew: true
  },
  {
    id: 2,
    sender: "GitHub",
    senderEmail: "noreply@github.com",
    senderColor: "#58a6ff",
    subject: "[GitHub] Please verify your email address",
    preview: "Hey! Just a quick reminder to verify your email so you can start using GitHub.",
    body: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;padding:20px;"><h1>🐙 GitHub</h1><h2>Verify your email address</h2><p>Hey there!</p><p>Thanks for signing up for GitHub! Before you start exploring repositories and collaborating with developers around the world, we need you to verify your email address.</p><a href="#" style="display:inline-block;background:#2ea44f;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;font-weight:600;">Verify email address</a><p style="margin-top:20px;color:#586069;">Or copy and paste this code: <strong style="font-size:18px;letter-spacing:2px;">A8F2K9</strong></p><p style="color:#586069;font-size:12px;">If you didn't create this account, you can safely ignore this email.</p></div>`,
    date: new Date(Date.now() - 180000),
    read: false,
    isNew: true
  },
  {
    id: 3,
    sender: "Google",
    senderEmail: "noreply@google.com",
    senderColor: "#4285f4",
    subject: "Código de verificação do Google: 729481",
    preview: "Seu código de verificação do Google é 729481. Este código expira em 10 minutos.",
    body: `<div style="font-family:Roboto,Arial,sans-serif;padding:20px;"><img src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_272x92dp.png" alt="Google" style="height:30px;"><h2>Seu código de verificação</h2><p>Use o código abaixo para verificar sua conta Google:</p><div style="background:#f1f3f4;padding:20px;border-radius:8px;text-align:center;font-size:36px;letter-spacing:8px;font-weight:bold;margin:20px 0;">729481</div><p>Este código expira em 10 minutos.</p><p style="color:#5f6368;font-size:12px;">Se você não solicitou este código, ignore este email.</p></div>`,
    date: new Date(Date.now() - 300000),
    read: false,
    isNew: false
  },
  // === BETS E CASSINOS ===
  {
    id: 4,
    sender: "Bet365",
    senderEmail: "noreply@bet365.com",
    senderColor: "#00775a",
    subject: "🎁 Bônus de boas-vindas! Até R$500 em créditos de aposta",
    preview: "Parabéns! Você foi selecionado para receber um bônus exclusivo de boas-vindas.",
    body: `<div style="font-family:Arial,sans-serif;background:#1a1a1a;color:white;padding:20px;"><div style="background:#00775a;padding:15px;text-align:center;"><h1 style="margin:0;">bet365</h1></div><div style="padding:20px;"><h2>🎁 Bônus de Boas-Vindas!</h2><p>Parabéns! Você foi selecionado para receber um bônus exclusivo.</p><div style="background:#333;padding:20px;border-radius:8px;text-align:center;margin:20px 0;"><h3 style="color:#ffdf00;margin:0;">Até R$500 em Créditos de Aposta</h3></div><p>Faça seu primeiro depósito e receba o bônus automaticamente!</p><a href="#" style="display:inline-block;background:#00775a;color:white;padding:12px 30px;text-decoration:none;border-radius:4px;font-weight:bold;">Resgatar Bônus</a><p style="font-size:11px;color:#999;margin-top:20px;">Apenas para maiores de 18 anos. Jogue com responsabilidade.</p></div></div>`,
    date: new Date(Date.now() - 420000),
    read: false,
    isNew: false
  },
  {
    id: 5,
    sender: "Blaze",
    senderEmail: "suporte@blaze.com",
    senderColor: "#ff4444",
    subject: "Seu código de verificação: BLZ-84729",
    preview: "Use o código BLZ-84729 para completar seu cadastro na Blaze.",
    body: `<div style="font-family:Arial,sans-serif;background:#0f1923;color:white;padding:20px;"><h1 style="color:#ff4444;">🔥 BLAZE</h1><h2>Verificação de Conta</h2><p>Use o código abaixo para completar seu cadastro:</p><div style="background:#1a2a3a;padding:20px;border-radius:8px;text-align:center;font-size:28px;letter-spacing:4px;color:#ff4444;font-weight:bold;">BLZ-84729</div><p style="color:#8899aa;">Este código expira em 15 minutos.</p></div>`,
    date: new Date(Date.now() - 600000),
    read: true,
    isNew: false
  },
  {
    id: 6,
    sender: "Stake",
    senderEmail: "noreply@stake.com",
    senderColor: "#00e701",
    subject: "Welcome to Stake! 🎰 Complete your registration",
    preview: "Your Stake account is almost ready. Verify your email to claim your welcome bonus.",
    body: `<div style="font-family:Arial,sans-serif;background:#1a2c38;color:white;padding:20px;"><h1 style="color:#00e701;">Stake.com</h1><h2>Welcome to Stake!</h2><p>Your account is almost ready. Verify your email to claim your welcome bonus of up to $1000!</p><a href="#" style="display:inline-block;background:#00e701;color:#1a2c38;padding:14px 28px;text-decoration:none;border-radius:4px;font-weight:bold;">Verify & Claim Bonus</a><p style="color:#556677;font-size:12px;">18+ only. Terms and conditions apply.</p></div>`,
    date: new Date(Date.now() - 900000),
    read: true,
    isNew: false
  },
  // === STREAMING E FILMES ===
  {
    id: 7,
    sender: "Globoplay",
    senderEmail: "noreply@globoplay.com.br",
    senderColor: "#c41414",
    subject: "Ative sua conta Globoplay e assista ao vivo!",
    preview: "Sua conta foi criada. Ative agora e assista a novelas, séries e jornais ao vivo.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;"><div style="background:#c41414;padding:15px;text-align:center;"><h1 style="color:white;margin:0;">Globoplay</h1></div><div style="padding:20px;"><h2>Ative sua conta</h2><p>Sua conta foi criada com sucesso! Ative agora para assistir:</p><ul><li>Novelas ao vivo</li><li>Séries exclusivas</li><li>Jornal Nacional</li><li>BBB 24 ao vivo</li><li>Filmes e documentários</ul><a href="#" style="display:inline-block;background:#c41414;color:white;padding:12px 24px;text-decoration:none;border-radius:4px;">Ativar Conta</a></div></div>`,
    date: new Date(Date.now() - 1200000),
    read: true,
    isNew: false
  },
  {
    id: 8,
    sender: "Spotify",
    senderEmail: "no-reply@spotify.com",
    senderColor: "#1db954",
    subject: "Confirme seu email para o Spotify Premium",
    preview: "Falta pouco! Confirme seu email e aproveite milhões de músicas sem anúncios.",
    body: `<div style="font-family:Circular,Helvetica,Arial,sans-serif;padding:20px;background:#191414;color:white;"><h1 style="color:#1db954;">♪ Spotify</h1><h2>Confirme seu email</h2><p>Falta pouco para aproveitar o Spotify Premium!</p><p>Confirme seu email para desbloquear:</p><ul><li>Música sem anúncios</li><li>Download para ouvir offline</li><li>Qualidade de áudio extrema</li></ul><a href="#" style="display:inline-block;background:#1db954;color:black;padding:14px 32px;text-decoration:none;border-radius:500px;font-weight:bold;margin:20px 0;">Confirmar Email</a></div>`,
    date: new Date(Date.now() - 1800000),
    read: true,
    isNew: false
  },
  // === E-COMMERCE E COMPRAS ===
  {
    id: 9,
    sender: "Amazon",
    senderEmail: "ship-confirm@amazon.com",
    senderColor: "#ff9900",
    subject: "Seu pedido #302-8471923-4829173 foi enviado! 📦",
    preview: "Boas notícias! Seu pedido foi enviado e chegará em 2-3 dias úteis.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;"><h1 style="color:#ff9900;">Amazon</h1><h2>📦 Seu pedido foi enviado!</h2><p><strong>Pedido:</strong> #302-8471923-4829173</p><p><strong>Previsão de entrega:</strong> 2-3 dias úteis</p><p><strong>Transportadora:</strong> Correios - PAC</p><p><strong>Código de rastreio:</strong> BR123456789BR</p><a href="#" style="display:inline-block;background:#ff9900;color:#111;padding:12px 24px;text-decoration:none;border-radius:8px;font-weight:bold;">Rastrear Pedido</a></div>`,
    date: new Date(Date.now() - 2400000),
    read: true,
    isNew: false
  },
  {
    id: 10,
    sender: "Mercado Livre",
    senderEmail: "compras@mercadolivre.com.br",
    senderColor: "#3483fa",
    subject: "Sua compra foi confirmada! 🛒",
    preview: "O vendedor confirmou seu pagamento. Acompanhe a entrega do seu produto.",
    body: `<div style="font-family:ProximaNova,Arial,sans-serif;padding:20px;"><h1 style="color:#3483fa;">Mercado Livre</h1><h2>✅ Compra Confirmada!</h2><p>Ótima notícia! O vendedor confirmou seu pagamento.</p><p><strong>Produto:</strong> Fone de Ouvido Bluetooth JBL Tune 510BT</p><p><strong>Entrega estimada:</strong> até 15 de abril</p><a href="#" style="display:inline-block;background:#3483fa;color:white;padding:12px 24px;text-decoration:none;border-radius:6px;">Acompanhar Entrega</a></div>`,
    date: new Date(Date.now() - 3600000),
    read: true,
    isNew: false
  },
  {
    id: 11,
    sender: "Shein",
    senderEmail: "service@shein.com",
    senderColor: "#ff4040",
    subject: "🔥 Flash Sale! Até 80% OFF + Frete Grátis",
    preview: "Não perca! As melhores ofertas da SHEIN estão acabando. Aproveite agora!",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;background:#000;color:white;"><h1 style="color:#ff4040;">SHEIN</h1><h2>🔥 FLASH SALE</h2><div style="background:#ff4040;padding:20px;border-radius:8px;text-align:center;margin:20px 0;"><h1 style="margin:0;font-size:48px;">ATÉ 80% OFF</h1><p style="margin:5px 0 0 0;">+ FRETE GRÁTIS</p></div><p>Corra! As melhores ofertas estão acabando!</p><a href="#" style="display:inline-block;background:#ff4040;color:white;padding:14px 32px;text-decoration:none;border-radius:4px;font-weight:bold;">Comprar Agora</a></div>`,
    date: new Date(Date.now() - 5400000),
    read: true,
    isNew: false
  },
  // === BANCOS E FINTECHS ===
  {
    id: 12,
    sender: "Nubank",
    senderEmail: "comunicados@nubank.com.br",
    senderColor: "#820ad1",
    subject: "Seu Nubank foi aprovado! 💜",
    preview: "Boas notícias! Sua conta Nubank foi aprovada. Veja seu limite disponível.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;background:#820ad1;color:white;"><h1>Nubank</h1><h2>💜 Sua conta foi aprovada!</h2><p>Boas notícias! Sua conta Nubank foi aprovada.</p><div style="background:rgba(255,255,255,0.1);padding:20px;border-radius:8px;margin:20px 0;"><p style="margin:0;">Seu limite disponível:</p><h2 style="margin:10px 0 0 0;">R$ 2.500,00</h2></div><p>Baixe o app e comece a usar seu cartão agora!</p></div>`,
    date: new Date(Date.now() - 7200000),
    read: true,
    isNew: false
  },
  {
    id: 13,
    sender: "PicPay",
    senderEmail: "noreply@picpay.com",
    senderColor: "#21c25e",
    subject: "Código de verificação PicPay: 482910",
    preview: "Use o código 482910 para confirmar seu número de telefone no PicPay.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;"><h1 style="color:#21c25e;">PicPay</h1><h2>Código de Verificação</h2><p>Use o código abaixo para confirmar seu telefone:</p><div style="background:#f5f5f5;padding:20px;border-radius:8px;text-align:center;font-size:32px;letter-spacing:6px;font-weight:bold;">482910</div><p style="color:#666;">Este código expira em 5 minutos.</p></div>`,
    date: new Date(Date.now() - 9000000),
    read: true,
    isNew: false
  },
  // === GAMES ===
  {
    id: 14,
    sender: "Steam",
    senderEmail: "noreply@steampowered.com",
    senderColor: "#66c0f4",
    subject: "Steam Guard: Código de acesso - K7X9M2",
    preview: "Alguém está tentando acessar sua conta Steam. Se for você, use o código abaixo.",
    body: `<div style="font-family:Motiva Sans,Arial,sans-serif;padding:20px;background:#1b2838;color:white;"><h1 style="color:#66c0f4;">Steam</h1><h2>🔐 Steam Guard</h2><p>Alguém está tentando acessar sua conta Steam. Se for você, use o código:</p><div style="background:#171a21;padding:20px;border-radius:4px;text-align:center;font-size:28px;letter-spacing:6px;color:#66c0f4;font-weight:bold;">K7X9M2</div><p style="color:#8f98a0;">Se não foi você, altere sua senha imediatamente.</p></div>`,
    date: new Date(Date.now() - 10800000),
    read: true,
    isNew: false
  },
  {
    id: 15,
    sender: "Epic Games",
    senderEmail: "noreply@epicgames.com",
    senderColor: "#0078f2",
    subject: "🎮 Free Game Alert! Claim your free game now",
    preview: "Your weekly free game is ready! Claim it before it's gone.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;background:#202020;color:white;"><h1 style="color:#0078f2;">Epic Games</h1><h2>🎮 Free Game Available!</h2><p>Your weekly free game is ready to claim:</p><div style="background:#333;padding:20px;border-radius:8px;margin:20px 0;"><h3>Red Dead Redemption 2</h3><p style="color:#ccc;">Normally R$239,90 - NOW FREE!</p></div><a href="#" style="display:inline-block;background:#0078f2;color:white;padding:12px 24px;text-decoration:none;border-radius:4px;">Claim Now</a><p style="color:#888;font-size:12px;">Offer expires in 5 days.</p></div>`,
    date: new Date(Date.now() - 14400000),
    read: true,
    isNew: false
  },
  // === REDES SOCIAIS ===
  {
    id: 16,
    sender: "Instagram",
    senderEmail: "noreply@instagram.com",
    senderColor: "#e1306c",
    subject: "Código de confirmação do Instagram: 928471",
    preview: "Use o código 928471 para confirmar sua conta do Instagram.",
    body: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;padding:20px;"><h1 style="background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888);-webkit-background-clip:text;-webkit-text-fill-color:transparent;font-size:32px;">Instagram</h1><h2>Código de Confirmação</h2><div style="background:#fafafa;padding:20px;border-radius:8px;text-align:center;font-size:32px;letter-spacing:6px;font-weight:bold;">928471</div><p style="color:#8e8e8e;">Não compartilhe este código com ninguém.</p></div>`,
    date: new Date(Date.now() - 18000000),
    read: true,
    isNew: false
  },
  {
    id: 17,
    sender: "Discord",
    senderEmail: "noreply@discord.com",
    senderColor: "#5865f2",
    subject: "Verify Your Discord Email Address",
    preview: "Hey! Please verify your email to unlock all Discord features.",
    body: `<div style="font-family:Whitney,Helvetica,Arial,sans-serif;padding:20px;background:#36393f;color:white;"><h1 style="color:#5865f2;">Discord</h1><h2>Verify Your Email</h2><p>Hey! Please verify your email to unlock all features:</p><ul><li>Send messages in verified servers</li><li>Add friends</li><li>Join voice channels</li></ul><a href="#" style="display:inline-block;background:#5865f2;color:white;padding:12px 24px;text-decoration:none;border-radius:4px;font-weight:bold;">Verify Email</a></div>`,
    date: new Date(Date.now() - 21600000),
    read: true,
    isNew: false
  },
  // === DELIVERY ===
  {
    id: 18,
    sender: "iFood",
    senderEmail: "contato@ifood.com.br",
    senderColor: "#ea1d2c",
    subject: "🍔 Cupom de R$15 OFF no seu primeiro pedido!",
    preview: "Bem-vindo ao iFood! Use o cupom PRIMEIRAPEDIDO e ganhe R$15 de desconto.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;"><h1 style="color:#ea1d2c;">iFood</h1><h2>🍔 Bem-vindo ao iFood!</h2><p>Use o cupom abaixo no seu primeiro pedido:</p><div style="background:#fff3f3;padding:20px;border-radius:8px;text-align:center;border:2px dashed #ea1d2c;"><h2 style="color:#ea1d2c;margin:0;">PRIMEIRAPEDIDO</h2><p style="margin:5px 0 0 0;">R$15 de desconto</p></div><p style="color:#666;font-size:12px;">Válido por 7 dias. Pedido mínimo: R$30.</p></div>`,
    date: new Date(Date.now() - 25200000),
    read: true,
    isNew: false
  },
  // === VIAGENS ===
  {
    id: 19,
    sender: "Decolar",
    senderEmail: "noreply@decolar.com",
    senderColor: "#0071a0",
    subject: "✈️ Ofertas imperdíveis! Passagens a partir de R$299",
    preview: "Confira as melhores ofertas de passagens aéreas para destinos incríveis.",
    body: `<div style="font-family:Arial,sans-serif;padding:20px;"><h1 style="color:#0071a0;">Decolar</h1><h2>✈️ Ofertas Imperdíveis!</h2><div style="background:#f0f8ff;padding:20px;border-radius:8px;margin:20px 0;"><h3>São Paulo → Nordeste</h3><p style="font-size:24px;color:#0071a0;font-weight:bold;">A partir de R$299</p></div><div style="background:#f0f8ff;padding:20px;border-radius:8px;margin:10px 0;"><h3>Rio → Europa</h3><p style="font-size:24px;color:#0071a0;font-weight:bold;">A partir de R$2.499</p></div><a href="#" style="display:inline-block;background:#0071a0;color:white;padding:12px 24px;text-decoration:none;border-radius:4px;">Ver Todas as Ofertas</a></div>`,
    date: new Date(Date.now() - 28800000),
    read: true,
    isNew: false
  },
  // === SEGURANÇA ===
  {
    id: 20,
    sender: "Apple",
    senderEmail: "noreply@apple.com",
    senderColor: "#555555",
    subject: "Seu ID Apple foi usado para fazer login",
    preview: "Seu ID Apple foi usado para fazer login em um novo dispositivo. Se foi você, ignore.",
    body: `<div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;padding:20px;"><h1>Apple ID</h1><h2>🔔 Alerta de Segurança</h2><p>Seu ID Apple foi usado para fazer login em um novo dispositivo:</p><div style="background:#f5f5f7;padding:20px;border-radius:12px;margin:20px 0;"><p><strong>Dispositivo:</strong> Windows PC</p><p><strong>Localização:</strong> São Paulo, Brasil</p><p><strong>Data:</strong> Hoje, 14:32</p></div><p>Se foi você, ignore este email. Caso contrário, <a href="#">altere sua senha</a>.</p></div>`,
    date: new Date(Date.now() - 32400000),
    read: true,
    isNew: false
  }
];

// ============================================
// ELEMENTOS DO DOM
// ============================================

const DOM = {
  // Email Generator
  emailDisplay: document.getElementById('emailDisplay'),
  skeletonEmail: document.getElementById('skeletonEmail'),
  emailInfo: document.getElementById('emailInfo'),
  generatedEmail: document.getElementById('generatedEmail'),
  copyBtn: document.getElementById('copyBtn'),
  expiryTime: document.getElementById('expiryTime'),
  generateBtn: document.getElementById('generateBtn'),
  refreshBtn: document.getElementById('refreshBtn'),
  copyToast: document.getElementById('copyToast'),
  
  // Inbox
  emailCount: document.getElementById('emailCount'),
  skeletonInbox: document.getElementById('skeletonInbox'),
  emptyState: document.getElementById('emptyState'),
  emailList: document.getElementById('emailList'),
  inboxEmpty: document.getElementById('inbox-empty'),
  
  // Modal
  emailModal: document.getElementById('emailModal'),
  modalAvatar: document.getElementById('modalAvatar'),
  modalSender: document.getElementById('modalSender'),
  modalSenderEmail: document.getElementById('modalSenderEmail'),
  modalClose: document.getElementById('modalClose'),
  modalSubject: document.getElementById('modalSubject'),
  modalDate: document.getElementById('modalDate'),
  modalBody: document.getElementById('modalBody'),
  
  // Mobile Menu
  mobileMenuBtn: document.getElementById('mobileMenuBtn'),
  mobileMenu: document.getElementById('mobileMenu')
};

// ============================================
// UTILITÁRIOS
// ============================================

/**
 * Gera um número aleatório entre min e max
 */
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Seleciona um item aleatório de um array
 */
function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

/**
 * Gera uma string aleatória de comprimento variável
 */
function randomString(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

/**
 * Gera um código numérico aleatório
 */
function randomCode(length = 6) {
  let code = '';
  for (let i = 0; i < length; i++) {
    code += Math.floor(Math.random() * 10);
  }
  return code;
}

/**
 * Delay assíncrono para simular carregamento
 */
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Formata segundos no formato MM:SS
 */
function formatTime(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

/**
 * Retorna tempo relativo (ex: "há 2 min")
 */
function relativeTime(date) {
  const now = new Date();
  const diffMs = now - date;
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHours = Math.floor(diffMin / 60);
  
  if (diffSec < 60) return 'Agora mesmo';
  if (diffMin < 60) return `há ${diffMin} min`;
  if (diffHours < 24) return `há ${diffHours}h`;
  return date.toLocaleDateString('pt-BR');
}

/**
 * Formata data/hora para exibição
 */
function formatDateTime(date) {
  return date.toLocaleString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
}

/**
 * Retorna a primeira letra de uma string
 */
function getInitial(name) {
  return name.charAt(0).toUpperCase();
}

/**
 * Substitui placeholders em uma string
 */
function replacePlaceholders(str, replacements) {
  let result = str;
  for (const [key, value] of Object.entries(replacements)) {
    result = result.replace(new RegExp(`\\{${key}\\}`, 'g'), value);
  }
  return result;
}

// ============================================
// GERADOR DE EMAIL
// ============================================

/**
 * Gera um email aleatório com formato variado
 */
function generateRandomEmail() {
  const pattern = randomInt(1, 4);
  const domain = randomItem(CONFIG.DOMAINS);
  
  let localPart;
  
  switch (pattern) {
    case 1:
      // user837@maildrop.cc
      localPart = 'user' + randomInt(100, 999);
      break;
    case 2:
      // temp_xk9m@guerrillamail.com
      localPart = 'temp_' + randomString(4);
      break;
    case 3:
      // dev_k4rtz@spam4.me
      localPart = randomItem(['dev', 'test', 'email']) + '_' + randomString(4);
      break;
    case 4:
      // email42@mailinator.com
      localPart = 'email' + randomInt(10, 99);
      break;
    default:
      localPart = randomString(6);
  }
  
  return `${localPart}@${domain}`;
}

/**
 * Gera um email fake completo com todos os campos
 */
function generateFakeEmail() {
  const sender = randomItem(FAKE_SENDERS);
  let subject = randomItem(FAKE_SUBJECTS);
  
  // Evita assuntos repetidos
  if (state.usedSubjects.size >= FAKE_SUBJECTS.length) {
    state.usedSubjects.clear();
  }
  while (state.usedSubjects.has(subject)) {
    subject = randomItem(FAKE_SUBJECTS);
  }
  state.usedSubjects.add(subject);
  
  // Substitui placeholders no assunto
  const code = randomCode(6);
  const orderNum = randomInt(100000, 999999);
  subject = replacePlaceholders(subject, {
    code: code,
    sender: sender.name,
    order: orderNum
  });
  
  // Gera corpo do email com placeholders
  let body = randomItem(FAKE_BODIES);
  const now = new Date();
  const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, now.getDate());
  const deliveryDate = new Date(now.getTime() + randomInt(3, 10) * 24 * 60 * 60 * 1000);
  
  body = replacePlaceholders(body, {
    code: code,
    sender: sender.name,
    order: orderNum,
    datetime: formatDateTime(now),
    nextmonth: nextMonth.toLocaleDateString('pt-BR'),
    deliverydate: deliveryDate.toLocaleDateString('pt-BR'),
    product: randomItem(['Fone Bluetooth', 'Teclado Mecânico', 'Mouse Gamer', 'Monitor 27"', 'Webcam HD', 'Headset Pro']),
    project: randomItem(['Website Redesign', 'App Mobile', 'API Integration', 'Dashboard Analytics', 'E-commerce Platform']),
    tracking: randomInt(100000000, 999999999),
    random: randomInt(1, 254)
  });
  
  // Tempo relativo variado
  const minutesAgo = randomInt(0, 30);
  const emailDate = new Date(now.getTime() - minutesAgo * 60 * 1000);
  
  state.emailIdCounter++;
  
  return {
    id: state.emailIdCounter,
    sender: sender.name,
    senderEmail: sender.email,
    senderColor: sender.color,
    subject: subject,
    preview: subject.length > 50 ? subject.substring(0, 50) + '...' : subject,
    body: body,
    date: emailDate,
    read: false,
    isNew: false
  };
}

// ============================================
// GERENCIADOR DE TIMER
// ============================================

/**
 * Inicia o timer de contagem regressiva
 */
function startTimer() {
  // Limpa timer anterior se existir
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
  }
  
  state.timeRemaining = CONFIG.TIMER_MINUTES * 60;
  updateTimerDisplay();
  
  state.timerInterval = setInterval(() => {
    state.timeRemaining--;
    updateTimerDisplay();
    
    // Aviso quando faltam 2 minutos
    if (state.timeRemaining === 120) {
      showToast('⏰ Atenção: Email expira em 2 minutos!', 'warning');
    }
    
    // Aviso quando faltam 30 segundos
    if (state.timeRemaining === 30) {
      showToast('⚠️ Email expirando em 30 segundos!', 'error');
    }
    
    // Quando o timer chega a zero
    if (state.timeRemaining <= 0) {
      clearInterval(state.timerInterval);
      showToast('🔄 Email expirado! Gerando novo email...', 'info');
      // Gera um novo email automaticamente
      handleGenerateEmail();
    }
  }, 1000);
}

/**
 * Atualiza o display do timer no DOM
 */
function updateTimerDisplay() {
  if (DOM.expiryTime) {
    DOM.expiryTime.textContent = formatTime(state.timeRemaining);
    
    // Muda a cor quando está acabando
    if (state.timeRemaining <= 60) {
      DOM.expiryTime.style.color = '#f5576c';
    } else if (state.timeRemaining <= 180) {
      DOM.expiryTime.style.color = '#ff9900';
    } else {
      DOM.expiryTime.style.color = '';
    }
  }
}

/**
 * Para o timer
 */
function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

// ============================================
// GERENCIADOR DE INBOX
// ============================================

/**
 * Renderiza a lista de emails na inbox
 */
function renderInbox() {
  if (!DOM.emailList) return;
  
  // Limpa a lista atual
  DOM.emailList.innerHTML = '';
  
  // Atualiza o contador
  if (DOM.emailCount) {
    const unreadCount = state.emails.filter(e => !e.read).length;
    DOM.emailCount.textContent = `${state.emails.length} email${state.emails.length !== 1 ? 's' : ''}`;
  }
  
  // Mostra estado vazio se não há emails
  if (state.emails.length === 0) {
    if (DOM.emptyState) DOM.emptyState.style.display = 'block';
    if (DOM.skeletonInbox) DOM.skeletonInbox.style.display = 'none';
    return;
  }
  
  if (DOM.emptyState) DOM.emptyState.style.display = 'none';
  
  // Ordena emails por data (mais recente primeiro)
  const sortedEmails = [...state.emails].sort((a, b) => b.date - a.date);
  
  // Renderiza cada email
  sortedEmails.forEach((email, index) => {
    const emailEl = document.createElement('div');
    emailEl.className = `email-item ${!email.read ? 'unread' : ''} ${email.isNew ? 'new-email' : ''}`;
    emailEl.dataset.id = email.id;
    emailEl.style.animationDelay = `${index * 0.05}s`;
    
    emailEl.innerHTML = `
      <div class="email-avatar" style="background: ${email.senderColor || '#667eea'}">
        ${getInitial(email.sender)}
      </div>
      <div class="email-content">
        <div class="email-header">
          <span class="email-sender">${email.sender}</span>
          <span class="email-time">${relativeTime(email.date)}</span>
        </div>
        <div class="email-subject">${email.subject}</div>
        <div class="email-preview">${email.preview}</div>
      </div>
      ${!email.read ? '<div class="unread-dot"></div>' : ''}
      ${email.isNew ? '<span class="new-badge">NOVO</span>' : ''}
    `;
    
    // Event listener para abrir o email
    emailEl.addEventListener('click', () => openEmailModal(email.id));
    
    DOM.emailList.appendChild(emailEl);
  });
}

/**
 * Mostra o skeleton loader da inbox
 */
function showSkeletonInbox() {
  if (DOM.skeletonInbox) DOM.skeletonInbox.style.display = 'block';
  if (DOM.emptyState) DOM.emptyState.style.display = 'none';
  if (DOM.emailList) DOM.emailList.innerHTML = '';
}

/**
 * Esconde o skeleton loader
 */
function hideSkeletonInbox() {
  if (DOM.skeletonInbox) DOM.skeletonInbox.style.display = 'none';
}

// ============================================
// GERADOR DE INBOX ALEATÓRIO
// ============================================

// Remetentes adicionais para inbox aleatória
const INBOX_SENDERS = [
  { name: "Netflix", email: "info@netflix.com", color: "#e50914" },
  { name: "Spotify", email: "no-reply@spotify.com", color: "#1db954" },
  { name: "Amazon", email: "ship-confirm@amazon.com", color: "#ff9900" },
  { name: "Mercado Livre", email: "compras@mercadolivre.com.br", color: "#3483fa" },
  { name: "Apple", email: "noreply@apple.com", color: "#555555" },
  { name: "Google", email: "security@google.com", color: "#4285f4" },
  { name: "Microsoft", email: "account@microsoft.com", color: "#00a4ef" },
  { name: "Facebook", email: "noreply@facebook.com", color: "#1877f2" },
  { name: "Instagram", email: "noreply@instagram.com", color: "#c13584" },
  { name: "WhatsApp", email: "noreply@whatsapp.com", color: "#25d366" },
  { name: "TikTok", email: "noreply@tiktok.com", color: "#000000" },
  { name: "YouTube", email: "noreply@youtube.com", color: "#ff0000" },
  { name: "Twitter/X", email: "noreply@x.com", color: "#000000" },
  { name: "LinkedIn", email: "messages@linkedin.com", color: "#0a66c2" },
  { name: "GitHub", email: "noreply@github.com", color: "#58a6ff" },
  { name: "Disney+", email: "noreply@disneyplus.com", color: "#113ccf" },
  { name: "Globoplay", email: "noreply@globoplay.com.br", color: "#c41414" },
  { name: " Nubank", email: "seguranca@nubank.com.br", color: "#820ad1" },
  { name: "Itaú", email: "noreply@itau.com.br", color: "#ec7000" },
  { name: "Bradesco", email: "noreply@bradesco.com.br", color: "#fff200" },
  { name: "Correios", email: "sac@correios.com.br", color: "#004b87" },
  { name: "Shopee", email: "noreply@shopee.com.br", color: "#ee4d2d" },
  { name: "Magazine Luiza", email: "noreply@magazineluiza.com.br", color: "#ff4000" },
  { name: "Carrefour", email: "noreply@carrefour.com.br", color: "#004b40" },
  { name: "Americanas", email: "noreply@americanas.com.br", color: "#fff500" },
  { name: "AliExpress", email: "noreply@aliexpress.com", color: "#ff4747" },
  { name: "Shein", email: "service@shein.com", color: "#ff4040" },
  { name: "Steam", email: "noreply@steampowered.com", color: "#66c0f4" },
  { name: "Epic Games", email: "noreply@epicgames.com", color: "#ffffff" },
  { name: "Discord", email: "noreply@discord.com", color: "#5865f2" },
  { name: "Adobe", email: "noreply@adobe.com", color: "#ff0000" },
  { name: "Dropbox", email: "noreply@dropbox.com", color: "#0061ff" },
  { name: "Zoom", email: "noreply@zoom.us", color: "#2d8cff" },
  { name: "Uber", email: "noreply@uber.com", color: "#000000" },
  { name: "99 POP", email: "noreply@99app.com", color: "#ff9900" },
  { name: "iFood", email: "noreply@ifood.com.br", color: "#ea5010" },
  { name: "Rappi", email: "noreply@rappi.com", color: "#ff0055" },
  { name: "Magalu", email: "noreply@magalu.com", color: "#ff4000" }
];

// Assuntos variados para inbox aleatória
const INBOX_SUBJECTS = [
  "Confirme seu endereço de email",
  "Código de verificação: {code}",
  "Bem-vindo! Complete seu cadastro",
  "Alerta de segurança - Novo login detectado",
  "Sua assinatura foi renovada com sucesso",
  "Você tem uma nova mensagem",
  "Recuperação de senha - Instruções",
  "🔥 Oferta exclusiva por tempo limitado!",
  "Seu pedido #{order} foi enviado",
  "Confirmação de compra - Recibo #{order}",
  "Novo dispositivo acessou sua conta",
  "Atualização importante sobre sua conta",
  "Verificação de identidade necessária",
  "Confirmação de pagamento processado",
  "Seu código de segurança: {code}",
  "Alerta: atividade suspeita em sua conta",
  "Confirme seu email para continuar",
  "Código 2FA: {code}",
  "Seu acesso foi bloqueado por segurança",
  "Confirmação de email necessária",
  "Você solicitou alterações na conta",
  "Pedido #{order} entregue!",
  "Promoção exclusiva para você!",
  "Novo login na sua conta",
  "Verifique sua identidade",
  "Confirmação de cadastro realizada",
  "Seu código de confirmação: {code}",
  "Aviso de segurança importante",
  "Pagamento processado com sucesso"
];


/**
 * Gera uma caixa de entrada aleatória com emails diversos
 */
function generateRandomInbox() {
  const inboxCount = randomInt(15, 25);
  const emails = [];
  const now = new Date();
  
  for (let i = 0; i < inboxCount; i++) {
    const sender = randomItem(INBOX_SENDERS);
    let subject = randomItem(INBOX_SUBJECTS);
    
    // Gera código aleatório de 6 dígitos
    const code = randomCode(6);
    const orderNum = randomInt(100000, 999999);
    
    // Substitui placeholders
    subject = subject.replace('{code}', code).replace('{order}', orderNum);
    
    // Gera data aleatória (entre 5 minutos atrás e 3 horas atrás - mais recente para parecer ativa)
    const minutesAgo = randomInt(5, 180);
    const emailDate = new Date(now.getTime() - minutesAgo * 60 * 1000);
    
    // Gera um preview simples baseado no assunto
    const preview = subject.length > 50 ? subject.substring(0, 47) + '...' : subject;
    
    state.emailIdCounter++;
    
    emails.push({
      id: state.emailIdCounter,
      sender: sender.name,
      senderEmail: sender.email,
      senderColor: sender.color,
      subject: subject,
      preview: preview,
      body: `<div style="font-family:Arial,sans-serif;padding:20px;"><h2>${subject}</h2><p>${preview}</p></div>`,
      date: emailDate,
      read: Math.random() > 0.5,
      isNew: i < 3 // Primeiros 3 emails como "novos"
    });
  }
  
  return emails.sort((a, b) => b.date - a.date);
}

/**
 * Carrega a inbox com delay simulado
 */
async function loadInbox() {
  state.isLoading = true;
  showSkeletonInbox();
  
  // Desabilita botão de atualizar durante loading
  if (DOM.refreshBtn) {
    DOM.refreshBtn.disabled = true;
    DOM.refreshBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Carregando...';
  }
  
  // Delay artificial para simular carregamento
  await delay(CONFIG.INBOX_LOADING_DELAY);
  
  // Se é a primeira vez que a inbox está sendo gerada, cria emails aleatórios
  // Se não, mantém os emails atuais (apenas adiciona novos no refresh)
  if (!state.inboxGenerated) {
    state.emails = generateRandomInbox();
    state.inboxGenerated = true;
  } else {
    // Mantém a inbox atual, apenas adiciona novos emails (1-2 emails novos)
    const newEmailCount = randomInt(1, 2);
    for (let i = 0; i < newEmailCount; i++) {
      const newEmail = generateFakeEmail();
      newEmail.isNew = true;
      newEmail.date = new Date();
      state.emails.push(newEmail);
    }
  }
  
  hideSkeletonInbox();
  renderInbox();
  
  // Reabilita botão
  if (DOM.refreshBtn) {
    DOM.refreshBtn.disabled = false;
    DOM.refreshBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Atualizar';
  }
  
  state.isLoading = false;
}

/**
 * Atualiza a inbox simulando recebimento de novos emails
 */
async function refreshInbox() {
  if (state.isLoading) return;
  
  state.isLoading = true;
  
  // Mostra spinner no botão
  if (DOM.refreshBtn) {
    DOM.refreshBtn.disabled = true;
    DOM.refreshBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Atualizando...';
  }
  
  // Delay artificial
  await delay(randomInt(1000, 2000));
  
  // Adiciona 1-2 novos emails
  const newEmailCount = randomInt(1, 2);
  for (let i = 0; i < newEmailCount; i++) {
    const newEmail = generateFakeEmail();
    newEmail.isNew = true;
    newEmail.date = new Date(); // Agora mesmo
    state.emails.push(newEmail);
  }
  
  renderInbox();
  
  // Remove badge de "novo" após alguns segundos
  setTimeout(() => {
    state.emails.forEach(email => {
      email.isNew = false;
    });
    renderInbox();
  }, 5000);
  
  // Reabilita botão
  if (DOM.refreshBtn) {
    DOM.refreshBtn.disabled = false;
    DOM.refreshBtn.innerHTML = '<i class="fa-solid fa-rotate-right"></i> Atualizar';
  }
  
  state.isLoading = false;
  showToast(`📬 ${newEmailCount} novo${newEmailCount > 1 ? 's' : ''} email${newEmailCount > 1 ? 's' : ''} recebido${newEmailCount > 1 ? 's' : ''}!`, 'success');
}

// ============================================
// GERENCIADOR DE MODAL
// ============================================

/**
 * Abre o modal com o conteúdo do email
 */
function openEmailModal(emailId) {
  const email = state.emails.find(e => e.id === emailId);
  if (!email) return;
  
  // Marca email como lido
  email.read = true;
  
  // Atualiza informações do modal
  if (DOM.modalAvatar) {
    DOM.modalAvatar.textContent = getInitial(email.sender);
    DOM.modalAvatar.style.background = email.senderColor || '#667eea';
  }
  if (DOM.modalSender) DOM.modalSender.textContent = email.sender;
  if (DOM.modalSenderEmail) DOM.modalSenderEmail.textContent = email.senderEmail;
  if (DOM.modalSubject) DOM.modalSubject.textContent = email.subject;
  if (DOM.modalDate) DOM.modalDate.textContent = formatDateTime(email.date);
  if (DOM.modalBody) DOM.modalBody.innerHTML = email.body;
  
  // Mostra o modal
  if (DOM.emailModal) {
    DOM.emailModal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Previne scroll do body
  }
  
  state.modalOpen = true;
  
  // Re-renderiza a inbox para atualizar status de lido
  renderInbox();
}

/**
 * Fecha o modal
 */
function closeModal() {
  if (DOM.emailModal) {
    DOM.emailModal.classList.remove('active');
    document.body.style.overflow = ''; // Restaura scroll do body
  }
  state.modalOpen = false;
}

// ============================================
// GERENCIADOR DE TOAST
// ============================================

/**
 * Exibe uma notificação toast
 * @param {string} message - Mensagem a exibir
 * @param {string} type - Tipo do toast: 'success', 'error', 'warning', 'info'
 * @param {number} duration - Duração em milissegundos (padrão: 3000)
 */
function showToast(message, type = 'success', duration = 3000) {
  // Limpa timeout anterior se existir
  if (state.toastTimeout) {
    clearTimeout(state.toastTimeout);
  }
  
  // Cria elemento toast se não existir
  let toast = document.querySelector('.toast-notification');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notification';
    document.body.appendChild(toast);
  }
  
  // Define ícone baseado no tipo
  const icons = {
    success: 'fa-check-circle',
    error: 'fa-times-circle',
    warning: 'fa-exclamation-triangle',
    info: 'fa-info-circle'
  };
  
  const colors = {
    success: '#10b981',
    error: '#ef4444',
    warning: '#f59e0b',
    info: '#3b82f6'
  };
  
  toast.innerHTML = `<i class="fa-solid ${icons[type]}"></i> ${message}`;
  toast.style.background = `linear-gradient(135deg, ${colors[type]}22, ${colors[type]}33)`;
  toast.style.borderLeft = `4px solid ${colors[type]}`;
  toast.classList.add('show');
  
  // Auto-remove após a duração especificada
  state.toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// ============================================
// HANDLERS DE EVENTOS
// ============================================

// ============================================
// COOLDOWN CHECKER
// ============================================

let cooldownInterval = null;

/**
 * Inicia a verificação do cooldown para atualizar o botão
 */
function startCooldownCheck() {
  if (cooldownInterval) {
    clearInterval(cooldownInterval);
  }
  
  cooldownInterval = setInterval(() => {
    const now = Date.now();
    
    if (!state.cooldownEndTime) {
      clearInterval(cooldownInterval);
      return;
    }
    
    if (state.cooldownEndTime <= now) {
      // Cooldown expirou
      clearInterval(cooldownInterval);
      state.cooldownEndTime = null;
      
      if (DOM.generateBtn) {
        DOM.generateBtn.disabled = false;
        DOM.generateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Gerar Novo Email';
      }
    } else {
      // Atualiza o texto do botão com o tempo restante
      const remainingSeconds = Math.ceil((state.cooldownEndTime - now) / 1000);
      const minutes = Math.floor(remainingSeconds / 60);
      const seconds = remainingSeconds % 60;
      const timeText = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
      
      if (DOM.generateBtn) {
        DOM.generateBtn.disabled = true;
        DOM.generateBtn.innerHTML = `<i class="fa-solid fa-clock"></i> Aguarde ${timeText}`;
      }
    }
  }, 1000);
}

/**
 * Handler para gerar novo email
 */
async function handleGenerateEmail() {
  if (state.isGenerating) return;
  
  // Verifica se está em cooldown
  const now = Date.now();
  if (state.cooldownEndTime && state.cooldownEndTime > now) {
    const remainingSeconds = Math.ceil((state.cooldownEndTime - now) / 1000);
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    const timeText = minutes > 0 ? `${minutes}m ${seconds}s` : `${seconds}s`;
    showToast(`⏳ Aguarde ${timeText} antes de gerar novo email!`, 'error', 3000);
    return;
  }
  
  state.isGenerating = true;
  
  // Define cooldown de 2 minutos (120 segundos)
  state.cooldownEndTime = now + (2 * 60 * 1000);
  
  // Desabilita botão e mostra loading
  if (DOM.generateBtn) {
    DOM.generateBtn.disabled = true;
    DOM.generateBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gerando...';
  }
  
  // Mostra skeleton
  if (DOM.skeletonEmail) DOM.skeletonEmail.style.display = 'block';
  if (DOM.emailInfo) DOM.emailInfo.style.display = 'none';
  
  // Delay para simular geração
  await delay(CONFIG.GENERATE_LOADING_DELAY);
  
  // Gera novo email
  state.currentEmail = generateRandomEmail();
  
  // Esconde skeleton e mostra email
  if (DOM.skeletonEmail) DOM.skeletonEmail.style.display = 'none';
  if (DOM.emailInfo) DOM.emailInfo.style.display = 'block';
  if (DOM.generatedEmail) DOM.generatedEmail.textContent = state.currentEmail;
  
  // Habilita botão de copiar e atualizar
  if (DOM.copyBtn) DOM.copyBtn.disabled = false;
  if (DOM.refreshBtn) DOM.refreshBtn.disabled = false;
  
  // Reabilita botão de gerar
  if (DOM.generateBtn) {
    DOM.generateBtn.disabled = false;
    DOM.generateBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Gerar Novo Email';
  }
  
  // Inicia o timer
  startTimer();
  
  // Ao gerar novo email, gera uma nova inbox aleatória (substitui a anterior)
  state.inboxGenerated = false;
  
  // Carrega a inbox
  await loadInbox();
  
  // Inicia verificação do cooldown para atualizar o botão
  startCooldownCheck();
  
  // Esconde o estado vazio e mostra os emails
  if (DOM.inboxEmpty) DOM.inboxEmpty.style.display = 'none';
  if (DOM.emailList) DOM.emailList.style.display = 'flex';
  
  // Inicia notificações automáticas apenas na primeira vez que o usuário gera um email
  if (!autoEmailStarted) {
    startAutoEmails();
    autoEmailStarted = true;
  }
  
  // Notificação de caixa compartilhada na primeira vez
  if (!firstEmailGenerated) {
    setTimeout(() => {
      showToast('⚠️ Esta caixa de entrada é compartilhada! Outros usuários podem estar acessando este email no momento.', 'warning', 6000);
    }, 1500);
    firstEmailGenerated = true;
  }
  
  state.isGenerating = false;
  
  showToast('✅ Email gerado com sucesso!', 'success');
}

/**
 * Handler para copiar email
 */
async function handleCopyEmail() {
  if (!state.currentEmail) return;
  
  try {
    await navigator.clipboard.writeText(state.currentEmail);
    showToast('📋 Email copiado para a área de transferência!', 'success');
    
    // Feedback visual no botão
    if (DOM.copyBtn) {
      const icon = DOM.copyBtn.querySelector('i');
      if (icon) {
        icon.className = 'fa-solid fa-check';
        setTimeout(() => {
          icon.className = 'fa-regular fa-copy';
        }, 2000);
      }
    }
  } catch (err) {
    // Fallback para navegadores que não suportam clipboard API
    const textArea = document.createElement('textarea');
    textArea.value = state.currentEmail;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showToast('📋 Email copiado!', 'success');
    } catch (e) {
      showToast('❌ Erro ao copiar email', 'error');
    }
    document.body.removeChild(textArea);
  }
}

// ============================================
// INICIALIZAÇÃO
// ============================================

/**
 * Configura todos os event listeners
 */
function setupEventListeners() {
  // Botão de gerar email
  if (DOM.generateBtn) {
    DOM.generateBtn.addEventListener('click', handleGenerateEmail);
  }
  
  // Botão de copiar email
  if (DOM.copyBtn) {
    DOM.copyBtn.addEventListener('click', handleCopyEmail);
  }
  
  // Botão de atualizar inbox
  if (DOM.refreshBtn) {
    DOM.refreshBtn.addEventListener('click', refreshInbox);
  }
  
  // Botão de fechar modal
  if (DOM.modalClose) {
    DOM.modalClose.addEventListener('click', closeModal);
  }
  
  // Fechar modal ao clicar no overlay
  if (DOM.emailModal) {
    DOM.emailModal.addEventListener('click', (e) => {
      if (e.target === DOM.emailModal) {
        closeModal();
      }
    });
  }
  
  // Fechar modal com tecla Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.modalOpen) {
      closeModal();
    }
  });
  
  // Menu mobile
  if (DOM.mobileMenuBtn && DOM.mobileMenu) {
    DOM.mobileMenuBtn.addEventListener('click', () => {
      DOM.mobileMenu.classList.toggle('active');
      const icon = DOM.mobileMenuBtn.querySelector('i');
      if (icon) {
        if (DOM.mobileMenu.classList.contains('active')) {
          icon.className = 'fa-solid fa-xmark';
        } else {
          icon.className = 'fa-solid fa-bars';
        }
      }
    });
    
    // Fecha menu ao clicar em um link
    DOM.mobileMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        DOM.mobileMenu.classList.remove('active');
        const icon = DOM.mobileMenuBtn.querySelector('i');
        if (icon) icon.className = 'fa-solid fa-bars';
      });
    });
  }
  
  // Smooth scroll para links internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
  
  // Event delegation para emails na inbox (para emails adicionados dinamicamente)
  if (DOM.emailList) {
    DOM.emailList.addEventListener('click', (e) => {
      const emailItem = e.target.closest('.email-item');
      if (emailItem) {
        const emailId = parseInt(emailItem.dataset.id);
        if (emailId) {
          openEmailModal(emailId);
        }
      }
    });
  }
}

/**
 * ============================================
 * NOTIFICAÇÕES AUTOMÁTICAS DE CADASTRO
 * Simula emails chegando automaticamente
 * ============================================
 */

// Dados de cadastros fake para simular notificações
const signupNotifications = [
  { sender: "Facebook", email: "noreply@facebook.com", subject: "Confirme seu cadastro no Facebook", body: "Bem-vindo ao Facebook! Confirme seu email para ativar sua conta e começar a se conectar com amigos." },
  { sender: "Instagram", email: "no-reply@instagram.com", subject: "Código de verificação: 582910", body: "Seu código de verificação é 582910. Use este código para verificar seu email." },
  { sender: "LinkedIn", email: "messages-noreply@linkedin.com", subject: "Confirme seu endereço de email", body: "Confirme seu email para completar o cadastro e conectar-se com profissionais." },
  { sender: "TikTok", email: "info@tiktok.com", subject: "Welcome to TikTok!", body: "Start creating and sharing videos with your followers!" },
  { sender: "Twitch", email: "noreply@twitch.tv", subject: "Verifique sua conta Twitch", body: "Clique no link para verificar sua conta e começar a transmitir." },
  { sender: "Pinterest", email: "noreply@pinterest.com", subject: "Confirme seu email - Pinterest", body: "Descubra ideias incríveis e salve suas coleções favoritas." },
  { sender: "Reddit", email: "noreply@reddit.com", subject: "Verify your Reddit email", body: "Click the button below to verify your email and join the community." },
  { sender: "Uber", email: "noreply@uber.com", subject: "Seu código Uber: 4821", body: "Use este código para entrar e pedir sua corrida." },
  { sender: "iFood", email: "contato@ifood.com.br", subject: "Confirme seu cadastro no iFood", body: "Bem-vindo ao iFood! Confirme seu email para pedidos." },
  { sender: "Mercado Livre", email: "noreply@mercadolivre.com", subject: "Ative sua conta no Mercado Livre", body: "Complete seu cadastro para comprar e vender online." },
  { sender: "Shopee", email: "noreply@shopee.com", subject: "Verification Code: 7392", body: "Your Shopee verification code is 7392." },
  { sender: "Americanas", email: "noreply@americanas.com.br", subject: "Confirme seu email - Americanas", body: "Complete seu cadastro para continuar comprando." },
  { sender: "Submarino", email: "atendimento@submarino.com.br", subject: "Bem-vindo ao Submarino!", body: "Confirme seu endereço de email para ofertas exclusivas." },
  { sender: "Magazine Luiza", email: "noreply@magazineluiza.com.br", subject: "Seu código Magalu: 6291", body: "Use o código para completar seu cadastro." },
  { sender: "Rappi", email: "noreply@rappi.com.br", subject: "Confirme seu cadastro Rappi", body: "Bem-vindo! Confirme seu email para pedir deliveries." },
  { sender: "99", email: "noreply@99app.com", subject: "Código de verificação 99: 3847", body: "Seu código é 3847 para verificar sua conta." },
  { sender: "Nubank", email: "comunicados@nubank.com.br", subject: "Confirme seu email - Nubank", body: "Complete seu cadastro para acessar todos os serviços." },
  { sender: "Inter", email: "noreply@bancointer.com.br", subject: "Bem-vindo ao Banco Inter!", body: "Confirme seu email para ativar sua conta digital." },
  { sender: "Steam", email: "noreply@steampowered.com", subject: "Steam Account Verification", body: "Please verify your email address to complete your account." },
  { sender: "Epic Games", email: "noreply@epicgames.com", subject: "Verify Your Email Address", body: "Click the button below to verify your email." },

  // Bets/Cassinos
  { sender: "Bet365", email: "noreply@bet365.com", subject: "Confirme seu cadastro Bet365", body: "Bem-vindo ao Bet365! Confirme seu email para começar a apostar." },
  { sender: "Betfair", email: "noreply@betfair.com", subject: "Betfair - Verifique seu email", body: "Complete seu cadastro na Betfair para acessar apostas esportivas." },
  { sender: "Stake", email: "noreply@stake.com", subject: "Stake - Código de verificação", body: "Seu código de verificação Stake é 4829." },
  { sender: "1xBet", email: "noreply@1xbet.com", subject: "1xBet - Confirme seu email", body: "Bem-vindo ao 1xBet! Confirme seu email para apostas." },
  { sender: "Blaze", email: "noreply@blaze.com", subject: "Blaze - Ative sua conta", body: "Confirme seu email na Blaze para jogar crash e outros jogos." },
  { sender: "Kto", email: "noreply@kto.com", subject: "KTO - Verificação de conta", body: "Clique no link para verificar sua conta KTO." },
  { sender: "Pixbet", email: "noreply@pixbet.com", subject: "Pixbet - Confirme cadastro", body: "Bem-vindo ao Pixbet! Confirme seu email." },
  { sender: "Sportingbet", email: "noreply@sportingbet.com", subject: "Sportingbet - Código: 7391", body: "Seu código Sportingbet é 7391." },

  // Filmes/Streaming
  { sender: "IMDb", email: "noreply@imdb.com", subject: "IMDb - Verifique seu email", body: "Confirme seu cadastro no IMDb para avaliar filmes." },
  { sender: "Movistar", email: "noreply@movistar.com", subject: "Movistar Play - Bem-vindo!", body: "Confirme seu email para acessar streaming Movistar." },
  { sender: "DirecTV", email: "noreply@directv.com", subject: "DirecTV - Ative sua conta", body: "Complete seu cadastro para ver canais ao vivo." },
  { sender: "Claro Video", email: "noreply@clarovideo.com", subject: "Claro Video - Confirme email", body: "Bem-vindo ao Claro Video! Confirme seu email." },
  { sender: "Telecine", email: "noreply@telecine.com.br", subject: "Telecine - Verifique conta", body: "Confirme seu email para assistir filmes no Telecine." },
  { sender: "Globoplay", email: "noreply@globoplay.com", subject: "Globoplay - Código: 6291", body: "Seu código Globoplay é 6291." },

  // Lojas/E-commerce
  { sender: "Nike", email: "noreply@nike.com", subject: "Nike - Confirme cadastro", body: "Bem-vindo ao Nike! Confirme seu email para ofertas exclusivas." },
  { sender: "Adidas", email: "noreply@adidas.com", subject: "Adidas - Verifique email", body: "Complete seu cadastro na Adidas para compras." },
  { sender: "Magazine Luiza", email: "noreply@magazineluiza.com.br", subject: "Magazine Luiza - Seu código: 3847", body: "Use o código 3847 para completar seu cadastro." },
  { sender: "Americanas", email: "noreply@americanas.com.br", subject: "Americanas - Confirme email", body: "Bem-vindo às Americanas! Confirme seu email." },
  { sender: "Casas Bahia", email: "noreply@casasbahia.com.br", subject: "Casas Bahia - Ative conta", body: "Confirme seu email para compras nas Casas Bahia." },
  { sender: "AliExpress", email: "noreply@aliexpress.com", subject: "AliExpress - Verification Code", body: "Your AliExpress verification code is 7392." },
  { sender: "Shein", email: "noreply@shein.com", subject: "Shein - Confirm your email", body: "Welcome to Shein! Confirm your email for fashion deals." },

  // Delivery
  { sender: "Uber Eats", email: "noreply@ubereats.com", subject: "Uber Eats - Confirme cadastro", body: "Bem-vindo ao Uber Eats! Confirme seu email." },
  { sender: "Delivery Much", email: "noreply@deliverymuch.com.br", subject: "Delivery Much - Código: 4821", body: "Seu código Delivery Much é 4821." },

  // Bancos/Fintech
  { sender: "PicPay", email: "noreply@picpay.com", subject: "PicPay - Verifique conta", body: "Confirme seu email no PicPay para pagamentos." },
  { sender: "C6 Bank", email: "noreply@c6bank.com", subject: "C6 Bank - Bem-vindo!", body: "Complete seu cadastro no C6 Bank." },
  { sender: "Next", email: "noreply@next.me", subject: "Next - Confirme email", body: "Bem-vindo ao Next! Confirme seu email." },
  { sender: "Itaú", email: "noreply@itau.com.br", subject: "Itaú - Código de verificação", body: "Seu código Itaú é 6291." },
  { sender: "Bradesco", email: "noreply@bradesco.com.br", subject: "Bradesco - Ative sua conta", body: "Confirme seu email para acessar sua conta Bradesco." },

  // Redes Sociais
  { sender: "Twitter/X", email: "noreply@x.com", subject: "Twitter/X - Verify email", body: "Click to verify your Twitter/X account." },
  { sender: "Telegram", email: "noreply@telegram.org", subject: "Telegram - Confirm email", body: "Confirm your email to use Telegram." },
  { sender: "WhatsApp", email: "noreply@whatsapp.com", subject: "WhatsApp - Código: 7392", body: "Seu código WhatsApp é 7392." },
  { sender: "Discord", email: "noreply@discord.com", subject: "Discord - Verify your email", body: "Verify your email to join Discord servers." },

  // Games
  { sender: "PlayStation", email: "noreply@playstation.com", subject: "PlayStation - Account Verification", body: "Verify your PlayStation account email." },
  { sender: "Xbox", email: "noreply@xbox.com", subject: "Xbox - Confirm email", body: "Confirm your email for Xbox Live." },
  { sender: "Nintendo", email: "noreply@nintendo.com", subject: "Nintendo - Verify account", body: "Verify your Nintendo account." },
  { sender: "EA", email: "noreply@ea.com", subject: "EA - Email verification", body: "Verify your EA account email." },

  // Variados
  { sender: "GitHub", email: "noreply@github.com", subject: "GitHub - Verify email", body: "Verify your email address for GitHub." },
  { sender: "Stack Overflow", email: "noreply@stackoverflow.com", subject: "Stack Overflow - Confirm email", body: "Confirm your email to join Stack Overflow." },
  { sender: "Medium", email: "noreply@medium.com", subject: "Medium - Welcome!", body: "Confirm your email to start reading and writing." },
  { sender: "WordPress", email: "noreply@wordpress.com", subject: "WordPress - Verify account", body: "Verify your WordPress account." },

  // Serviços inventados/pouco conhecidos
  { sender: "Zoopag", email: "noreply@zoopag.com", subject: "Confirme seu cadastro na Zoopag", body: "Bem-vindo à Zoopag! Confirme seu email para ativar sua conta de pagamentos." },
  { sender: "KlickPague", email: "contato@klickpague.com.br", subject: "Seu código de verificação: KP-29847", body: "Use o código KP-29847 para verificar sua conta no KlickPague." },
  { sender: "Mercadão Express", email: "noreply@mercadaoexpress.com", subject: "🛒 Seu pedido #ME-48291 foi confirmado!", body: "Seu pedido no Mercadão Express foi confirmado e será entregue em breve." },
  { sender: "FlyBet", email: "suporte@flybet.io", subject: "Bônus de primeiro depósito disponível!", body: "Seu bônus de 100% no primeiro depósito está esperando você. Deposite agora!" },
  { sender: "TechVip Store", email: "noreply@techvipstore.com", subject: "Oferta exclusiva: 70% OFF em eletrônicos", body: "Aproveite nossa mega promoção! Eletrônicos com até 70% de desconto." },
  { sender: "PagGo", email: "noreply@paggo.com.br", subject: "Sua conta PagGo foi ativada ✅", body: "Sua conta digital PagGo está pronta. Transfira, pague e receba sem taxas." },
  { sender: "CineFlix", email: "noreply@cineflix.tv", subject: "🎬 3 meses grátis no seu plano!", body: "Assista a milhares de filmes e séries. Ative seus 3 meses grátis agora." },
  { sender: "RapidPay", email: "verify@rapidpay.io", subject: "Verify your RapidPay account", body: "Click the link to verify your RapidPay account and start sending money instantly." },
  { sender: "LuckySpin Casino", email: "noreply@luckyspin.casino", subject: "🎰 50 Free Spans + R$100 Bônus!", body: "Gire a roleta e ganhe bônus exclusivos! 50 free spins esperando por você." },
  { sender: "ShopFácil", email: "pedidos@shopfacil.com.br", subject: "Seu pedido saiu para entrega! 📦", body: "Boas notícias! Seu pedido #SF-829471 foi despachado e chegará em 2-4 dias." },
  { sender: "VipCash", email: "noreply@vipcash.io", subject: "Cashback de R$47,90 creditado!", body: "Você recebeu R$47,90 de cashback nas suas últimas compras. Use em qualquer pagamento." },
  { sender: "MegaSorte", email: "noreply@megasorte.com.br", subject: "🎉 Você foi sorteado! Resgate seu prêmio", body: "Parabéns! Você foi selecionado no sorteio MegaSorte. Resgate seu prêmio agora." },
  { sender: "DataProtect", email: "alert@dataprotect.io", subject: "⚠️ Alerta de segurança - Novo login detectado", body: "Detectamos um login incomum na sua conta. Se não foi você, altere sua senha." },
  { sender: "GreenBet", email: "noreply@greenbet.com", subject: "Aposta confirmada - Jogo #GB-92847", body: "Sua aposta de R$25,00 foi confirmada. Boa sorte! Resultado em breve." },
  { sender: "UltraFlix", email: "noreply@ultraflix.com", subject: "Novo: Filmes que você vai amar 🍿", body: "Confira os lançamentos da semana no UltraFlix. Assista onde e quando quiser." },
  { sender: "PayNow", email: "noreply@paynow.io", subject: "Transferência recebida: R$150,00", body: "Você recebeu uma transferência de R$150,00. Saldo atual: R$347,90." },
  { sender: "TopCash", email: "noreply@topcash.com.br", subject: "Seu cashback está expirando!", body: "Você tem R$23,45 de cashback expirando em 3 dias. Use antes que expire!" },
  { sender: "NovaPay", email: "welcome@novapay.io", subject: "Welcome to NovaPay! 🌟", body: "Your NovaPay account is ready. Send, receive, and manage your money on the go." },
  { sender: "BetMax", email: "noreply@betmax.com", subject: "🔥 Aposta do dia: Palmeiras x Flamengo", body: "Aposte no jogo do dia com odds exclusivas! Palpites e estatísticas disponíveis." },
  { sender: "QuickShop", email: "noreply@quickshop.io", subject: "🛍️ Flash Sale: Até 90% OFF!", body: "Corra! Nossa maior promoção do ano está acabando. Milhares de produtos com desconto." }
];

/**
 * Gera um email de notificação fake para a inbox
 * @returns {Object} Email no formato padrão
 */
function generateSignupEmail() {
  // Escolhe uma notificação aleatória
  const notification = signupNotifications[Math.floor(Math.random() * signupNotifications.length)];
  const code = Math.floor(100000 + Math.random() * 900000); // código de 6 dígitos
  
  // Substitui códigos no assunto
  let subject = notification.subject.replace(/\d{4,6}/, code);
  
  // Cores para cada serviço
  const senderColors = {
    "Facebook": "#1877f2",
    "Instagram": "#e4405f",
    "LinkedIn": "#0a66c2",
    "TikTok": "#ff0050",
    "Twitch": "#9146ff",
    "Pinterest": "#bd081c",
    "Reddit": "#ff4500",
    "Uber": "#000000",
    "iFood": "#ea4015",
    "Mercado Livre": "#ffe600",
    "Shopee": "#ff5722",
    "Americanas": "#ed1c24",
    "Submarino": "#0099ff",
    "Magazine Luiza": "#ff6f00",
    "Rappi": "#d91e18",
    "99": "#ffcc00",
    "Nubank": "#820ad1",
    "Inter": "#ffbb00",
    "Steam": "#66c0f4",
    "Epic Games": "#2f2f2f"
  };
  
  state.emailIdCounter++;
  
  return {
    id: state.emailIdCounter,
    sender: notification.sender,
    senderEmail: notification.email,
    senderColor: senderColors[notification.sender] || '#667eea',
    subject: subject,
    preview: notification.body.substring(0, 60) + "...",
    body: notification.body,
    date: new Date(),
    read: false,
    isNew: true
  };
}

/**
 * Adiciona email automático na inbox e agenda o próximo
 */
function addAutoEmail() {
  // Se não há email gerado, não faz nada
  if (!state.currentEmail) return;
  
  // Gera email de notificação
  const newEmail = generateSignupEmail();
  
  // Adiciona ao array de emails (no início)
  state.emails.unshift(newEmail);
  
  // Atualiza a inbox
  renderInbox();
  
  // Mostrar toast de notificação
  showToast(`📧 Novo email de ${newEmail.sender}`, 'info');
  
  // Agendar próximo email (entre 2-5 minutos = 120000-300000ms)
  scheduleNextEmail();
  
  console.log(`📬 Email automático adicionado: ${newEmail.sender}`);
}

/**
 * Agenda próximo email automático
 */
function scheduleNextEmail() {
  // Delay aleatório entre 40s e 1:30 (com chance de ser mais longo)
  const rand = Math.random();
  let delay;
  
  if (rand < 0.7) {
    // 70% das vezes: entre 40s e 1:30
    delay = Math.floor(Math.random() * (90000 - 40000) + 40000);
  } else if (rand < 0.9) {
    // 20% das vezes: entre 1:30 e 2:30
    delay = Math.floor(Math.random() * (150000 - 90000) + 90000);
  } else {
    // 10% das vezes: entre 2:30 e 4:00 (pausa longa)
    delay = Math.floor(Math.random() * (240000 - 150000) + 150000);
  }
  
  console.log(`Próximo email em ${Math.round(delay/1000)}s`);
  setTimeout(addAutoEmail, delay);
}

/**
 * Inicia o ciclo de emails automáticos (para demonstração rápida)
 * Primeiro email em 10 segundos, depois normal
 */
function startAutoEmails() {
  console.log('🚀 Iniciando ciclo de emails automáticos...');
  
  // Primeiro email rápido (para demonstração)
  setTimeout(() => {
    if (state.currentEmail) {
      addAutoEmail();
    }
  }, 10000); // 10 segundos
  
  // Agendar normal após o primeiro
  setTimeout(scheduleNextEmail, 60000); // 1 minuto após o primeiro
}

/**
 * ============================================
 * CONTADORES DE USUARIOS ONLINE
 * Simula usuários usando a plataforma
 * ============================================
 */

// Contadores de usuários com números realistas
const userStats = {
  online: 487,       // Online agora (400-600 range)
  daily: 4523,       // Usuários hoje
  weekly: 28491,     // Usuários esta semana
  monthly: 128374    // Usuários este mês
};

// Tendência natural para variação de usuários online
let onlineTrend = 0; // -1 = diminuindo, 0 = estável, 1 = subindo
let trendDuration = 0; // Quantos ciclos mantém a tendência atual

/**
 * Formata número com separador de milhar
 */
function formatNumber(num) {
  return num.toLocaleString('pt-BR');
}

/**
 * Atualiza contadores na tela
 */
function updateStats() {
  const statOnline = document.getElementById('stat-online');
  const statDaily = document.getElementById('stat-daily');
  const statWeekly = document.getElementById('stat-weekly');
  const statMonthly = document.getElementById('stat-monthly');
  
  if (statOnline) statOnline.textContent = formatNumber(userStats.online);
  if (statDaily) statDaily.textContent = formatNumber(userStats.daily);
  if (statWeekly) statWeekly.textContent = formatNumber(userStats.weekly);
  if (statMonthly) statMonthly.textContent = formatNumber(userStats.monthly);
}

/**
 * Simula variação natural nos números de usuários online
 * Usa um sistema de tendência que escala e diminui naturalmente
 */
function fluctuateStats() {
  // Atualiza a tendência a cada poucos ciclos
  if (trendDuration <= 0) {
    // Escolhe nova tendência aleatória
    const rand = Math.random();
    if (rand < 0.35) {
      onlineTrend = 1; // Subindo
    } else if (rand < 0.7) {
      onlineTrend = -1; // Descendo
    } else {
      onlineTrend = 0; // Estável
    }
    trendDuration = Math.floor(Math.random() * 4) + 2; // 2-5 ciclos
  }
  trendDuration--;
  
  // Calcula variação baseada na tendência
  let variation = 0;
  switch (onlineTrend) {
    case 1: // Subindo
      variation = Math.floor(Math.random() * 25) + 5; // +5 a +30
      break;
    case -1: // Descendo
      variation = -(Math.floor(Math.random() * 25) + 5); // -5 a -30
      break;
    case 0: // Estável - pequena variação natural
      variation = Math.floor(Math.random() * 16) - 8; // -8 a +8
      break;
  }
  
  // Aplica variação
  userStats.online += variation;
  
  // Mantém dentro do range realista (400-600)
  // Se passar dos limites, força a tendência a inverter
  if (userStats.online > 590) {
    onlineTrend = -1; // Força descer quando está muito alto
    trendDuration = 3;
    userStats.online = Math.min(userStats.online, 600);
  } else if (userStats.online < 410) {
    onlineTrend = 1; // Força subir quando está muito baixo
    trendDuration = 3;
    userStats.online = Math.max(userStats.online, 400);
  }
  
  // Garante que nunca saia do range
  userStats.online = Math.max(400, Math.min(600, userStats.online));
  
  // Diário sobe lentamente (mais usuários ao longo do dia)
  userStats.daily += Math.floor(Math.random() * 8) + 1;
  
  // Semanal e mensal sobem mais devagar
  userStats.weekly += Math.floor(Math.random() * 5) + 1;
  userStats.monthly += Math.floor(Math.random() * 3) + 1;
  
  updateStats();
  
  // Log para debug
  console.log(`📊 Usuários online: ${userStats.online} (tendência: ${onlineTrend === 1 ? 'subindo ↑' : onlineTrend === -1 ? 'descendo ↓' : 'estável →'})`);
}

/**
 * Inicializa os contadores de estatísticas
 */
function initStats() {
  updateStats();
  // Atualizar a cada 30 segundos com variação natural
  setInterval(fluctuateStats, 30000);
  console.log('📊 Contadores de usuários iniciados (atualização a cada 30s)');
}

/**
 * Inicializa a aplicação
 */
async function init() {
  console.log('🚀 TempMail Pro - Inicializando...');
  
  // Configura event listeners
  setupEventListeners();
  
  // Inicia contadores de usuários
  initStats();
  
  // Estado inicial: mostrar inbox vazio (antes de gerar email)
  if (DOM.inboxEmpty) DOM.inboxEmpty.style.display = 'block';
  if (DOM.emailList) DOM.emailList.style.display = 'none';
  if (DOM.emptyState) DOM.emptyState.style.display = 'none';
  if (DOM.skeletonInbox) DOM.skeletonInbox.style.display = 'none';
  
  // O email e inbox serão carregados quando o usuário clicar em "Gerar Email"
  // Isso é feito dentro de handleGenerateEmail()
  
  console.log('✅ TempMail Pro - Inicialização completa!');
}

// ============================================
// INICIA A APLICAÇÃO QUANDO O DOM ESTIVER PRONTO
// ============================================

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
