'use client'

import { motion } from 'framer-motion'
import { useState, useEffect } from 'react'
import { useABTest, trackABConversion } from '@/utils/abTest'

export default function Hero() {
  // Link de checkout - Plano Anual (mais popular)
  const checkoutUrl = process.env.NEXT_PUBLIC_CHECKOUT_URL_ANUAL || '#planos'
  
  // AB Test para headlines
  const { variant, value: headline } = useABTest({
    testName: 'hero_headline',
    variants: {
      A: {
        title: 'O CORPO DOS SEUS SONHOS',
        subtitle: 'SEM SAIR DE CASA',
        description: 'Veja resultados reais de alunos que treinaram somente em casa'
      },
      B: {
        title: 'TRINQUE O CORPO DOS SEUS SONHOS',
        subtitle: 'EM CASA, SEM ACADEMIA',
        description: 'Transformação completa sem sair de casa. Resultados comprovados!'
      }
    },
    defaultVariant: 'A'
  })

  // Contagem regressiva que redefine a cada acesso (cria urgência)
  const getInitialTime = () => {
    // Gera tempo aleatório entre 5-15 minutos para criar urgência
    const totalSeconds = Math.floor(Math.random() * 600) + 300 // 5-15 min
    const days = 0
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const seconds = totalSeconds % 60
    
    return { days, hours, minutes, seconds }
  }

  const [timeLeft, setTimeLeft] = useState(getInitialTime)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { days: prev.days, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        // Quando acabar, reseta para novo tempo (cria urgência constante)
        return getInitialTime()
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleCTAClick = () => {
    trackABConversion('hero_headline', variant)
    
    // Rastrear clique no CTA
    if (typeof window !== 'undefined') {
      if ((window as any).dataLayer) {
        ;(window as any).dataLayer.push({
          event: 'cta_click',
          location: 'hero',
          variant: variant
        })
      }
      
      if ((window as any).trackMetaEvent) {
        ;(window as any).trackMetaEvent('InitiateCheckout', {
          content_name: 'Hero CTA',
          value: 1
        })
      }
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-gray-50 pt-20">
      <div className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl lg:text-7xl font-black text-black mb-6 leading-tight"
          >
            {headline.title}<br />
            <span className="text-red-600">{headline.subtitle}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-gray-700 mb-8 font-medium"
          >
            {headline.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-gradient-to-r from-red-600 to-red-700 text-white p-6 rounded-2xl mb-8 inline-block shadow-2xl"
          >
            <p className="text-lg font-bold mb-4">⚡ OFERTA POR TEMPO LIMITADO ⚡</p>
            <div className="flex gap-3 justify-center items-center">
              <div className="bg-black/30 rounded-lg p-4 min-w-[90px] backdrop-blur-sm">
                <div className="text-4xl font-black">{String(timeLeft.days).padStart(2, '0')}</div>
                <div className="text-sm font-semibold">Dias</div>
              </div>
              <span className="text-2xl font-bold">:</span>
              <div className="bg-black/30 rounded-lg p-4 min-w-[90px] backdrop-blur-sm">
                <div className="text-4xl font-black">{String(timeLeft.hours).padStart(2, '0')}</div>
                <div className="text-sm font-semibold">Horas</div>
              </div>
              <span className="text-2xl font-bold">:</span>
              <div className="bg-black/30 rounded-lg p-4 min-w-[90px] backdrop-blur-sm">
                <div className="text-4xl font-black">{String(timeLeft.minutes).padStart(2, '0')}</div>
                <div className="text-sm font-semibold">Minutos</div>
              </div>
              <span className="text-2xl font-bold">:</span>
              <div className="bg-black/30 rounded-lg p-4 min-w-[90px] backdrop-blur-sm">
                <div className="text-4xl font-black">{String(timeLeft.seconds).padStart(2, '0')}</div>
                <div className="text-sm font-semibold">Segundos</div>
              </div>
            </div>
          </motion.div>

          <motion.a
            id="cta"
            href={checkoutUrl}
            target={checkoutUrl.startsWith('#') ? undefined : '_blank'}
            rel={checkoutUrl.startsWith('#') ? undefined : 'noopener noreferrer'}
            onClick={handleCTAClick}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-red-600 text-white text-2xl font-black px-12 py-6 rounded-full shadow-2xl hover:bg-red-700 transition-all duration-300 mb-8"
          >
            QUERO TRINCAR AGORA 💪
          </motion.a>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="text-gray-600 text-sm"
          >
            ✅ Garantia de 7 dias • ✅ Acesso imediato • ✅ Sem mensalidade
          </motion.p>
        </div>
      </div>
    </section>
  )
}
