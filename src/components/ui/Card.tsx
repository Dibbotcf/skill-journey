'use client'

import { motion } from 'framer-motion'
import { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  hoverable?: boolean
  onClick?: () => void
}

export default function Card({ children, className = '', hoverable = false, onClick }: CardProps) {
  const baseClasses = 'bg-surface border border-border rounded-2xl overflow-hidden'
  
  if (hoverable || onClick) {
    return (
      <motion.div
        whileHover={{ y: -4, scale: 1.01 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onClick={onClick}
        className={`${baseClasses} shadow-soft hover:shadow-card-hover cursor-pointer ${className}`}
      >
        {children}
      </motion.div>
    )
  }

  return (
    <div className={`${baseClasses} shadow-soft ${className}`}>
      {children}
    </div>
  )
}
