'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedTextProps {
  children: React.ReactNode
  className?: string
  variant?: 'h1' | 'h2' | 'h3' | 'p' | 'span'
  delay?: number
}

export function AnimatedText({ 
  children, 
  className, 
  variant = 'p',
  delay = 0 
}: AnimatedTextProps) {
  const variants = {
    h1: 'text-4xl font-bold',
    h2: 'text-3xl font-bold',
    h3: 'text-2xl font-semibold',
    p: 'text-base',
    span: 'text-sm',
  }

  const Tag = variant

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className="contents" // Allow parent to control layout
    >
      <Tag className={cn(variants[variant], className)}>
        {children}
      </Tag>
    </motion.div>
  )
}

