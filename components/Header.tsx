'use client'

import { motion } from 'framer-motion'

export default function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-md"
    >
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <motion.a
          href="/"
          whileHover={{ scale: 1.05 }}
          className="flex items-center"
        >
          <span className="text-2xl font-black text-black">
            <span className="text-red-600">BORA</span>
            <span className="text-black"> TRINCAR</span>
          </span>
        </motion.a>
        <motion.a
          href="#cta"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-red-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-red-700 transition-colors"
        >
          QUERO TRINCAR AGORA 💪
        </motion.a>
      </nav>
    </motion.header>
  )
}

