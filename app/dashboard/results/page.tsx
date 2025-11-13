'use client'

import { useState, useEffect, Suspense, lazy, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedCard } from '@/components/ui/animated-card'
import { AnimatedText } from '@/components/ui/animated-text'
import { motion } from 'framer-motion'
import remarkGfm from 'remark-gfm'

// Lazy load heavy markdown components
const ReactMarkdown = lazy(() => import('react-markdown'))

function ResultsContent() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('sessionId')
  const [brd, setBrd] = useState<string>('')
  const [tdd, setTdd] = useState<string>('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!sessionId) return

    const fetchResults = async () => {
      try {
        const response = await fetch(`/api/brd/${sessionId}`)
        if (!response.ok) throw new Error('Failed to fetch results')

        const data = await response.json()
        const brdDoc = data.generatedDocuments?.find((d: { document_type: string }) => d.document_type === 'brd')
        const tddDoc = data.generatedDocuments?.find((d: { document_type: string }) => d.document_type === 'tdd')

        if (brdDoc) setBrd(brdDoc.content)
        if (tddDoc) setTdd(tddDoc.content)
      } catch (error) {
        console.error('Error fetching results:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchResults()
  }, [sessionId])

  const downloadMarkdown = useCallback((content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/markdown' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
  }, [])

  if (loading) {
    return (
      <AnimatedBackground variant="gradient">
        <div className="min-h-screen p-8 flex items-center justify-center">
          <div className="text-center">
            <motion.div
              className="rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            />
            <p className="text-gray-600">Loading documents...</p>
          </div>
        </div>
      </AnimatedBackground>
    )
  }

  if (!brd && !tdd) {
    return (
      <AnimatedBackground variant="gradient">
        <div className="min-h-screen p-8 flex items-center justify-center">
          <div className="max-w-6xl mx-auto">
            <AnimatedCard className="text-center">
              <p className="text-yellow-800">No documents found. Please complete the workflow to generate documents.</p>
            </AnimatedCard>
          </div>
        </div>
      </AnimatedBackground>
    )
  }

  return (
    <AnimatedBackground variant="grid">
      <div className="min-h-screen p-8">
        <div className="max-w-6xl mx-auto">
          <AnimatedText variant="h1" className="mb-8 text-gray-900">
            Generated Documents
          </AnimatedText>
          
          <div className="space-y-8">
            {brd && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <AnimatedText variant="h2" className="text-gray-900">Completed BRD</AnimatedText>
                  <AnimatedButton
                    onClick={() => downloadMarkdown(brd, 'completed-brd.md')}
                    variant="gradient"
                  >
                    Download BRD
                  </AnimatedButton>
                </div>
                <AnimatedCard>
                  <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-gray-900">
                    <Suspense fallback={<div className="p-4">Loading markdown...</div>}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{brd}</ReactMarkdown>
                    </Suspense>
                  </div>
                </AnimatedCard>
              </motion.div>
            )}

            {tdd && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="flex justify-between items-center mb-4">
                  <AnimatedText variant="h2" className="text-gray-900">Technical Design Document (TDD)</AnimatedText>
                  <AnimatedButton
                    onClick={() => downloadMarkdown(tdd, 'tdd.md')}
                    variant="gradient"
                  >
                    Download TDD
                  </AnimatedButton>
                </div>
                <AnimatedCard>
                  <div className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-gray-900">
                    <Suspense fallback={<div className="p-4">Loading markdown...</div>}>
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>{tdd}</ReactMarkdown>
                    </Suspense>
                  </div>
                </AnimatedCard>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </AnimatedBackground>
  )
}

export default function ResultsPage() {
  return (
    <Suspense fallback={<div className="p-8">Loading...</div>}>
      <ResultsContent />
    </Suspense>
  )
}

