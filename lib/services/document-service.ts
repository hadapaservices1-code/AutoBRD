import { BRDRepository } from '@/lib/repositories/brd-repository'
import { brdCompletionPrompt, tddGenerationPrompt } from '@/lib/ai-prompts'
import { callOpenAI } from './openai-service'
import type { BRDAnalysis, CustomerExpectation, ClientResponse } from '@/types'

export class DocumentService {
  private repository = new BRDRepository()

  async generateCompletedBRD(
    sessionId: string,
    originalBRD: string,
    analysis: BRDAnalysis,
    responses: Record<string, string>,
    expectations: CustomerExpectation['expectations']
  ): Promise<string> {
    await this.repository.updateSessionStatus(sessionId, 'generating')

    try {
      const prompt = brdCompletionPrompt(
        originalBRD,
        {
          requirements: analysis.requirements,
          stakeholders: analysis.stakeholders,
          risks: analysis.risks,
          compliance_requirements: analysis.compliance_requirements,
          integration_points: analysis.integration_points,
          performance_metrics: analysis.performance_metrics,
          assumptions: analysis.assumptions,
          constraints: analysis.constraints,
          timeline_phases: analysis.timeline_phases,
          resource_requirements: analysis.resource_requirements,
        },
        responses,
        expectations
      )
      const content = await callOpenAI(prompt, undefined, 0.3)

      await this.repository.saveGeneratedDocument({
        session_id: sessionId,
        document_type: 'brd',
        content,
      })

      return content
    } catch (error) {
      await this.repository.updateSessionStatus(sessionId, 'failed')
      throw error
    }
  }

  async generateTDD(
    sessionId: string,
    originalBRD: string,
    analysis: BRDAnalysis,
    responses: Record<string, string>,
    expectations: CustomerExpectation['expectations']
  ): Promise<string> {
    try {
      const prompt = tddGenerationPrompt(
        originalBRD,
        {
          requirements: analysis.requirements,
          stakeholders: analysis.stakeholders,
          risks: analysis.risks,
          compliance_requirements: analysis.compliance_requirements,
          integration_points: analysis.integration_points,
          performance_metrics: analysis.performance_metrics,
          assumptions: analysis.assumptions,
          constraints: analysis.constraints,
          timeline_phases: analysis.timeline_phases,
          resource_requirements: analysis.resource_requirements,
        },
        responses,
        expectations
      )
      const content = await callOpenAI(prompt, undefined, 0.3)

      await this.repository.saveGeneratedDocument({
        session_id: sessionId,
        document_type: 'tdd',
        content,
      })

      await this.repository.updateSessionStatus(sessionId, 'completed')
      return content
    } catch (error) {
      await this.repository.updateSessionStatus(sessionId, 'failed')
      throw error
    }
  }

  async generateBothDocuments(
    sessionId: string,
    originalBRD: string,
    analysis: BRDAnalysis,
    responses: Record<string, string>,
    expectations: CustomerExpectation['expectations']
  ): Promise<{ brd: string; tdd: string }> {
    const [brd, tdd] = await Promise.all([
      this.generateCompletedBRD(sessionId, originalBRD, analysis, responses, expectations),
      this.generateTDD(sessionId, originalBRD, analysis, responses, expectations),
    ])

    return { brd, tdd }
  }
}

