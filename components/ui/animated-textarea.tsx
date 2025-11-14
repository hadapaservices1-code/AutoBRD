'use client'

import { motion } from 'framer-motion'
import { TextareaHTMLAttributes, forwardRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface AnimatedTextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'onAnimationStart' | 'onAnimationEnd' | 'onDrag' | 'onDragEnd' | 'onDragStart'> {
  label?: React.ReactNode
  error?: string
}

export const AnimatedTextarea = forwardRef<HTMLTextAreaElement, AnimatedTextareaProps>(
  ({ label, error, className, onFocus, onBlur, ...props }, ref) => {
    const [isFocused, setIsFocused] = useState(false)

    return (
      <div className="space-y-2">
        {label && (
          <label className="block text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <motion.div
          className="relative"
          animate={{
            scale: isFocused ? 1.01 : 1,
          }}
          transition={{ duration: 0.2 }}
          style={{
            // Allow CSS transforms to override if needed
            transformOrigin: 'center',
          }}
        >
          <motion.textarea
            ref={ref}
            className={cn(
              'w-full px-4 py-2.5 border-2 rounded-lg resize-none',
              'bg-white text-gray-900 placeholder:text-gray-400',
              'focus:outline-none',
              'transition-all duration-200',
              // Conditional classes - can be overridden by className prop
              isFocused
                ? 'border-blue-500 shadow-md shadow-blue-500/10'
                : 'border-gray-300 hover:border-gray-400',
              error && 'border-red-500 focus:border-red-500',
              // Custom className comes last to allow overrides
              className
            )}
            onFocus={(e) => {
              setIsFocused(true)
              onFocus?.(e)
            }}
            onBlur={(e) => {
              setIsFocused(false)
              onBlur?.(e)
            }}
            {...props}
          />
        </motion.div>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-sm text-red-600"
          >
            {error}
          </motion.p>
        )}
      </div>
    )
  }
)

AnimatedTextarea.displayName = 'AnimatedTextarea'

