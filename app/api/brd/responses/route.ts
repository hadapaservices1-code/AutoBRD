import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { BRDRepository } from '@/lib/repositories/brd-repository'
import { clientResponsesSchema } from '@/lib/validators/brd-schemas'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId, responses } = body

    if (!sessionId) {
      return NextResponse.json(
        { error: 'Session ID is required' },
        { status: 400 }
      )
    }

    if (!responses || !Array.isArray(responses) || responses.length === 0) {
      return NextResponse.json(
        { error: 'Responses array is required and must not be empty' },
        { status: 400 }
      )
    }

    // Validate that all responses have content
    const emptyResponses = responses.filter(r => !r.response || r.response.trim() === '')
    if (emptyResponses.length > 0) {
      return NextResponse.json(
        { error: 'All questions must be answered. Please provide responses for all questions.' },
        { status: 400 }
      )
    }

    const validated = clientResponsesSchema.parse({ responses })

    const repository = new BRDRepository()
    const session = await repository.getSession(sessionId)

    if (!session || session.user_id !== user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    await repository.saveResponses(
      sessionId,
      validated.responses
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Responses error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save responses' },
      { status: 500 }
    )
  }
}

