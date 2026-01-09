'use client'

import { motion } from 'framer-motion'

export default function Pricing() {
  // Links de checkout (exemplo)
  const checkoutUrlAnual = process.env.NEXT_PUBLIC_CHECKOUT_URL_ANUAL || '#'
  const checkoutUrlUnico = process.env.NEXT_PUBLIC_CHECKOUT_URL_UNICO || '#'

  const plans = [
    {
      name: 'PLANO BÁSICO',
      originalPrice: null,
      currentPrice: '397',
      currentPriceFormatted: 'R$ 397',
      installmentPrice: 'ou 12x de R$ 39,70',
      savings: null,
      discount: null,
      features: [
        '1 edição do Bora Trincar',
        'Acesso aos treinos ao vivo + todo material por 2 meses',
        'Acesso por 60 dias',
        'Cancelamento em até 7 dias'
      ],
      popular: false,
      cta: 'QUERO ESSE PLANO',
      note: 'Acesso por 60 DIAS',
      checkoutUrl: checkoutUrlUnico
    },
    {
      name: 'PLANO ANUAL',
      originalPrice: '1.985',
      originalPriceFormatted: 'R$ 1.985',
      currentPrice: '1.290',
      currentPriceFormatted: 'R$ 1.290',
      installmentPrice: 'ou 12x de R$ 129,00',
      savings: '35% OFF',
      discount: 'Economize R$ 695',
      features: [
        'Um ano completo - Próximas 5 edições do Bora Trincar',
        'Garante 5 edições sem reajuste de preços',
        'Participa de todos sorteios das 5 edições',
        'GANHA CAMISETA EXCLUSIVA PARA ANUAL',
        'Acesso por 12 MESES'
      ],
      popular: true,
      cta: 'QUERO ESSE PLANO COM 35% DE DESCONTO',
      note: 'Acesso por 12 MESES',
      checkoutUrl: checkoutUrlAnual
    }
  ]

  return (
    <section id="planos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            ESCOLHA SEU <span className="text-red-600">PLANO</span>
          </h2>
          <p className="text-xl text-gray-700">
            Você terá acesso por 60 DIAS no plano único ou 12 MESES no plano anual
          </p>
          <p className="text-lg text-gray-600 mt-2">
            e <span className="font-bold text-red-600">GARANTIA INCONDICIONAL</span> de 7 dias.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative bg-white rounded-2xl p-8 shadow-xl border-2 ${
                plan.popular ? 'border-red-600 transform scale-105 md:scale-110' : 'border-gray-200'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-red-600 text-white px-6 py-2 rounded-full text-sm font-bold">
                  MAIS POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="text-2xl font-black text-black mb-4">{plan.name}</h3>
                {plan.savings && (
                  <div className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-2 rounded-full text-lg font-black mb-3 inline-block shadow-lg">
                    {plan.savings}
                  </div>
                )}
                {plan.discount && (
                  <p className="text-sm font-semibold text-red-600 mb-3">{plan.discount}</p>
                )}
                <div className="flex flex-col items-center gap-2 mb-3">
                  {plan.originalPrice && (
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 line-through text-xl font-medium">de {plan.originalPriceFormatted}</span>
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">DESCONTO</span>
                    </div>
                  )}
                  <div className="flex flex-col items-center">
                    <div className="flex items-baseline justify-center gap-1">
                      <span className="text-4xl md:text-5xl font-black text-black leading-none">{plan.currentPriceFormatted}</span>
                      <span className="text-xl text-gray-500 font-medium">,00</span>
                    </div>
                    {plan.installmentPrice && (
                      <span className="text-sm text-gray-500 mt-1">{plan.installmentPrice}</span>
                    )}
                  </div>
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-red-600 text-xl">✓</span>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>

              <motion.a
                href={plan.checkoutUrl}
                target={plan.checkoutUrl.startsWith('#') ? undefined : '_blank'}
                rel={plan.checkoutUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
                onClick={() => {
                  // Rastrear clique
                  if (typeof window !== 'undefined') {
                    if ((window as any).dataLayer) {
                      ;(window as any).dataLayer.push({
                        event: 'pricing_click',
                        plan: plan.name,
                        price: plan.currentPrice
                      })
                    }
                    if ((window as any).trackMetaEvent) {
                      ;(window as any).trackMetaEvent('InitiateCheckout', {
                        content_name: plan.name,
                        value: parseFloat(plan.currentPrice.toString())
                      })
                    }
                  }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`block w-full text-center py-4 rounded-full font-black text-lg transition-all shadow-lg ${
                  plan.popular
                    ? 'bg-red-600 text-white hover:bg-red-700'
                    : 'bg-black text-white hover:bg-gray-800'
                }`}
              >
                {plan.cta}
              </motion.a>
              {plan.note && (
                <p className="text-center text-sm text-gray-600 mt-4">
                  {plan.note}
                </p>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-gray-700 font-bold mb-4 text-lg">
            Formas de Pagamento
          </p>
          <p className="text-gray-600 mb-4">
            Compra 100% segura! Receba imediatamente seu acesso após a confirmação do pagamento.
          </p>
          <div className="flex flex-wrap justify-center gap-4 text-gray-600 text-sm">
            <span>💳 Cartão de Crédito</span>
            <span>•</span>
            <span>📄 Boleto Bancário</span>
            <span>•</span>
            <span>🏦 Pix</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
