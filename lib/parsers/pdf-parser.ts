import pdfParse from 'pdf-parse'

export async function parsePDF(buffer: Buffer): Promise<string> {
  try {
    // Optimize memory usage by limiting max buffer size
    const maxBufferSize = 10 * 1024 * 1024 // 10MB
    if (buffer.length > maxBufferSize) {
      throw new Error(`PDF file too large. Maximum size is ${maxBufferSize / 1024 / 1024}MB`)
    }
    
    const data = await pdfParse(buffer, {
      max: 0, // No page limit, but we'll handle memory
    })
    return data.text || ''
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}




