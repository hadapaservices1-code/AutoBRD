'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedInput } from './animated-input'
import { AnimatedTextarea } from './animated-textarea'
import { AnimatedButton } from './animated-button'
import { AnimatedText } from './animated-text'
import { cn } from '@/lib/utils'

interface FormField {
  name: string
  label: string
  type?: 'text' | 'email' | 'password' | 'textarea' | 'tel' | 'number'
  placeholder?: string
  required?: boolean
  rows?: number
  validation?: (value: string) => string | null
}

interface ReactBitsFormProps {
  fields: FormField[]
  onSubmit: (data: Record<string, string>) => Promise<void> | void
  submitLabel?: string
  isLoading?: boolean
  className?: string
  title?: string
  description?: string
}

export function ReactBitsForm({
  fields,
  onSubmit,
  submitLabel = 'Submit',
  isLoading = false,
  className,
  title,
  description,
}: ReactBitsFormProps) {
  const [formData, setFormData] = useState<Record<string, string>>({})
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})

  const handleChange = (name: string, value: string) => {
    setFormData((prev) => ({ ...prev, [name]: value }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }

    // Validate on change if field was touched
    if (touched[name] && fields.find(f => f.name === name)?.validation) {
      const field = fields.find(f => f.name === name)
      const error = field?.validation?.(value) || null
      if (error) {
        setErrors((prev) => ({ ...prev, [name]: error }))
      }
    }
  }

  const handleBlur = (name: string) => {
    setTouched((prev) => ({ ...prev, [name]: true }))
    
    const field = fields.find(f => f.name === name)
    if (field?.validation) {
      const error = field.validation(formData[name] || '')
      if (error) {
        setErrors((prev) => ({ ...prev, [name]: error }))
      }
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    // Validate all fields
    const newErrors: Record<string, string> = {}
    fields.forEach((field) => {
      const value = formData[field.name] || ''
      
      if (field.required && !value.trim()) {
        newErrors[field.name] = `${field.label} is required`
      } else if (field.validation) {
        const error = field.validation(value)
        if (error) {
          newErrors[field.name] = error
        }
      }
    })

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      // Mark all fields as touched
      const allTouched: Record<string, boolean> = {}
      fields.forEach(f => { allTouched[f.name] = true })
      setTouched(allTouched)
      return
    }

    try {
      await onSubmit(formData)
    } catch (error) {
      console.error('Form submission error:', error)
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit}
      className={cn('space-y-6', className)}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {title && (
        <AnimatedText variant="h2" className="text-gray-900">
          {title}
        </AnimatedText>
      )}
      
      {description && (
        <AnimatedText variant="p" className="text-gray-600" delay={0.1}>
          {description}
        </AnimatedText>
      )}

      <div className="space-y-5">
        {fields.map((field, index) => {
          const FieldComponent = field.type === 'textarea' ? AnimatedTextarea : AnimatedInput
          
          return (
            <motion.div
              key={field.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <FieldComponent
                label={
                  <>
                    {field.label}
                    {field.required && <span className="text-red-500 ml-1">*</span>}
                  </>
                }
                type={field.type === 'textarea' ? undefined : field.type}
                placeholder={field.placeholder}
                value={formData[field.name] || ''}
                onChange={(e) => handleChange(field.name, e.target.value)}
                onBlur={() => handleBlur(field.name)}
                error={errors[field.name]}
                rows={field.type === 'textarea' ? field.rows || 4 : undefined}
              />
            </motion.div>
          )
        })}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: fields.length * 0.1 }}
      >
        <AnimatedButton
          type="submit"
          disabled={isLoading}
          className="w-full"
          variant="gradient"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <motion.svg
                className="w-5 h-5 mr-2"
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </motion.svg>
              Submitting...
            </span>
          ) : (
            submitLabel
          )}
        </AnimatedButton>
      </motion.div>
    </motion.form>
  )
}

