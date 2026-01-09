'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import OptimizedImage from './OptimizedImage'

export default function Testimonials() {
  const testimonials = [
    {
      name: 'João Santos',
      age: 28,
      result: 'Ganhou 12kg de massa magra',
      text: 'Como tinha pouco espaço em casa, pensei que não conseguiria. Mas o método Bora Trincar me mostrou que dá pra trincar sem academia. Os treinos são progressivos e o suporte é sensacional!',
      image: '/joao.jpg'
    },
    {
      name: 'Ana Costa',
      age: 35,
      result: 'Reduziu 25cm de cintura',
      text: 'Após 3 filhos, minha barriga era minha maior insegurança. Hoje, 6 meses depois, estou mais forte e confiante do que jamais imaginei. O grupo VIP faz toda a diferença!',
      image: '/ana.jpg'
    },
    {
      name: 'Patricia Lima',
      age: 29,
      result: 'Perdeu 15kg e ganhou músculos',
      text: 'Em apenas 3 meses vi resultados que nunca consegui em academia. A rotina em casa é perfeita e o suporte é incrível. Recomendo para todos!',
      image: '/patricialima.jpg'
    },
    {
      name: 'Roberto Alves',
      age: 45,
      result: 'Reduziu 30cm de cintura',
      text: 'Aos 45 anos, pensei que não conseguiria mais. Mas o programa me mostrou que nunca é tarde. Hoje me sinto melhor do que há 20 anos!',
      image: '/roberto.png'
    }
  ]

  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  // Auto-play carrossel (muda a cada 5 segundos)
  useEffect(() => {
    if (!isAutoPlaying) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => {
        // Avança de 2 em 2 (2 depoimentos por vez)
        // Garante que não ultrapasse o limite
        const maxIndex = testimonials.length - (testimonials.length % 2 === 0 ? 2 : 1)
        const next = prev + 2
        return next > maxIndex ? 0 : next
      })
    }, 5000)

    return () => clearInterval(interval)
  }, [isAutoPlaying, testimonials.length])

  const goToSlide = (slideIndex: number) => {
    // slideIndex é o índice do slide (0, 1, 2...), multiplica por 2 para índice do array
    setCurrentIndex(slideIndex * 2)
    setIsAutoPlaying(false)
    // Retoma auto-play após 10 segundos de inatividade
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const nextSlide = () => {
    setCurrentIndex((prev) => {
      const maxIndex = testimonials.length - (testimonials.length % 2 === 0 ? 2 : 1)
      const next = prev + 2
      return next > maxIndex ? 0 : next
    })
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => {
      const prevIndex = prev - 2
      return prevIndex < 0 ? Math.max(0, testimonials.length - (testimonials.length % 2 === 0 ? 2 : 1)) : prevIndex
    })
    setIsAutoPlaying(false)
    setTimeout(() => setIsAutoPlaying(true), 10000)
  }

  return (
    <section id="depoimentos" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            Será que é possível ter <span className="text-red-600">resultados em casa</span>?
          </h2>
          <p className="text-xl text-gray-700 mb-6">
            Veja só alguns resultados de alunos do Bora Trincar que treinaram somente em casa
          </p>
        </motion.div>

        {/* Carrossel de Testemunhos */}
        <div className="relative max-w-6xl mx-auto">
          <div className="overflow-hidden rounded-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
                className="grid md:grid-cols-2 gap-8"
              >
                {testimonials.slice(currentIndex, Math.min(currentIndex + 2, testimonials.length)).map((testimonial, idx) => (
                  <div
                    key={`${testimonial.name}-${currentIndex}-${idx}`}
                    className="bg-gray-50 rounded-2xl p-6 shadow-lg"
                  >
                    <div className="bg-gray-200 rounded-lg h-48 mb-4 flex items-center justify-center relative overflow-hidden">
                      <OptimizedImage
                        src={testimonial.image}
                        alt={`${testimonial.name} - Antes e Depois`}
                        fill
                        className="rounded-lg"
                        loading="lazy"
                      />
                    </div>
                    <div className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold mb-4 inline-block">
                      {testimonial.result}
                    </div>
                    <p className="text-gray-700 mb-4 italic">&ldquo;{testimonial.text}&rdquo;</p>
                    <div className="border-t pt-4">
                      <p className="font-bold text-black">{testimonial.name}</p>
                      <p className="text-gray-600 text-sm">{testimonial.age} anos</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controles do Carrossel */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prevSlide}
              className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors"
              aria-label="Anterior"
            >
              ←
            </button>
            
            {/* Indicadores */}
            <div className="flex gap-2">
              {Array.from({ length: Math.ceil(testimonials.length / 2) }).map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => goToSlide(idx * 2)}
                  className={`h-2 rounded-full transition-all ${
                    Math.floor(currentIndex / 2) === idx
                      ? 'bg-red-600 w-8'
                      : 'bg-gray-300 w-2'
                  }`}
                  aria-label={`Ir para slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextSlide}
              className="bg-red-600 text-white p-3 rounded-full hover:bg-red-700 transition-colors"
              aria-label="Próximo"
            >
              →
            </button>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-600 mb-6">
            Mais de <span className="text-red-600 font-bold text-2xl">15.000</span> pessoas já transformaram suas vidas
          </p>
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-red-600 text-white text-xl font-black px-8 py-4 rounded-full hover:bg-red-700 transition-all"
          >
            QUERO MEUS RESULTADOS AGORA 💪
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
