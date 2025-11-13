export const brdAnalysisPrompt = (brdContent: string): string => {
  return `You are an enterprise-level business analyst with 20+ years of experience in comprehensive BRD analysis for Fortune 500 companies. Your task is to perform a DEEP, DETAILED analysis of the following BRD (Business Requirements Document) and extract comprehensive structured information.

BRD Content:
${brdContent}

Perform an ENTERPRISE-LEVEL analysis and provide a JSON response with the following comprehensive structure:

{
  "requirements": [
    {
      "id": "req-1",
      "title": "Requirement title",
      "description": "Detailed, comprehensive description",
      "priority": "high|medium|low",
      "category": "functional|non-functional|technical|business|security|compliance|performance",
      "acceptance_criteria": ["Criterion 1", "Criterion 2"],
      "business_value": "Clear statement of business value and ROI",
      "stakeholders": ["Stakeholder 1", "Stakeholder 2"],
      "dependencies": ["req-2", "req-3"],
      "risks": ["Risk description 1", "Risk description 2"],
      "metrics": ["Metric 1", "Metric 2"],
      "estimated_effort": "High/Medium/Low or time estimate",
      "complexity": "low|medium|high",
      "test_scenarios": ["Scenario 1", "Scenario 2"]
    }
  ],
  "consistency_issues": [
    {
      "id": "issue-1",
      "type": "conflict|ambiguity|missing",
      "description": "Detailed description of the issue",
      "affected_requirements": ["req-1", "req-2"],
      "severity": "high|medium|low",
      "impact_analysis": "Detailed analysis of impact",
      "recommended_resolution": "Recommended approach to resolve",
      "business_impact": "Impact on business operations",
      "technical_impact": "Impact on technical implementation"
    }
  ],
  "stakeholders": [
    {
      "id": "stakeholder-1",
      "name": "Stakeholder name",
      "role": "Role/Title",
      "responsibilities": ["Responsibility 1", "Responsibility 2"],
      "requirements": ["req-1", "req-2"]
    }
  ],
  "risks": [
    {
      "id": "risk-1",
      "title": "Risk title",
      "description": "Detailed risk description",
      "category": "technical|business|security|compliance|resource",
      "probability": "high|medium|low",
      "impact": "high|medium|low",
      "mitigation_strategy": "Strategy to mitigate risk",
      "affected_requirements": ["req-1"]
    }
  ],
  "compliance_requirements": [
    {
      "id": "compliance-1",
      "standard": "GDPR|HIPAA|SOC2|ISO27001|PCI-DSS|Other",
      "description": "Compliance requirement description",
      "applicable_requirements": ["req-1"],
      "verification_method": "How to verify compliance"
    }
  ],
  "integration_points": [
    {
      "id": "integration-1",
      "system_name": "System name",
      "integration_type": "API|Database|File|Message Queue|Other",
      "description": "Integration description",
      "requirements": ["req-1"],
      "criticality": "high|medium|low"
    }
  ],
  "performance_metrics": [
    {
      "id": "metric-1",
      "metric_name": "Response time|Throughput|Availability|Other",
      "target_value": "Target value",
      "measurement_method": "How to measure",
      "related_requirements": ["req-1"]
    }
  ],
  "assumptions": [
    "Assumption 1",
    "Assumption 2"
  ],
  "constraints": [
    "Technical constraint 1",
    "Business constraint 1"
  ],
  "timeline_phases": [
    {
      "phase": "Phase 1: Planning",
      "description": "Phase description",
      "requirements": ["req-1"],
      "estimated_duration": "Duration estimate"
    }
  ],
  "resource_requirements": {
    "team_roles": ["Role 1", "Role 2"],
    "infrastructure_needs": ["Infrastructure item 1"],
    "budget_estimate": "Budget estimate if mentioned"
  }
}

ENTERPRISE ANALYSIS GUIDELINES:
1. Extract ALL requirements with FULL details including acceptance criteria, business value, stakeholders
2. Identify ALL stakeholders and their roles, responsibilities, and requirement ownership
3. Perform comprehensive risk assessment - identify technical, business, security, compliance, and resource risks
4. Identify compliance requirements (GDPR, HIPAA, SOC2, ISO standards, etc.)
5. Map ALL integration points with external systems, APIs, databases
6. Define performance metrics and KPIs for each requirement
7. Document ALL assumptions and constraints (technical, business, regulatory)
8. Create timeline phases with requirement mapping
9. Identify resource requirements (team roles, infrastructure, budget)
10. For each requirement, identify dependencies, risks, metrics, and test scenarios
11. For consistency issues, provide detailed impact analysis and recommended resolutions
12. Be EXTREMELY thorough - this is enterprise-level analysis for critical business decisions
13. Extract implicit requirements that may not be explicitly stated
14. Identify security and privacy requirements
15. Analyze scalability and performance implications

Return ONLY valid JSON, no additional text or markdown formatting.`
}




