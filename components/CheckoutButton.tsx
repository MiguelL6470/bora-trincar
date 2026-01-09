'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface CheckoutButtonProps {
  href: string
  children: React.ReactNode
  className?: string
  variant?: 'primary' | 'secondary'
}


export default function CheckoutButton({ href, children, className = '', variant = 'primary' }: CheckoutButtonProps) {
  const baseClasses = variant === 'primary' ? 'btn-primary' : 'btn-secondary'

  return (
    <motion.a
      href={href}
      target={href.startsWith('#') ? undefined : '_blank'}
      rel={href.startsWith('#') ? undefined : 'noopener noreferrer'}
      className={`${baseClasses} ${className}`}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.a>
  )
}

