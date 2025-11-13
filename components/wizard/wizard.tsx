'use client'

import { useState, ReactNode, useMemo, useEffect } from 'react'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedCard } from '@/components/ui/animated-card'
import { AnimatedText } from '@/components/ui/animated-text'
import { motion, AnimatePresence } from 'framer-motion'

interface WizardStep {
  id: string
  title: string
  component: ReactNode
}

interface WizardProps {
  steps: WizardStep[]
  onComplete?: () => void
  currentStep?: number
  onStepChange?: (step: number) => void
}

export function Wizard({ steps, onComplete, currentStep: controlledStep, onStepChange }: WizardProps) {
  const [internalStep, setInternalStep] = useState(0)
  const currentStep = controlledStep !== undefined ? controlledStep : internalStep
  
  // Sync internal step when controlled step changes
  useEffect(() => {
    if (controlledStep !== undefined) {
      setInternalStep(controlledStep)
    }
  }, [controlledStep])
  
  const setCurrentStep = (step: number) => {
    if (onStepChange) {
      onStepChange(step)
    } else {
      setInternalStep(step)
    }
  }

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    } else if (onComplete) {
      onComplete()
    }
  }

  const previous = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const progress = useMemo(() => {
    return ((currentStep + 1) / steps.length) * 100
  }, [currentStep, steps.length])

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      {/* React Bits Style Progress Header */}
      <div className="mb-4">
        <AnimatedText variant="h3" className="text-center mb-3 text-black text-lg">
          Step {currentStep + 1} of {steps.length}
        </AnimatedText>
        
        {/* Progress Bar */}
        <div className="relative w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mb-4">
          <motion.div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-indigo-600 via-blue-600 to-indigo-600 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <motion.div
              className="absolute inset-0 bg-white opacity-20"
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          </motion.div>
        </div>

        {/* Step Indicators */}
        <div className="flex items-center justify-between relative">
          {/* Background connector line */}
          <div className="absolute top-5 left-0 right-0 h-0.5 bg-slate-200 -z-0" />
          <motion.div
            className="absolute top-5 left-0 h-0.5 bg-gradient-to-r from-indigo-600 to-blue-600 -z-0"
            initial={{ width: 0 }}
            animate={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />

          {steps.map((step, index) => {
            const isActive = index === currentStep
            const isCompleted = index < currentStep
            const isUpcoming = index > currentStep

            return (
              <div key={step.id} className="flex flex-col items-center flex-1 relative z-10">
                {/* Step Circle */}
                <motion.div
                  className={`relative w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 ${
                    isActive
                      ? 'bg-gradient-to-br from-indigo-600 to-blue-700 text-white shadow-lg shadow-indigo-500/40 border border-indigo-500/50'
                      : isCompleted
                      ? 'bg-gradient-to-br from-emerald-600 to-emerald-700 text-white shadow-md border border-emerald-500/50'
                      : 'bg-slate-200 text-slate-500 border border-slate-300'
                  }`}
                  animate={{
                    scale: isActive ? [1, 1.1, 1] : 1,
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: isActive ? Infinity : 0,
                    repeatDelay: 1,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {/* Checkmark for completed steps */}
                  <AnimatePresence>
                    {isCompleted && (
                      <motion.svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ scale: 0, rotate: -180 }}
                        animate={{ scale: 1, rotate: 0 }}
                        exit={{ scale: 0, rotate: 180 }}
                        transition={{ duration: 0.3 }}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={3}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </AnimatePresence>

                  {/* Number for active/upcoming steps */}
                  {!isCompleted && (
                    <motion.span
                      animate={{ scale: isActive ? [1, 1.2, 1] : 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      {index + 1}
                    </motion.span>
                  )}

                  {/* Pulse animation for active step */}
                  {isActive && (
                    <motion.div
                      className="absolute inset-0 rounded-full bg-indigo-500"
                      animate={{
                        scale: [1, 1.4, 1.4],
                        opacity: [0.4, 0, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: 'easeOut',
                      }}
                    />
                  )}
                </motion.div>

                {/* Step Title */}
                <motion.div
                  className="mt-2 text-center"
                  animate={{
                    opacity: isActive || isCompleted ? 1 : 0.6,
                  }}
                >
                  <AnimatedText
                    variant="small"
                    className="font-medium text-xs text-black"
                  >
                    {step.title}
                  </AnimatedText>
                </motion.div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Step Content with React Bits Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ 
            duration: 0.4,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <AnimatedCard className="mb-4" hover={false}>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {steps[currentStep].component}
            </motion.div>
          </AnimatedCard>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Buttons with React Bits Style */}
      <motion.div 
        className="flex justify-between items-center gap-3 mt-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <AnimatedButton
          onClick={previous}
          disabled={currentStep === 0}
          variant="outline"
          className="min-w-[120px]"
        >
          <motion.span
            className="flex items-center gap-2"
            whileHover={{ x: -2 }}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Previous
          </motion.span>
        </AnimatedButton>

        <div className="flex-1 flex justify-center">
          <div className="flex gap-1">
            {steps.map((_, index) => (
              <motion.div
                key={index}
                className={`h-1.5 rounded-full ${
                  index === currentStep
                    ? 'w-8 bg-gradient-to-r from-indigo-600 to-blue-600'
                    : index < currentStep
                    ? 'w-1.5 bg-emerald-600'
                    : 'w-1.5 bg-slate-300'
                }`}
                animate={{
                  width: index === currentStep ? 32 : 6,
                }}
                transition={{ duration: 0.3 }}
              />
            ))}
          </div>
        </div>

        <AnimatedButton
          onClick={next}
          disabled={currentStep === steps.length - 1}
          variant="gradient"
          className="min-w-[120px]"
        >
          <motion.span
            className="flex items-center gap-2"
            whileHover={{ x: 2 }}
          >
            {currentStep === steps.length - 1 ? 'Complete' : 'Next'}
            {currentStep < steps.length - 1 && (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </motion.span>
        </AnimatedButton>
      </motion.div>
    </div>
  )
}

