import { createClient } from '@/lib/supabase/server'
import type { BRDSession, BRDDocument, BRDAnalysis, CustomerExpectation, ClientResponse, GeneratedDocument } from '@/types'
import type { Database } from '@/types/database'

export class BRDRepository {
  async createSession(userId: string): Promise<BRDSession> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_sessions')
      // @ts-ignore - Supabase types issue with updated package version
      .insert({ user_id: userId, status: 'uploaded' })
      .select()
      .single()

    if (error) throw new Error(`Failed to create session: ${error.message}`)
    if (!data) throw new Error('Failed to create session: No data returned')
    return data as unknown as BRDSession
  }

  async updateSessionStatus(sessionId: string, status: BRDSession['status']): Promise<void> {
    const supabase = await createClient()
    const { error } = await supabase
      .from('brd_sessions')
      // @ts-ignore - Supabase types issue with updated package version
      .update({ status, updated_at: new Date().toISOString() })
      .eq('id', sessionId)

    if (error) throw new Error(`Failed to update session: ${error.message}`)
  }

  async getSession(sessionId: string): Promise<BRDSession | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_sessions')
      .select()
      .eq('id', sessionId)
      .single()

    if (error) return null
    return data as unknown as BRDSession
  }

  async saveDocument(document: Omit<BRDDocument, 'id' | 'created_at'>): Promise<BRDDocument> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_documents')
      // @ts-ignore - Supabase types issue with updated package version
      .insert(document)
      .select()
      .single()

    if (error) throw new Error(`Failed to save document: ${error.message}`)
    if (!data) throw new Error('Failed to save document: No data returned')
    return data as unknown as BRDDocument
  }

  async getDocument(sessionId: string): Promise<BRDDocument | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_documents')
      .select()
      .eq('session_id', sessionId)
      .single()

    if (error) return null
    return data ? (data as unknown as BRDDocument) : null
  }

  async saveAnalysis(analysis: Omit<BRDAnalysis, 'id' | 'created_at'>): Promise<BRDAnalysis> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_analyses')
      // @ts-ignore - Supabase types issue with updated package version
      .insert({
        session_id: analysis.session_id,
        requirements: analysis.requirements,
        missing_info_questions: analysis.missing_info_questions,
        consistency_issues: analysis.consistency_issues,
        // Enterprise-level fields stored in JSONB
        stakeholders: analysis.stakeholders,
        risks: analysis.risks,
        compliance_requirements: analysis.compliance_requirements,
        integration_points: analysis.integration_points,
        performance_metrics: analysis.performance_metrics,
        assumptions: analysis.assumptions,
        constraints: analysis.constraints,
        timeline_phases: analysis.timeline_phases,
        resource_requirements: analysis.resource_requirements,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to save analysis: ${error.message}`)
    if (!data) throw new Error('Failed to save analysis: No data returned')
    const dataObj = data as any
    return {
      ...dataObj,
      requirements: dataObj.requirements as BRDAnalysis['requirements'],
      missing_info_questions: dataObj.missing_info_questions as BRDAnalysis['missing_info_questions'],
      consistency_issues: dataObj.consistency_issues as BRDAnalysis['consistency_issues'],
      stakeholders: dataObj.stakeholders as BRDAnalysis['stakeholders'],
      risks: dataObj.risks as BRDAnalysis['risks'],
      compliance_requirements: dataObj.compliance_requirements as BRDAnalysis['compliance_requirements'],
      integration_points: dataObj.integration_points as BRDAnalysis['integration_points'],
      performance_metrics: dataObj.performance_metrics as BRDAnalysis['performance_metrics'],
      assumptions: dataObj.assumptions as BRDAnalysis['assumptions'],
      constraints: dataObj.constraints as BRDAnalysis['constraints'],
      timeline_phases: dataObj.timeline_phases as BRDAnalysis['timeline_phases'],
      resource_requirements: dataObj.resource_requirements as BRDAnalysis['resource_requirements'],
    } as unknown as BRDAnalysis
  }

  async getAnalysis(sessionId: string): Promise<BRDAnalysis | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('brd_analyses')
      .select()
      .eq('session_id', sessionId)
      .single()

    if (error) return null
    if (!data) return null
    const dataObj = data as any
    return {
      ...dataObj,
      requirements: dataObj.requirements as BRDAnalysis['requirements'],
      missing_info_questions: dataObj.missing_info_questions as BRDAnalysis['missing_info_questions'],
      consistency_issues: dataObj.consistency_issues as BRDAnalysis['consistency_issues'],
      stakeholders: dataObj.stakeholders as BRDAnalysis['stakeholders'],
      risks: dataObj.risks as BRDAnalysis['risks'],
      compliance_requirements: dataObj.compliance_requirements as BRDAnalysis['compliance_requirements'],
      integration_points: dataObj.integration_points as BRDAnalysis['integration_points'],
      performance_metrics: dataObj.performance_metrics as BRDAnalysis['performance_metrics'],
      assumptions: dataObj.assumptions as BRDAnalysis['assumptions'],
      constraints: dataObj.constraints as BRDAnalysis['constraints'],
      timeline_phases: dataObj.timeline_phases as BRDAnalysis['timeline_phases'],
      resource_requirements: dataObj.resource_requirements as BRDAnalysis['resource_requirements'],
    } as unknown as BRDAnalysis
  }

  async saveExpectations(expectations: Omit<CustomerExpectation, 'id' | 'created_at'>): Promise<CustomerExpectation> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('customer_expectations')
      // @ts-ignore - Supabase types issue with updated package version
      .insert({
        session_id: expectations.session_id,
        expectations: expectations.expectations,
      })
      .select()
      .single()

    if (error) throw new Error(`Failed to save expectations: ${error.message}`)
    if (!data) throw new Error('Failed to save expectations: No data returned')
    const dataObj = data as any
    return { ...dataObj, expectations: dataObj.expectations as CustomerExpectation['expectations'] } as unknown as CustomerExpectation
  }

  async getExpectations(sessionId: string): Promise<CustomerExpectation | null> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('customer_expectations')
      .select()
      .eq('session_id', sessionId)
      .single()

    if (error) return null
    if (!data) return null
    const dataObj = data as any
    return { ...dataObj, expectations: dataObj.expectations as CustomerExpectation['expectations'] } as unknown as CustomerExpectation
  }

  async saveResponses(sessionId: string, responses: Omit<ClientResponse, 'id' | 'session_id' | 'created_at'>[]): Promise<void> {
    const supabase = await createClient()
    const responsesToInsert = responses.map(r => ({
      session_id: sessionId,
      question_id: r.question_id,
      response: r.response,
    }))

    const { error } = await supabase
      .from('client_responses')
      // @ts-ignore - Supabase types issue with updated package version
      .upsert(responsesToInsert, { onConflict: 'session_id,question_id' })

    if (error) throw new Error(`Failed to save responses: ${error.message}`)
  }

  async getResponses(sessionId: string): Promise<ClientResponse[]> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('client_responses')
      .select()
      .eq('session_id', sessionId)

    if (error) return []
    return (data || []) as unknown as ClientResponse[]
  }

  async saveGeneratedDocument(document: Omit<GeneratedDocument, 'id' | 'created_at'>): Promise<GeneratedDocument> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('generated_documents')
      // @ts-ignore - Supabase types issue with updated package version
      .insert(document)
      .select()
      .single()

    if (error) throw new Error(`Failed to save generated document: ${error.message}`)
    if (!data) throw new Error('Failed to save generated document: No data returned')
    return data as unknown as GeneratedDocument
  }

  async getGeneratedDocuments(sessionId: string): Promise<GeneratedDocument[]> {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('generated_documents')
      .select()
      .eq('session_id', sessionId)

    if (error) return []
    return (data || []) as unknown as GeneratedDocument[]
  }
}

