'use client'

import { motion } from 'framer-motion'

export default function WhatYouGet() {
  const items = [
    {
      icon: '📺',
      title: 'Lives de treino de Segunda a Sexta',
      description: 'Treinos ao vivo na plataforma, de segunda a sexta-feira, para você acompanhar em tempo real e manter a motivação alta com a comunidade.'
    },
    {
      icon: '🍽️',
      title: 'Cardápios elaborados por nutricionista',
      description: 'Planos alimentares para emagrecimento ou ganho de massa muscular, também nas versões vegetariana e vegana. Nutrição profissional ao seu alcance.'
    },
    {
      icon: '👥',
      title: 'Grupo Exclusivo',
      description: 'Acesso ao grupo exclusivo com Vivi Amato, Lê Teixeira e todos os participantes. Uma comunidade unida em busca dos mesmos objetivos.'
    },
    {
      icon: '🔥',
      title: '+50 TREINOS queima gordura',
      description: 'Mais de 50 treinos gravados prontos para acelerar o emagrecimento. Acesse quando quiser e treine no seu ritmo.'
    },
    {
      icon: '📱',
      title: 'Acesso online pelo celular ou computador',
      description: 'Plataforma online e aplicativo disponíveis. Acesse seus treinos e materiais de qualquer lugar, a qualquer hora.'
    },
    {
      icon: '⏱️',
      title: 'Acesso por 75 dias ou 6 meses',
      description: 'Acesso por 75 dias no plano único e 6 meses no semestral. Todo o conteúdo disponível durante o período do seu plano.'
    },
    {
      icon: '🧠',
      title: 'Aulas de treinamento mental',
      description: 'Conteúdo exclusivo sobre mudança de hábitos e mentalidade. Aprenda as estratégias mentais para manter a consistência e alcançar seus objetivos.'
    }
  ]

  return (
    <section id="o-que-voce-recebe" className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            O QUE VOCÊ VAI <span className="text-red-600">RECEBER</span>?
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Um programa completo com tudo que você precisa para transformar seu corpo em casa.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {items.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="text-5xl mb-4">{item.icon}</div>
              <h3 className="text-xl font-black text-black mb-3">{item.title}</h3>
              <p className="text-gray-700 leading-relaxed">{item.description}</p>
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
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-red-600 text-white text-xl font-black px-8 py-4 rounded-full hover:bg-red-700 transition-all"
          >
            QUERO ACESSO COMPLETO AGORA 💪
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
