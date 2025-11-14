'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  delay?: number
}

export function AnimatedCard({ children, className, hover = true, delay = 0 }: AnimatedCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={hover ? { y: -4, scale: 1.01 } : {}}
      className={cn(
        // Base styles - can be overridden
        'bg-white rounded-lg shadow-md p-4 sm:p-5 md:p-6',
        hover && 'transition-shadow duration-300 hover:shadow-xl',
        // Custom className comes last to allow full overrides
        className
      )}
      style={{
        // Ensure CSS can override transforms when needed
        willChange: 'auto',
      }}
    >
      {children}
    </motion.div>
  )
}

