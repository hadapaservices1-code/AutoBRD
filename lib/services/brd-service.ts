import { BRDRepository } from '@/lib/repositories/brd-repository'
import { parseDocument, type SupportedFileType } from '@/lib/parsers'
import { brdAnalysisPrompt, missingInfoPrompt } from '@/lib/ai-prompts'
import { callOpenAI, parseJSONResponse } from './openai-service'
import { brdAnalysisSchema } from '@/lib/validators/brd-schemas'
import { createClient } from '@/lib/supabase/server'
import type { BRDAnalysis, MissingInfoQuestion } from '@/types'

export class BRDService {
  private repository = new BRDRepository()

  async uploadAndParseBRD(
    sessionId: string,
    file: File,
    userId: string
  ): Promise<{ content: string; documentId: string }> {
    // Parse document with memory optimization
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)
    
    // Parse document content
    const content = await parseDocument(buffer, file.type as SupportedFileType)
    
    // Clear arrayBuffer reference to free memory early
    // Note: In JavaScript, we can't explicitly free, but we can help GC
    const contentLength = content.length

    // Save to Supabase Storage
    const supabase = await createClient()
    const storagePath = `brds/${userId}/${sessionId}/${file.name}`
    
    const { error: uploadError } = await supabase.storage
      .from('brd-documents')
      .upload(storagePath, buffer, {
        contentType: file.type,
        upsert: false,
      })

    if (uploadError) {
      throw new Error(`Failed to upload file: ${uploadError.message}`)
    }

    // Save document metadata
    // Only store content if it's reasonable size (less than 5MB text)
    const document = await this.repository.saveDocument({
      session_id: sessionId,
      file_name: file.name,
      file_type: file.type,
      file_size: file.size,
      storage_path: storagePath,
      raw_content: contentLength < 5 * 1024 * 1024 ? content : content.substring(0, 5 * 1024 * 1024) + '... (truncated)',
    })

    return { content, documentId: document.id }
  }

  async analyzeBRD(brdContent: string, sessionId: string): Promise<BRDAnalysis> {
    await this.repository.updateSessionStatus(sessionId, 'analyzing')

    try {
      // Step 1: Analyze BRD with enterprise-level detail
      const analysisPrompt = brdAnalysisPrompt(brdContent)
      const analysisResponse = await callOpenAI(analysisPrompt)
      const analysisData = await parseJSONResponse<BRDAnalysis>(analysisResponse)

      // Step 2: Generate missing info questions
      const missingInfoPromptText = missingInfoPrompt(
        brdContent,
        analysisData.requirements as BRDAnalysis['requirements'],
        analysisData.consistency_issues as BRDAnalysis['consistency_issues']
      )
      const missingInfoResponse = await callOpenAI(missingInfoPromptText)
      const missingInfoQuestions = await parseJSONResponse<MissingInfoQuestion[]>(missingInfoResponse)

      // Validate and save with all enterprise-level fields
      const validatedAnalysis = brdAnalysisSchema.parse({
        requirements: analysisData.requirements,
        missing_info_questions: missingInfoQuestions,
        consistency_issues: analysisData.consistency_issues,
        stakeholders: analysisData.stakeholders,
        risks: analysisData.risks,
        compliance_requirements: analysisData.compliance_requirements,
        integration_points: analysisData.integration_points,
        performance_metrics: analysisData.performance_metrics,
        assumptions: analysisData.assumptions,
        constraints: analysisData.constraints,
        timeline_phases: analysisData.timeline_phases,
        resource_requirements: analysisData.resource_requirements,
      })

      const analysis = await this.repository.saveAnalysis({
        session_id: sessionId,
        requirements: validatedAnalysis.requirements,
        missing_info_questions: validatedAnalysis.missing_info_questions,
        consistency_issues: validatedAnalysis.consistency_issues,
        stakeholders: validatedAnalysis.stakeholders,
        risks: validatedAnalysis.risks,
        compliance_requirements: validatedAnalysis.compliance_requirements,
        integration_points: validatedAnalysis.integration_points,
        performance_metrics: validatedAnalysis.performance_metrics,
        assumptions: validatedAnalysis.assumptions,
        constraints: validatedAnalysis.constraints,
        timeline_phases: validatedAnalysis.timeline_phases,
        resource_requirements: validatedAnalysis.resource_requirements,
      })

      await this.repository.updateSessionStatus(sessionId, 'reviewing')
      return analysis
    } catch (error) {
      await this.repository.updateSessionStatus(sessionId, 'failed')
      throw error
    }
  }
}




