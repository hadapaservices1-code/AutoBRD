import OpenAI from 'openai'
import { callOpenAIMock } from './openai-service-mock'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

// Check if mock mode is enabled
const USE_MOCK = process.env.USE_OPENAI_MOCK === 'true'

/**
 * Gets the OpenAI model to use, with fallback chain:
 * 1. OPENAI_MODEL environment variable
 * 2. Default to gpt-4o (widely available)
 * 3. Fallback to gpt-3.5-turbo if gpt-4o fails
 */
function getModel(providedModel?: string): string {
  if (providedModel) {
    return providedModel
  }
  return process.env.OPENAI_MODEL || 'gpt-4o'
}

/**
 * Tests the OpenAI API connection and returns available model information
 */
export async function testOpenAIConnection(): Promise<{
  success: boolean
  message: string
  availableModels?: string[]
  error?: string
}> {
  // If mock mode is enabled, return mock success response
  if (USE_MOCK) {
    return {
      success: true,
      message: 'Mock mode enabled - using simulated OpenAI responses',
      availableModels: ['mock-gpt-4o', 'mock-gpt-3.5-turbo'],
    }
  }

  if (!process.env.OPENAI_API_KEY) {
    return {
      success: false,
      message: 'OPENAI_API_KEY is not set in environment variables',
    }
  }

  try {
    // Try to list models (if API key has permission)
    try {
      const models = await openai.models.list()
      const modelIds = models.data.map(m => m.id).filter(id => 
        id.includes('gpt-4') || id.includes('gpt-3.5')
      )
      return {
        success: true,
        message: 'OpenAI API connection successful',
        availableModels: modelIds,
      }
    } catch {
      // If listing fails, try a simple completion test
      const testResponse = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: 'test' }],
        max_tokens: 5,
      })
      return {
        success: true,
        message: 'OpenAI API connection successful (tested with gpt-3.5-turbo)',
      }
    }
  } catch (error) {
    return {
      success: false,
      message: 'OpenAI API connection failed',
      error: error instanceof Error ? error.message : 'Unknown error',
    }
  }
}

export async function callOpenAI(
  prompt: string,
  model?: string,
  temperature: number = 0.3
): Promise<string> {
  // If mock mode is enabled, use mock service
  if (USE_MOCK) {
    console.log('🔧 Using OpenAI Mock Service (no API credits required)')
    return callOpenAIMock(prompt, model, temperature)
  }

  if (!process.env.OPENAI_API_KEY) {
    throw new Error('OPENAI_API_KEY is not set in environment variables')
  }

  const modelToUse = getModel(model)
  const fallbackModels = ['gpt-4o', 'gpt-4-turbo', 'gpt-3.5-turbo']
  let lastError: Error | null = null

  // Try the requested model first, then fallbacks
  const modelsToTry = modelToUse === fallbackModels[0] 
    ? [modelToUse] 
    : [modelToUse, ...fallbackModels.filter(m => m !== modelToUse)]

  for (const tryModel of modelsToTry) {
    try {
      const response = await openai.chat.completions.create({
        model: tryModel,
        messages: [
          {
            role: 'system',
            content: 'You are a senior technical and business analyst. Always respond with valid JSON when requested, or well-formatted markdown for documents.',
          },
          {
            role: 'user',
            content: prompt,
          },
        ],
        temperature,
        max_tokens: 8000, // Increased for detailed enterprise analysis
      }, {
        timeout: 120000, // 2 minute timeout for the entire request
      })

      // Log if we used a fallback model
      if (tryModel !== modelToUse) {
        console.warn(`Used fallback model ${tryModel} instead of ${modelToUse}`)
      }

      return response.choices[0]?.message?.content || ''
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      const errorMessage = lastError.message
      
      // If it's a 404 (model not found), try next model
      if (errorMessage.includes('404') || errorMessage.includes('does not exist')) {
        console.warn(`Model ${tryModel} not available, trying fallback...`)
        continue
      }
      
      // Handle quota/billing errors with helpful message
      if (errorMessage.includes('429') || errorMessage.includes('quota') || errorMessage.includes('billing')) {
        throw new Error(
          `OpenAI API quota exceeded. Please check your OpenAI account billing and usage limits. ` +
          `Visit https://platform.openai.com/account/billing to add credits or upgrade your plan. ` +
          `Original error: ${errorMessage}`
        )
      }
      
      // For other errors, throw immediately
      throw new Error(`OpenAI API call failed: ${errorMessage}`)
    }
  }

  // If all models failed, throw the last error
  throw new Error(
    `OpenAI API call failed: All models unavailable. Last error: ${lastError?.message || 'Unknown error'}. ` +
    `Tried models: ${modelsToTry.join(', ')}. ` +
    `Please check your API key permissions or set OPENAI_MODEL environment variable to a model you have access to.`
  )
}

export async function parseJSONResponse<T>(response: string): Promise<T> {
  try {
    // Try to extract JSON from markdown code blocks if present
    const jsonMatch = response.match(/```(?:json)?\s*(\{[\s\S]*\}|\[[\s\S]*\])\s*```/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1]) as T
    }
    return JSON.parse(response) as T
  } catch (error) {
    console.error('JSON Parse Error:', error, 'Response:', response)
    throw new Error(`Failed to parse JSON response: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

