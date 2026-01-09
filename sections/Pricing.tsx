'use client'

import { motion } from 'framer-motion'
import CheckoutButton from '@/components/CheckoutButton'

export default function Pricing() {
  // Link de checkout - Plano Anual (mais popular)
  const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL_ANUAL || '#planos'

  const features = [
    'Acesso completo à plataforma',
    'Treinos em vídeo HD',
    'Planos de nutrição personalizados',
    'Suporte via comunidade exclusiva',
    'Atualizações constantes de conteúdo',
    'Garantia de 7 dias',
  ]

  return (
    <section id="comprar" className="section-padding bg-gradient-to-br from-primary-50 via-white to-accent-50">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            Invista no Seu <span className="text-primary-600">Futuro</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Um investimento único que transforma sua vida para sempre
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="absolute top-0 right-0 bg-gradient-to-r from-primary-600 to-accent-600 text-white px-6 py-2 rounded-bl-lg">
              <span className="font-semibold">Mais Popular</span>
            </div>

            <div className="text-center mb-8">
              <div className="mb-4">
                <span className="text-5xl font-bold text-gray-900">R$ 197</span>
                <span className="text-gray-600 ml-2">ou 12x de R$ 19,70</span>
              </div>
              <p className="text-gray-600">Acesso vitalício à plataforma</p>
            </div>

            <ul className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-3"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05, duration: 0.4 }}
                >
                  <svg className="w-6 h-6 text-primary-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span className="text-gray-700">{feature}</span>
                </motion.li>
              ))}
            </ul>

            <div className="text-center">
              <CheckoutButton href={checkoutUrl} className="w-full md:w-auto">
                Comprar Agora
              </CheckoutButton>
              <p className="text-sm text-gray-500 mt-4">
                Pagamento 100% seguro e processado com segurança
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

