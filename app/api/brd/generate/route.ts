import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { BRDRepository } from '@/lib/repositories/brd-repository'
import { DocumentService } from '@/lib/services/document-service'

// Set route config for timeout (document generation can take time)
export const maxDuration = 300 // 5 minutes
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId } = body

    const repository = new BRDRepository()
    const session = await repository.getSession(sessionId)

    if (!session || session.user_id !== user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    // Get all required data
    const [document, analysis, expectations, responses] = await Promise.all([
      repository.getDocument(sessionId),
      repository.getAnalysis(sessionId),
      repository.getExpectations(sessionId),
      repository.getResponses(sessionId),
    ])

    if (!document || !analysis || !expectations) {
      return NextResponse.json(
        { error: 'Missing required data' },
        { status: 400 }
      )
    }

    const responsesMap = Object.fromEntries(
      responses.map(r => [r.question_id, r.response])
    )

    const documentService = new DocumentService()
    const { brd, tdd } = await documentService.generateBothDocuments(
      sessionId,
      document.raw_content || '',
      analysis,
      responsesMap,
      expectations.expectations
    )

    return NextResponse.json({ brd, tdd }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    console.error('Generation error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to generate documents' },
      { 
        status: 500,
        headers: {
          'Cache-Control': 'no-store',
        },
      }
    )
  }
}




