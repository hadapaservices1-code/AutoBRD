import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { BRDRepository } from '@/lib/repositories/brd-repository'

// Set route config
export const dynamic = 'force-dynamic'
export const revalidate = 0

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const { sessionId } = await params
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const repository = new BRDRepository()
    const session = await repository.getSession(sessionId)

    if (!session || session.user_id !== user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    const [document, analysis, expectations, responses, generatedDocs] = await Promise.all([
      repository.getDocument(sessionId),
      repository.getAnalysis(sessionId),
      repository.getExpectations(sessionId),
      repository.getResponses(sessionId),
      repository.getGeneratedDocuments(sessionId),
    ])

    return NextResponse.json({
      session,
      document,
      analysis,
      expectations,
      responses,
      generatedDocuments: generatedDocs,
    }, {
      headers: {
        'Cache-Control': 'private, no-cache, no-store, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    console.error('Get session error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to get session' },
      { status: 500 }
    )
  }
}

