import { z } from 'zod'

export const requirementSchema = z.object({
  id: z.string(),
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(['high', 'medium', 'low']),
  category: z.string(),
  acceptance_criteria: z.array(z.string()).optional(),
  business_value: z.string().optional(),
  stakeholders: z.array(z.string()).optional(),
  dependencies: z.array(z.string()).optional(),
  risks: z.array(z.string()).optional(),
  metrics: z.array(z.string()).optional(),
  estimated_effort: z.string().optional(),
  complexity: z.enum(['low', 'medium', 'high']).optional(),
  test_scenarios: z.array(z.string()).optional(),
})

export const missingInfoQuestionSchema = z.object({
  id: z.string(),
  question: z.string().min(1),
  category: z.string(),
  priority: z.enum(['high', 'medium', 'low']),
  context: z.string().optional(),
})

export const consistencyIssueSchema = z.object({
  id: z.string(),
  type: z.enum(['conflict', 'ambiguity', 'missing']),
  description: z.string().min(1),
  affected_requirements: z.array(z.string()),
  severity: z.enum(['high', 'medium', 'low']),
  impact_analysis: z.string().optional(),
  recommended_resolution: z.string().optional(),
  business_impact: z.string().optional(),
  technical_impact: z.string().optional(),
})

export const stakeholderSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  responsibilities: z.array(z.string()),
  requirements: z.array(z.string()),
})

export const riskSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  category: z.enum(['technical', 'business', 'security', 'compliance', 'resource']),
  probability: z.enum(['high', 'medium', 'low']),
  impact: z.enum(['high', 'medium', 'low']),
  mitigation_strategy: z.string().optional(),
  affected_requirements: z.array(z.string()).optional(),
})

export const complianceRequirementSchema = z.object({
  id: z.string(),
  standard: z.string(),
  description: z.string(),
  applicable_requirements: z.array(z.string()),
  verification_method: z.string().optional(),
})

export const integrationPointSchema = z.object({
  id: z.string(),
  system_name: z.string(),
  integration_type: z.enum(['API', 'Database', 'File', 'Message Queue', 'Other']),
  description: z.string(),
  requirements: z.array(z.string()),
  criticality: z.enum(['high', 'medium', 'low']),
})

export const performanceMetricSchema = z.object({
  id: z.string(),
  metric_name: z.string(),
  target_value: z.string(),
  measurement_method: z.string(),
  related_requirements: z.array(z.string()),
})

export const brdAnalysisSchema = z.object({
  requirements: z.array(requirementSchema),
  missing_info_questions: z.array(missingInfoQuestionSchema),
  consistency_issues: z.array(consistencyIssueSchema),
  stakeholders: z.array(stakeholderSchema).optional(),
  risks: z.array(riskSchema).optional(),
  compliance_requirements: z.array(complianceRequirementSchema).optional(),
  integration_points: z.array(integrationPointSchema).optional(),
  performance_metrics: z.array(performanceMetricSchema).optional(),
  assumptions: z.array(z.string()).optional(),
  constraints: z.array(z.string()).optional(),
  timeline_phases: z.array(z.object({
    phase: z.string(),
    description: z.string(),
    requirements: z.array(z.string()),
    estimated_duration: z.string().optional(),
  })).optional(),
  resource_requirements: z.object({
    team_roles: z.array(z.string()),
    infrastructure_needs: z.array(z.string()),
    budget_estimate: z.string().optional(),
  }).optional(),
})

export const customerExpectationSchema = z.object({
  performance: z.string().optional(),
  scalability: z.string().optional(),
  security: z.string().optional(),
  timeline: z.string().optional(),
  budget: z.string().optional(),
  other: z.string().optional(),
})

export const clientResponseSchema = z.object({
  question_id: z.string(),
  response: z.string().min(1, 'Response is required'),
})

export const clientResponsesSchema = z.object({
  responses: z.array(clientResponseSchema),
})

export const fileUploadSchema = z.object({
  file: z.instanceof(File).refine(
    (file) => file.size <= 10 * 1024 * 1024, // 10MB
    'File size must be less than 10MB'
  ).refine(
    (file) => {
      const allowedTypes = [
        'application/pdf',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain'
      ]
      const allowedExtensions = ['.pdf', '.docx', '.txt']
      const fileName = file.name.toLowerCase()
      
      // Check MIME type first
      if (file.type && allowedTypes.includes(file.type)) {
        return true
      }
      
      // Fallback to file extension check (some browsers don't report correct MIME types)
      return allowedExtensions.some(ext => fileName.endsWith(ext))
    },
    'File must be PDF, DOCX, or TXT format'
  ),
})

export const signInSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export const signUpSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  full_name: z.string().min(1, 'Full name is required'),
  company: z.string().optional(),
  phone: z.string().optional(),
  job_title: z.string().optional(),
})

