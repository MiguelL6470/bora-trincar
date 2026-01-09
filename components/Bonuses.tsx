'use client'

import { motion } from 'framer-motion'

export default function Bonuses() {
  const bonuses = [
    {
      icon: '📚',
      title: '#BÔNUS 1 - Ebook Receitas Saudáveis',
      description: 'Receitas saudáveis para utilizar na sua rotina sem fugir da alimentação saudável. Receitas práticas e deliciosas para todos os dias.'
    },
    {
      icon: '📺',
      title: '#BÔNUS 2 - Lives com Especialistas',
      description: 'Lives com Vivi Amato, Lê Teixeira e Nutricionista Muriely Verdin para você tirar todas suas dúvidas em tempo real.'
    },
    {
      icon: '💆',
      title: '#BÔNUS 3 - Módulo Anti-DOR + 4 Aulas de pilates',
      description: '13 vídeos para prevenir e eliminar dores com fisioterapeuta Keyner Luiz. Mantenha seu corpo saudável e sem dores durante os treinos.'
    },
    {
      icon: '🤱',
      title: '#BÔNUS 4 - Aulas especiais para diástase',
      description: 'Aulas especiais para diástase com a fisioterapeuta Manu Pimentel. Conteúdo exclusivo para recuperação pós-parto.'
    }
  ]

  return (
    <section id="bonus" className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="bg-red-600 text-white px-6 py-3 rounded-full text-lg font-bold mb-6 inline-block">
            BÔNUS EXCLUSIVOS
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">
            E VAMOS TE DAR MAIS <span className="text-red-600">4 BÔNUS INCRÍVEIS</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Confira esses bônus incríveis que você irá receber se a inscrição for feita ainda hoje:
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {bonuses.map((bonus, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, rotate: 2 }}
              className="bg-gradient-to-br from-red-50 to-white rounded-xl p-6 border-2 border-red-200 shadow-lg hover:shadow-xl transition-shadow"
            >
              <motion.div
                animate={{ 
                  rotate: [0, 10, -10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  repeatDelay: 3
                }}
                className="text-5xl mb-4"
              >
                {bonus.icon}
              </motion.div>
              <h3 className="text-lg font-black text-black mb-2">{bonus.title}</h3>
              <p className="text-gray-700 text-sm leading-relaxed">{bonus.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-red-600 text-white rounded-2xl p-8 text-center max-w-4xl mx-auto"
        >
          <p className="text-2xl font-black mb-4">
            ⚠️ ESTES BÔNUS ESTÃO DISPONÍVEIS APENAS HOJE ⚠️
          </p>
          <p className="text-lg mb-6">
            Após encerrar esta oferta, os bônus não estarão mais disponíveis. Garanta o seu acesso agora!
          </p>
          <motion.a
            href="#cta"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block bg-white text-red-600 text-xl font-black px-8 py-4 rounded-full hover:bg-gray-100 transition-all"
          >
            QUERO MEUS BÔNUS AGORA 🎁
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
