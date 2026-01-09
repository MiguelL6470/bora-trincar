'use client'

import { motion } from 'framer-motion'

const features = [
  {
    title: 'Treinos Progressivos',
    description: 'Programas de treino adaptados ao seu nível, evoluindo conforme você ganha força e resistência.',
    image: '💪',
  },
  {
    title: 'Planos de Nutrição',
    description: 'Receitas e orientações nutricionais para acelerar seus resultados e manter sua saúde.',
    image: '🥗',
  },
  {
    title: 'Aulas em Vídeo',
    description: 'Acompanhamento passo a passo com vídeos explicativos de todos os exercícios.',
    image: '📹',
  },
  {
    title: 'Comunidade Exclusiva',
    description: 'Acesso a grupo fechado com outras pessoas na mesma jornada de transformação.',
    image: '👥',
  },
]

export default function Features() {
  return (
    <section id="funcionalidades" className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold font-display text-gray-900 mb-4">
            O Que Você Vai <span className="text-primary-600">Receber</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Tudo que precisa para ter sucesso na sua transformação
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="flex gap-6"
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <div className="flex-shrink-0">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-accent-500 rounded-xl flex items-center justify-center text-4xl">
                  {feature.image}
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

