'use client'

import { motion } from 'framer-motion'
import CheckoutButton from '@/components/CheckoutButton'

export default function CTA() {
  // Link de checkout - Plano Anual (mais popular)
  const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL_ANUAL || '#planos'

  return (
    <section className="section-padding bg-gradient-to-r from-primary-600 to-accent-600">
      <div className="container-custom">
        <motion.div
          className="text-center text-white max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display mb-6">
            Pronto para Começar Sua Transformação?
          </h2>
          <p className="text-xl mb-8 text-primary-50">
            Não perca mais tempo. Junte-se a centenas de pessoas que já transformaram suas vidas com o Bora Trincar.
          </p>
          <CheckoutButton
            href={checkoutUrl}
            className="bg-white text-primary-600 hover:bg-gray-100 hover:text-primary-700"
            variant="primary"
          >
            Garantir Minha Vaga Agora
          </CheckoutButton>
          <p className="text-sm mt-6 text-primary-100">
            ✓ Garantia de 7 dias • ✓ Acesso imediato • ✓ Suporte completo
          </p>
        </motion.div>
      </div>
    </section>
  )
}

