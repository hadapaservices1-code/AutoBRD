'use client'

import Link from 'next/link'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedText } from '@/components/ui/animated-text'
import { AnimatedCard } from '@/components/ui/animated-card'
import { motion } from 'framer-motion'

export function HomeHero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      <AnimatedCard className="text-center p-6 sm:p-8" hover={true}>
        <motion.div
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
          className="mb-6"
        >
          <AnimatedText 
            variant="h1" 
            className="mb-4 text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-700 via-cyan-600 to-teal-700 bg-clip-text text-transparent"
          >
            AutoBRD
          </AnimatedText>
          <AnimatedText variant="p" className="text-gray-600 text-base sm:text-lg">
            Automated BRD Analysis & TDD Generation
          </AnimatedText>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-4"
        >
          <p className="text-gray-700 mb-6 text-sm sm:text-base">
            Transform your Business Requirements Documents into comprehensive, enterprise-grade BRDs and Technical Design Documents with AI-powered analysis.
          </p>
          
          <Link href="/dashboard" className="inline-block w-full sm:w-auto">
            <AnimatedButton 
              variant="gradient" 
              className="w-full sm:w-auto px-8 py-3 text-base"
            >
              <motion.span
                className="flex items-center gap-2 justify-center"
                whileHover={{ x: 2 }}
              >
                Go to Dashboard
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </motion.span>
            </AnimatedButton>
          </Link>
        </motion.div>
      </AnimatedCard>
    </motion.div>
  )
}

