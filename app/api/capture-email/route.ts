import { NextRequest, NextResponse } from 'next/server'

/**
 * API Route para captura de email
 * 
 * Integra com Resend ou pode ser adaptado para Mailchimp
 * 
 * Variáveis de ambiente:
 * - RESEND_API_KEY: API Key do Resend
 * - RESEND_FROM_EMAIL: Email remetente (ex: noreply@seudominio.com)
 * - RESEND_TO_EMAIL: Email de destino para receber os leads
 */
export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: 'Email inválido' },
        { status: 400 }
      )
    }

    const resendApiKey = process.env.RESEND_API_KEY
    const resendFromEmail = process.env.RESEND_FROM_EMAIL || 'onboarding@resend.dev'
    const resendToEmail = process.env.RESEND_TO_EMAIL || 'lead@example.com'

    // Se Resend estiver configurado, usar Resend
    if (resendApiKey) {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${resendApiKey}`,
        },
        body: JSON.stringify({
          from: resendFromEmail,
          to: resendToEmail,
          subject: `Novo Lead - Bora Trincar: ${email}`,
          html: `
            <h2>Novo Lead Capturado</h2>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Data:</strong> ${new Date().toLocaleString('pt-BR')}</p>
            <p><strong>Origem:</strong> Landing Page Bora Trincar</p>
          `,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Erro ao enviar email')
      }

      // Opcional: Adicionar à lista de contatos do Resend
      // Você pode criar uma audiência e adicionar o email aqui
      const resendAudienceId = process.env.RESEND_AUDIENCE_ID
      if (resendAudienceId) {
        await fetch(`https://api.resend.com/audiences/${resendAudienceId}/contacts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${resendApiKey}`,
          },
          body: JSON.stringify({
            email: email,
          }),
        })
      }
    } else {
      // Modo desenvolvimento: apenas log
      console.log('[Email Capture] Novo lead:', email)
      console.log('[Email Capture] Configure RESEND_API_KEY para produção')
    }

    return NextResponse.json(
      { success: true, message: 'Email cadastrado com sucesso' },
      { status: 200 }
    )
  } catch (error: any) {
    console.error('Erro ao capturar email:', error)
    return NextResponse.json(
      { error: error.message || 'Erro ao processar solicitação' },
      { status: 500 }
    )
  }
}

