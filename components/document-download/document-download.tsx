'use client'

import { useState, useEffect, useCallback, Suspense, lazy } from 'react'
import { AnimatedCard } from '@/components/ui/animated-card'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedText } from '@/components/ui/animated-text'
import { motion } from 'framer-motion'
import remarkGfm from 'remark-gfm'

// Lazy load heavy markdown components
const ReactMarkdown = lazy(() => import('react-markdown'))

interface DocumentDownloadProps {
  sessionId: string
}

export function DocumentDownload({ sessionId }: DocumentDownloadProps) {
  const [brd, setBrd] = useState<string>('')
  const [tdd, setTdd] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!sessionId) return

    const fetchDocuments = async () => {
      try {
        setLoading(true)
        setError(null)
        const response = await fetch(`/api/brd/${sessionId}`)
        if (!response.ok) throw new Error('Failed to fetch documents')

        const data = await response.json()
        const brdDoc = data.generatedDocuments?.find((d: { document_type: string }) => d.document_type === 'brd')
        const tddDoc = data.generatedDocuments?.find((d: { document_type: string }) => d.document_type === 'tdd')

        if (brdDoc) setBrd(brdDoc.content)
        if (tddDoc) setTdd(tddDoc.content)

        if (!brdDoc && !tddDoc) {
          setError('No documents found. Please complete the workflow to generate documents.')
        }
      } catch (err) {
        console.error('Error fetching documents:', err)
        setError(err instanceof Error ? err.message : 'Failed to load documents')
      } finally {
        setLoading(false)
      }
    }

    fetchDocuments()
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
      <div className="text-center py-12">
        <motion.div
          className="rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <AnimatedText variant="p" className="text-gray-600">
          Loading documents...
        </AnimatedText>
      </div>
    )
  }

  if (error) {
    return (
      <AnimatedCard>
        <div className="text-center py-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <svg className="w-8 h-8 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </motion.div>
          <AnimatedText variant="p" className="text-gray-700 mb-4">
            {error}
          </AnimatedText>
          <AnimatedButton
            onClick={() => window.location.reload()}
            variant="outline"
          >
            Retry
          </AnimatedButton>
        </div>
      </AnimatedCard>
    )
  }

  if (!brd && !tdd) {
    return (
      <AnimatedCard>
        <div className="text-center py-8">
          <AnimatedText variant="p" className="text-yellow-800">
            No documents found. Please complete the workflow to generate documents.
          </AnimatedText>
        </div>
      </AnimatedCard>
    )
  }

  return (
    <div className="space-y-4">
      <AnimatedText variant="h3" className="text-black mb-3 text-lg">
        Generated Documents
      </AnimatedText>

      {brd && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 mb-2">
            <AnimatedText variant="h3" className="text-black text-sm sm:text-base">
              Completed BRD
            </AnimatedText>
            <AnimatedButton
              onClick={() => downloadMarkdown(brd, 'completed-brd.md')}
              variant="gradient"
              className="w-full sm:w-auto"
            >
              <motion.span
                className="flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download BRD
              </motion.span>
            </AnimatedButton>
          </div>
          <AnimatedCard>
            <div className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-gray-900 max-h-64 overflow-y-auto p-2">
              <Suspense fallback={<div className="p-2">Loading markdown...</div>}>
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
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 mb-2">
            <AnimatedText variant="h3" className="text-black text-sm sm:text-base">
              Technical Design Document (TDD)
            </AnimatedText>
            <AnimatedButton
              onClick={() => downloadMarkdown(tdd, 'tdd.md')}
              variant="gradient"
              className="w-full sm:w-auto"
            >
              <motion.span
                className="flex items-center justify-center gap-2"
                whileHover={{ scale: 1.05 }}
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Download TDD
              </motion.span>
            </AnimatedButton>
          </div>
          <AnimatedCard>
            <div className="prose prose-sm max-w-none prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-code:text-gray-900 max-h-64 overflow-y-auto p-2">
              <Suspense fallback={<div className="p-2">Loading markdown...</div>}>
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{tdd}</ReactMarkdown>
              </Suspense>
            </div>
          </AnimatedCard>
        </motion.div>
      )}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-green-50 border border-green-200 rounded-lg p-3"
      >
        <div className="flex items-center gap-2">
          <motion.svg
            className="w-5 h-5 text-green-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </motion.svg>
          <div>
            <AnimatedText variant="p" className="text-green-800 font-medium">
              Documents Generated Successfully!
            </AnimatedText>
            <AnimatedText variant="span" className="text-green-700">
              You can download both documents or continue to make changes.
            </AnimatedText>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

