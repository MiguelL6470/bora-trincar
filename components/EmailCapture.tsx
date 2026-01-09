'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'

interface EmailCaptureProps {
  title?: string
  subtitle?: string
  buttonText?: string
  variant?: 'primary' | 'secondary'
}

/**
 * Componente de Captura de Email
 * 
 * Integra com Resend API para captura de leads
 * 
 * Variáveis de ambiente necessárias:
 * - NEXT_PUBLIC_RESEND_API_KEY: API Key do Resend
 * - NEXT_PUBLIC_RESEND_AUDIENCE_ID: ID da audiência/list (opcional)
 */
export default function EmailCapture({
  title = 'Garanta seu acesso exclusivo',
  subtitle = 'Cadastre seu email e seja notificado quando o programa abrir',
  buttonText = 'QUERO ME CADASTRAR',
  variant = 'primary'
}: EmailCaptureProps) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')

    try {
      // Rastrear evento de conversão
      if (typeof window !== 'undefined') {
        // Google Analytics via GTM
        if ((window as any).dataLayer) {
          ;(window as any).dataLayer.push({
            event: 'email_capture',
            email: email
          })
        }
        
        // Meta Pixel
        if ((window as any).trackMetaEvent) {
          ;(window as any).trackMetaEvent('Lead', {
            content_name: 'Email Capture',
            content_category: 'Pre-Launch'
          })
        }
      }

      // Enviar para API
      const response = await fetch('/api/capture-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok) {
        setStatus('success')
        setMessage('Email cadastrado com sucesso! Verifique sua caixa de entrada.')
        setEmail('')
        
        // Reset após 5 segundos
        setTimeout(() => {
          setStatus('idle')
          setMessage('')
        }, 5000)
      } else {
        throw new Error(data.error || 'Erro ao cadastrar email')
      }
    } catch (error: any) {
      setStatus('error')
      setMessage(error.message || 'Erro ao cadastrar. Tente novamente.')
    }
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className={`py-16 ${variant === 'primary' ? 'bg-red-600' : 'bg-gray-50'}`}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className={`text-3xl md:text-4xl font-black mb-4 ${
            variant === 'primary' ? 'text-white' : 'text-black'
          }`}>
            {title}
          </h2>
          <p className={`text-lg mb-8 ${
            variant === 'primary' ? 'text-red-100' : 'text-gray-700'
          }`}>
            {subtitle}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Seu melhor email"
                required
                className={`flex-1 px-6 py-4 rounded-full text-lg border-2 ${
                  variant === 'primary'
                    ? 'bg-white border-white text-black placeholder-gray-500'
                    : 'bg-white border-gray-300 text-black placeholder-gray-500'
                } focus:outline-none focus:ring-2 focus:ring-red-600`}
                disabled={status === 'loading'}
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                disabled={status === 'loading'}
                className={`px-8 py-4 rounded-full font-black text-lg transition-all ${
                  variant === 'primary'
                    ? 'bg-black text-white hover:bg-gray-800'
                    : 'bg-red-600 text-white hover:bg-red-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {status === 'loading' ? 'CADASTRANDO...' : buttonText}
              </motion.button>
            </div>

            {message && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`text-sm font-semibold mt-4 ${
                  status === 'success'
                    ? 'text-green-200'
                    : status === 'error'
                    ? 'text-red-200'
                    : 'text-gray-400'
                }`}
              >
                {message}
              </motion.p>
            )}
          </form>

          <p className={`text-xs mt-6 ${
            variant === 'primary' ? 'text-red-200' : 'text-gray-500'
          }`}>
            🔒 Seus dados estão seguros. Não compartilhamos informações com terceiros.
          </p>
        </div>
      </div>
    </motion.section>
  )
}

