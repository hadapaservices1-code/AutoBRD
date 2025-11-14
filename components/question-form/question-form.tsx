'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { clientResponsesSchema } from '@/lib/validators/brd-schemas'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedTextarea } from '@/components/ui/animated-textarea'
import { AnimatedText } from '@/components/ui/animated-text'
import { AnimatedCard } from '@/components/ui/animated-card'
import { motion, AnimatePresence } from 'framer-motion'
import type { MissingInfoQuestion } from '@/types'

interface QuestionFormProps {
  questions: MissingInfoQuestion[]
  onSubmit: (responses: Record<string, string>) => Promise<void>
  isLoading?: boolean
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-300'
    case 'medium':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300'
    case 'low':
      return 'bg-green-100 text-green-800 border-green-300'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300'
  }
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    functional: 'bg-blue-100 text-blue-800',
    technical: 'bg-purple-100 text-purple-800',
    business: 'bg-indigo-100 text-indigo-800',
    security: 'bg-red-100 text-red-800',
    performance: 'bg-orange-100 text-orange-800',
    timeline: 'bg-pink-100 text-pink-800',
  }
  return colors[category] || 'bg-gray-100 text-gray-800'
}

export function QuestionForm({ questions, onSubmit, isLoading }: QuestionFormProps) {
  const { register, handleSubmit, formState: { errors } } = useForm<{
    responses: Array<{ question_id: string; response: string }>
  }>({
    resolver: zodResolver(clientResponsesSchema),
    defaultValues: {
      responses: questions.map(q => ({ question_id: q.id, response: '' })),
    },
  })

  const onFormSubmit = async (data: { responses: Array<{ question_id: string; response: string }> }) => {
    console.log('QuestionForm onFormSubmit called with', data.responses.length, 'responses')
    const responsesMap = Object.fromEntries(
      data.responses.map(r => [r.question_id, r.response])
    )
    console.log('Calling onSubmit with responsesMap:', Object.keys(responsesMap).length, 'keys')
    try {
      await onSubmit(responsesMap)
      console.log('onSubmit completed successfully')
    } catch (error) {
      console.error('onSubmit error:', error)
      throw error
    }
  }

  return (
    <motion.form
      onSubmit={handleSubmit(onFormSubmit)}
      className="space-y-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="mb-6">
        <AnimatedText variant="h3" className="mb-2 text-black text-lg">
          Review Questions
        </AnimatedText>
        <AnimatedText variant="p" className="text-gray-600 text-sm">
          Please provide detailed responses to help us complete your BRD analysis.
        </AnimatedText>
      </div>

      <div className="space-y-4">
        <AnimatePresence>
          {questions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: index * 0.1, duration: 0.3 }}
            >
              <AnimatedCard className="p-3 sm:p-4 md:p-5" hover={true}>
                <input
                  type="hidden"
                  {...register(`responses.${index}.question_id`)}
                  value={question.id}
                />
                
                {/* Question Header */}
                <div className="flex items-start justify-between mb-3 flex-col sm:flex-row sm:gap-2">
                  <div className="flex-1 min-w-0 w-full sm:w-auto">
                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                      <span className="text-base sm:text-lg font-semibold text-gray-900">
                        Q{index + 1}
                      </span>
                      {question.priority && (
                        <motion.span
                          className={`px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded border ${getPriorityColor(question.priority)}`}
                          whileHover={{ scale: 1.05 }}
                        >
                          {question.priority.toUpperCase()} Priority
                        </motion.span>
                      )}
                      {question.category && (
                        <motion.span
                          className={`px-1.5 sm:px-2 py-0.5 text-[10px] sm:text-xs font-medium rounded ${getCategoryColor(question.category)}`}
                          whileHover={{ scale: 1.05 }}
                        >
                          {question.category}
                        </motion.span>
                      )}
                    </div>
                    <AnimatedText variant="p" className="text-gray-900 font-medium mb-2 text-sm sm:text-base">
                      {question.question}
                    </AnimatedText>
                    {question.context && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex items-start gap-2 mt-2 p-2 bg-blue-50 rounded border border-blue-200"
                      >
                        <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-xs text-blue-800">{question.context}</p>
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* Answer Input */}
                <div className="mt-4">
                  <AnimatedTextarea
                    {...register(`responses.${index}.response`, { required: true })}
                    rows={3}
                    label={
                      <span className="text-sm font-medium text-gray-700">
                        Your Response <span className="text-red-500">*</span>
                      </span>
                    }
                    placeholder="Please provide a detailed answer..."
                    error={errors.responses?.[index]?.response?.message}
                    className="mt-2"
                  />
                </div>
              </AnimatedCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Submit Button */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: questions.length * 0.1 + 0.2 }}
        className="pt-4"
      >
        <AnimatedButton 
          type="submit" 
          disabled={isLoading} 
          className="w-full" 
          variant="gradient"
        >
          <motion.span
            className="flex items-center gap-2 justify-center"
            whileHover={{ scale: 1.02 }}
          >
            {isLoading ? (
              <>
                <motion.div
                  className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                />
                Saving Responses...
              </>
            ) : (
              <>
                Submit All Responses
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </>
            )}
          </motion.span>
        </AnimatedButton>
      </motion.div>
    </motion.form>
  )
}

