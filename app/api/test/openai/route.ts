import { NextResponse } from 'next/server'
import { testOpenAIConnection } from '@/lib/services/openai-service'

/**
 * Test endpoint to check OpenAI API connection and available models
 * GET /api/test/openai
 */
export async function GET() {
  try {
    const result = await testOpenAIConnection()
    return NextResponse.json(result, { 
      status: result.success ? 200 : 500 
    })
  } catch (error) {
    return NextResponse.json(
      { 
        success: false, 
        message: 'Failed to test OpenAI connection',
        error: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}




