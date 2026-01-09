'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'Iniciantes conseguem fazer o desafio?',
      answer: 'Sim, os treinos tem adaptações para todos os níveis de treinamento. Do iniciante ao avançado, cada exercício tem versões adaptadas para o seu nível.'
    },
    {
      question: 'Quantas horas por dia são necessárias com a prática?',
      answer: 'Em média 40 minutos a 1 hora por dia. Os treinos são eficientes e pensados para caber na sua rotina, mesmo com uma agenda corrida.'
    },
    {
      question: 'Para quem serve o Bora Trincar?',
      answer: 'Para qualquer pessoa que queira transformar seu corpo. Emagrecer, definir ou ganhar massa muscular. O programa se adapta ao seu objetivo específico.'
    },
    {
      question: 'A partir do momento que eu compro, em quanto tempo eu recebo o conteúdo?',
      answer: 'Assim que seu pagamento é identificado imediatamente recebe o acesso a plataforma com as informações iniciais. Acesso instantâneo após confirmação do pagamento.'
    },
    {
      question: 'Como eu vejo os treinos ao vivo?',
      answer: 'Assim que efetua o pagamento receberá o acesso à plataforma em seu email. A partir daí basta acessar o módulo de treinos no horário do treino ao vivo (8am) e acompanhar.'
    },
    {
      question: 'Precisa de equipamento?',
      answer: 'Se você tiver pesinhos ou elásticos serão utilizados. Caso não tenha ensinaremos como utilizar pesos adaptados como galões, mochilas, garrafas entre outros. Será possível treinar de qualquer maneira.'
    }
  ]

  return (
    <section id="faq" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            PERGUNTAS <span className="text-red-600">FREQUENTES</span> RESPONDIDAS
          </h2>
          <p className="text-xl text-gray-700">
            Tire todas as suas dúvidas antes de começar sua transformação
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="mb-4 bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-bold text-black text-lg pr-4">{faq.question}</span>
                <motion.span
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  className="text-red-600 text-2xl font-black flex-shrink-0"
                >
                  ▼
                </motion.span>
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
                    <div className="px-6 py-4 text-gray-700 leading-relaxed border-t border-gray-100">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <p className="text-gray-700 mb-6 text-lg">
            Ainda tem dúvidas? Entre em contato pelo grupo VIP ou pelo email de suporte.
          </p>
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-red-600 text-white text-xl font-black px-8 py-4 rounded-full hover:bg-red-700 transition-all"
          >
            QUERO COMEÇAR AGORA 💪
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
