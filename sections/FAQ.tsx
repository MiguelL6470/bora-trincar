'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    question: 'Preciso ter experiência com exercícios?',
    answer: 'Não! O programa é adaptado para todos os níveis, desde iniciantes até avançados. Você começa no seu nível e evolui no seu ritmo.',
  },
  {
    question: 'Preciso de equipamentos caros?',
    answer: 'Não é necessário. Os treinos podem ser feitos com o peso do corpo e alguns itens básicos que você já tem em casa.',
  },
  {
    question: 'Quanto tempo levo para ver resultados?',
    answer: 'Os primeiros resultados geralmente aparecem nas primeiras 2-4 semanas, dependendo da sua dedicação e comprometimento com o programa.',
  },
  {
    question: 'O programa funciona para homens e mulheres?',
    answer: 'Sim! O programa é adaptável e funciona para pessoas de todos os gêneros e idades. As orientações são personalizáveis.',
  },
  {
    question: 'Posso cancelar e receber reembolso?',
    answer: 'Sim! Oferecemos garantia de 7 dias. Se não ficar satisfeito, você pode solicitar o reembolso total através da plataforma.',
  },
  {
    question: 'Como funciona o acesso ao conteúdo?',
    answer: 'Após a compra, você recebe acesso imediato à plataforma através do seu e-mail. Todo o conteúdo fica disponível para você assistir quando e onde quiser.',
  },
]

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="section-padding bg-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            Perguntas <span className="text-primary-600">Frequentes</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tire suas dúvidas antes de começar
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="mb-4 border border-gray-200 rounded-lg overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between bg-gray-50 hover:bg-gray-100 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-gray-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-600 transition-transform ${openIndex === index ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 text-gray-600 bg-white">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

