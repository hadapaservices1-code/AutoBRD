import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { BRDService } from '@/lib/services/brd-service'
import { BRDRepository } from '@/lib/repositories/brd-repository'
import { fileUploadSchema } from '@/lib/validators/brd-schemas'

// Set route config for timeout
export const maxDuration = 300 // 5 minutes for file upload and analysis
export const dynamic = 'force-dynamic'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Validate file
    fileUploadSchema.parse({ file })

    // Create session
    const repository = new BRDRepository()
    const session = await repository.createSession(user.id)

    // Upload and parse
    const brdService = new BRDService()
    const { content, documentId } = await brdService.uploadAndParseBRD(
      session.id,
      file,
      user.id
    )

    // Start analysis
    const analysis = await brdService.analyzeBRD(content, session.id)

    return NextResponse.json({
      sessionId: session.id,
      documentId,
      analysis,
    }, {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch (error) {
    console.error('Upload error:', error)
    
    // Provide more detailed error messages
    let errorMessage = 'Upload failed'
    if (error instanceof Error) {
      errorMessage = error.message
    } else if (typeof error === 'object' && error !== null && 'message' in error) {
      errorMessage = String(error.message)
    }
    
    // Determine appropriate status code
    let statusCode = 500
    if (errorMessage.includes('Unauthorized') || errorMessage.includes('No file')) {
      statusCode = errorMessage.includes('Unauthorized') ? 401 : 400
    } else if (errorMessage.includes('File must be') || errorMessage.includes('File size')) {
      statusCode = 400
    }
    
    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    )
  }
}

