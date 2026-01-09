'use client'

import { motion } from 'framer-motion'
import HotmartButton from '@/components/HotmartButton'

export default function CTA() {
  // Link de checkout Hotmart - Plano Anual (mais popular)
  const hotmartCheckoutUrl = 'https://pay.hotmart.com/I39214669L?off=giwjs57c&checkoutMode=10&bid=1758046069195&_hi=eyJjaWQiOiIxNzYyMjE5Mzc2NTM1NDA5NTg2NzkzNzY1ODkzODAwIiwiYmlkIjoiMTc2MjIxOTM3NjUzNTQwOTU4Njc5Mzc2NTg5MzgwMCIsInNpZCI6ImY0NTMwMjcxNTk0MzQ1MzlhMDI5ZGNkM2M2ODEzZjY2In0=.1762253343033'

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
            Não perca mais tempo. Junte-se a centenas de pessoas que já transformaram suas vidas com o SimboraFit.
          </p>
          <HotmartButton
            href={hotmartCheckoutUrl}
            className="bg-white text-primary-600 hover:bg-gray-100 hover:text-primary-700"
            variant="primary"
          >
            Garantir Minha Vaga Agora
          </HotmartButton>
          <p className="text-sm mt-6 text-primary-100">
            ✓ Garantia de 7 dias • ✓ Acesso imediato • ✓ Suporte completo
          </p>
        </motion.div>
      </div>
    </section>
  )
}

