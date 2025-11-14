'use client'

import { useState, useCallback, useMemo, useEffect } from 'react'
import { Wizard } from '@/components/wizard/wizard'
import { DocumentUpload } from '@/components/document-upload/document-upload'
import { QuestionForm } from '@/components/question-form/question-form'
import { AnalysisResults } from '@/components/analysis-results/analysis-results'
import { DocumentDownload } from '@/components/document-download/document-download'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { AnimatedTextarea } from '@/components/ui/animated-textarea'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedText } from '@/components/ui/animated-text'
import { motion } from 'framer-motion'
import type { BRDAnalysis, CustomerExpectation } from '@/types'

export default function DashboardPage() {
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [analysis, setAnalysis] = useState<BRDAnalysis | null>(null)
  const [expectations, setExpectations] = useState<CustomerExpectation['expectations']>({})
  const [isLoading, setIsLoading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState<string | null>(null)
  const [wizardStep, setWizardStep] = useState(0)
  const [shouldAdvanceAfterUpload, setShouldAdvanceAfterUpload] = useState(false)
  const [shouldAdvanceAfterResponses, setShouldAdvanceAfterResponses] = useState(false)
  const [shouldAdvanceAfterExpectations, setShouldAdvanceAfterExpectations] = useState(false)

  // Auto-advance after successful upload
  useEffect(() => {
    if (shouldAdvanceAfterUpload && analysis && wizardStep === 0) {
      setShouldAdvanceAfterUpload(false)
      const timer = setTimeout(() => {
        setWizardStep(1)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [shouldAdvanceAfterUpload, analysis, wizardStep])

  // Auto-advance after successful responses submission
  useEffect(() => {
    if (shouldAdvanceAfterResponses && wizardStep === 2) {
      setShouldAdvanceAfterResponses(false)
      const timer = setTimeout(() => {
        setWizardStep(3)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [shouldAdvanceAfterResponses, wizardStep])

  // Auto-advance after successful expectations save
  useEffect(() => {
    if (shouldAdvanceAfterExpectations && wizardStep === 3) {
      setShouldAdvanceAfterExpectations(false)
      const timer = setTimeout(() => {
        setWizardStep(4)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [shouldAdvanceAfterExpectations, wizardStep])

  const handleUpload = useCallback(async (file: File) => {
    setIsLoading(true)
    setUploadSuccess(null) // Clear any previous success message
    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/brd/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        // Try to extract error message from response
        let errorMessage = 'Upload failed'
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorMessage
        } catch {
          // If response is not JSON, use status text
          errorMessage = response.statusText || errorMessage
        }
        throw new Error(errorMessage)
      }

      const data = await response.json()
      
      if (!data.sessionId || !data.analysis) {
        throw new Error('Invalid response from server')
      }

      setSessionId(data.sessionId)
      setAnalysis(data.analysis)
      
      // Show success message
      setUploadSuccess('BRD uploaded and analyzed successfully!')
      
      // Trigger automatic step advancement
      setShouldAdvanceAfterUpload(true)
      
      // Auto-dismiss after 5 seconds
      setTimeout(() => {
        setUploadSuccess(null)
      }, 5000)
    } catch (error) {
      console.error('Upload error:', error)
      setShouldAdvanceAfterUpload(false)
      const errorMessage = error instanceof Error ? error.message : 'Failed to upload BRD'
      
      // Provide more helpful message for quota errors
      if (errorMessage.includes('quota') || errorMessage.includes('billing')) {
        alert(
          `OpenAI API Quota Exceeded\n\n` +
          `Your OpenAI API quota has been exceeded. To continue using the application:\n\n` +
          `1. Visit https://platform.openai.com/account/billing\n` +
          `2. Add payment method or purchase credits\n` +
          `3. Check your usage limits\n\n` +
          `Once your quota is restored, you can try uploading again.`
        )
      } else {
        alert(`Failed to upload BRD: ${errorMessage}`)
      }
    } finally {
      setIsLoading(false)
    }
  }, [])

  const handleExpectationsSubmit = useCallback(async () => {
    if (!sessionId) return

    setIsLoading(true)
    try {
      const response = await fetch('/api/brd/expectations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, expectations }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to save expectations')
      }

      // Now generate documents after all data is saved
      const generateResponse = await fetch('/api/brd/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId }),
      })

      if (!generateResponse.ok) {
        const errorData = await generateResponse.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to generate documents')
      }

      const { brd, tdd } = await generateResponse.json()
      
      // Show success message
      setUploadSuccess('Documents generated successfully!')
      
      // Trigger automatic step advancement
      setShouldAdvanceAfterExpectations(true)
    } catch (error) {
      console.error('Error:', error)
      setShouldAdvanceAfterExpectations(false)
      const errorMessage = error instanceof Error ? error.message : 'Failed to process'
      alert(`Error: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }, [sessionId, expectations])

  const handleResponsesSubmit = useCallback(async (responses: Record<string, string>) => {
    if (!sessionId) return

    setIsLoading(true)
    try {
      // Convert responses object to array format expected by API
      const responsesArray = Object.entries(responses).map(([question_id, response]) => ({
        question_id,
        response,
      }))

      const response = await fetch('/api/brd/responses', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sessionId, responses: responsesArray }),
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}))
        throw new Error(errorData.error || 'Failed to save responses')
      }

      // Responses saved successfully - trigger automatic step advancement
      setShouldAdvanceAfterResponses(true)
    } catch (error) {
      console.error('Error:', error)
      setShouldAdvanceAfterResponses(false)
      const errorMessage = error instanceof Error ? error.message : 'Failed to save responses'
      alert(`Failed to save responses: ${errorMessage}`)
    } finally {
      setIsLoading(false)
    }
  }, [sessionId])

  const steps = useMemo(() => [
    {
      id: 'upload',
      title: 'Upload BRD',
      component: (
        <DocumentUpload onUpload={handleUpload} isLoading={isLoading} />
      ),
    },
    {
      id: 'analysis',
      title: 'Analysis Results',
      component: analysis ? (
        <AnalysisResults analysis={analysis} />
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600">Please upload a BRD first to see analysis results.</p>
        </div>
      ),
    },
    {
      id: 'review',
      title: 'Review Questions',
      component: analysis ? (
        <QuestionForm
          questions={analysis.missing_info_questions}
          onSubmit={handleResponsesSubmit}
          isLoading={isLoading}
        />
      ) : (
        <p className="text-gray-900">Please upload a BRD first</p>
      ),
    },
    {
      id: 'expectations',
      title: 'Customer Expectations',
      component: (
        <div className="space-y-3">
          <AnimatedText variant="h3" className="text-black text-lg">Customer Expectations</AnimatedText>
          <div className="space-y-3">
            <AnimatedTextarea
              label="Performance"
              value={expectations.performance || ''}
              onChange={(e) => setExpectations({ ...expectations, performance: e.target.value })}
              rows={2}
              placeholder="Performance expectations..."
            />
            <AnimatedTextarea
              label="Scalability"
              value={expectations.scalability || ''}
              onChange={(e) => setExpectations({ ...expectations, scalability: e.target.value })}
              rows={2}
              placeholder="Scalability expectations..."
            />
            <AnimatedTextarea
              label="Security"
              value={expectations.security || ''}
              onChange={(e) => setExpectations({ ...expectations, security: e.target.value })}
              rows={2}
              placeholder="Security requirements..."
            />
            <AnimatedTextarea
              label="Timeline"
              value={expectations.timeline || ''}
              onChange={(e) => setExpectations({ ...expectations, timeline: e.target.value })}
              rows={2}
              placeholder="Timeline expectations..."
            />
            <AnimatedTextarea
              label="Other"
              value={expectations.other || ''}
              onChange={(e) => setExpectations({ ...expectations, other: e.target.value })}
              rows={2}
              placeholder="Other expectations..."
            />
          </div>
          <AnimatedButton
            onClick={handleExpectationsSubmit}
            disabled={isLoading}
            className="w-full"
            variant="gradient"
          >
            {isLoading ? 'Saving...' : 'Save Expectations'}
          </AnimatedButton>
        </div>
      ),
    },
    {
      id: 'download',
      title: 'Download Documents',
      component: sessionId ? (
        <DocumentDownload sessionId={sessionId} />
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-600">Please complete the previous steps first.</p>
        </div>
      ),
    },
  ], [analysis, isLoading, expectations, sessionId, handleUpload, handleResponsesSubmit, handleExpectationsSubmit])

  return (
    <AnimatedBackground variant="dots">
      <div className="min-h-screen py-4">
        {uploadSuccess && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-4xl mx-auto px-4 mb-3"
          >
            <div className="bg-green-50 border border-green-200 text-green-800 px-3 py-2 rounded-lg shadow-sm flex items-center justify-between text-sm">
              <div className="flex items-center">
                <motion.svg
                  className="w-5 h-5 text-green-600 mr-2"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </motion.svg>
                <span className="font-medium">{uploadSuccess}</span>
              </div>
              <button
                onClick={() => setUploadSuccess(null)}
                className="text-green-600 hover:text-green-800 ml-4 transition-colors"
                aria-label="Dismiss"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </motion.div>
        )}
        <Wizard 
          steps={steps} 
          currentStep={wizardStep}
          onStepChange={setWizardStep}
        />
      </div>
    </AnimatedBackground>
  )
}

