import mammoth from 'mammoth'

export async function parseDOCX(buffer: Buffer): Promise<string> {
  try {
    // Optimize memory usage by limiting max buffer size
    const maxBufferSize = 10 * 1024 * 1024 // 10MB
    if (buffer.length > maxBufferSize) {
      throw new Error(`DOCX file too large. Maximum size is ${maxBufferSize / 1024 / 1024}MB`)
    }
    
    const result = await mammoth.extractRawText({ buffer })
    return result.value || ''
  } catch (error) {
    throw new Error(`Failed to parse DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}




