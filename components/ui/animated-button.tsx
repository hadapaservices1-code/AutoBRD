'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ButtonHTMLAttributes, forwardRef } from 'react'

interface AnimatedButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  variant?: 'default' | 'outline' | 'ghost' | 'gradient'
  size?: 'sm' | 'md' | 'lg'
  children: React.ReactNode
}

export const AnimatedButton = forwardRef<HTMLButtonElement, AnimatedButtonProps>(
  ({ variant = 'default', size = 'md', className, children, disabled, ...props }, ref) => {
    const baseStyles = 'inline-flex items-center justify-center rounded-lg font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-600 disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variants = {
      default: 'bg-slate-700 text-white hover:bg-slate-800 active:bg-slate-900 shadow-md hover:shadow-lg border border-slate-600/50',
      outline: 'border-2 border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-400 active:bg-slate-100 shadow-sm hover:shadow-md',
      ghost: 'text-slate-700 hover:bg-slate-100 active:bg-slate-200',
      gradient: 'bg-gradient-to-r from-slate-700 via-slate-800 to-slate-700 text-white hover:from-slate-800 hover:via-slate-900 hover:to-slate-800 active:from-slate-900 active:via-slate-950 active:to-slate-900 shadow-lg hover:shadow-xl border border-slate-600/30',
    }

    const sizes = {
      sm: 'h-9 px-4 text-sm',
      md: 'h-10 px-5 py-2.5 text-sm',
      lg: 'h-12 px-8 text-base',
    }

    return (
      <motion.button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        whileHover={!disabled ? { 
          scale: 1.01,
          transition: { duration: 0.2 }
        } : {}}
        whileTap={!disabled ? { 
          scale: 0.99,
          transition: { duration: 0.1 }
        } : {}}
        disabled={disabled}
        style={{
          // Allow CSS to override Framer Motion transforms when needed
          ...props.style,
        }}
        {...props}
      >
        <motion.span
          className="relative z-10 flex items-center gap-2"
          transition={{ duration: 0.2 }}
        >
          {children}
        </motion.span>
      </motion.button>
    )
  }
)

AnimatedButton.displayName = 'AnimatedButton'

