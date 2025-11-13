import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { BRDRepository } from '@/lib/repositories/brd-repository'
import { customerExpectationSchema } from '@/lib/validators/brd-schemas'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId, expectations } = body

    const validated = customerExpectationSchema.parse(expectations)

    const repository = new BRDRepository()
    const session = await repository.getSession(sessionId)

    if (!session || session.user_id !== user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    await repository.saveExpectations({
      session_id: sessionId,
      expectations: validated,
    })

    await repository.updateSessionStatus(sessionId, 'collecting_responses')

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Expectations error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to save expectations' },
      { status: 500 }
    )
  }
}




