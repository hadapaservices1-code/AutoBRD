export type BRDSessionStatus = 
  | 'uploaded' 
  | 'analyzing' 
  | 'reviewing' 
  | 'collecting_expectations' 
  | 'collecting_responses' 
  | 'generating' 
  | 'completed' 
  | 'failed';

export interface BRDSession {
  id: string;
  user_id: string;
  status: BRDSessionStatus;
  created_at: string;
  updated_at: string;
}

export interface BRDDocument {
  id: string;
  session_id: string;
  file_name: string;
  file_type: string;
  file_size: number;
  storage_path: string;
  raw_content?: string;
  parsed_content?: Record<string, unknown>;
  created_at: string;
}

export interface Requirement {
  id: string;
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  category: string;
  // Enterprise-level details
  acceptance_criteria?: string[];
  business_value?: string;
  stakeholders?: string[];
  dependencies?: string[];
  risks?: string[];
  metrics?: string[];
  estimated_effort?: string;
  complexity?: 'low' | 'medium' | 'high';
  test_scenarios?: string[];
}

export interface MissingInfoQuestion {
  id: string;
  question: string;
  category: string;
  priority: 'high' | 'medium' | 'low';
  context?: string;
}

export interface ConsistencyIssue {
  id: string;
  type: 'conflict' | 'ambiguity' | 'missing';
  description: string;
  affected_requirements: string[];
  severity: 'high' | 'medium' | 'low';
  // Enterprise-level details
  impact_analysis?: string;
  recommended_resolution?: string;
  business_impact?: string;
  technical_impact?: string;
}

export interface Stakeholder {
  id: string;
  name: string;
  role: string;
  responsibilities: string[];
  requirements: string[];
}

export interface Risk {
  id: string;
  title: string;
  description: string;
  category: 'technical' | 'business' | 'security' | 'compliance' | 'resource';
  probability: 'high' | 'medium' | 'low';
  impact: 'high' | 'medium' | 'low';
  mitigation_strategy?: string;
  affected_requirements?: string[];
}

export interface ComplianceRequirement {
  id: string;
  standard: string;
  description: string;
  applicable_requirements: string[];
  verification_method?: string;
}

export interface IntegrationPoint {
  id: string;
  system_name: string;
  integration_type: 'API' | 'Database' | 'File' | 'Message Queue' | 'Other';
  description: string;
  requirements: string[];
  criticality: 'high' | 'medium' | 'low';
}

export interface PerformanceMetric {
  id: string;
  metric_name: string;
  target_value: string;
  measurement_method: string;
  related_requirements: string[];
}

export interface BRDAnalysis {
  id: string;
  session_id: string;
  requirements: Requirement[];
  missing_info_questions: MissingInfoQuestion[];
  consistency_issues: ConsistencyIssue[];
  // Enterprise-level analysis
  stakeholders?: Stakeholder[];
  risks?: Risk[];
  compliance_requirements?: ComplianceRequirement[];
  integration_points?: IntegrationPoint[];
  performance_metrics?: PerformanceMetric[];
  assumptions?: string[];
  constraints?: string[];
  timeline_phases?: {
    phase: string;
    description: string;
    requirements: string[];
    estimated_duration?: string;
  }[];
  resource_requirements?: {
    team_roles: string[];
    infrastructure_needs: string[];
    budget_estimate?: string;
  };
  created_at: string;
}

export interface CustomerExpectation {
  id: string;
  session_id: string;
  expectations: {
    performance?: string;
    scalability?: string;
    security?: string;
    timeline?: string;
    budget?: string;
    other?: string;
  };
  created_at: string;
}

export interface ClientResponse {
  id: string;
  session_id: string;
  question_id: string;
  response: string;
  created_at: string;
}

export interface GeneratedDocument {
  id: string;
  session_id: string;
  document_type: 'brd' | 'tdd';
  content: string;
  storage_path?: string;
  created_at: string;
}




