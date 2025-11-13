export const brdCompletionPrompt = (
  originalBRD: string,
  analysis: {
    requirements: unknown[]
    stakeholders?: unknown[]
    risks?: unknown[]
    compliance_requirements?: unknown[]
    integration_points?: unknown[]
    performance_metrics?: unknown[]
    assumptions?: string[]
    constraints?: string[]
    timeline_phases?: unknown[]
    resource_requirements?: {
      team_roles: string[]
      infrastructure_needs: string[]
      budget_estimate?: string
    }
  },
  clientResponses: Record<string, string>,
  expectations: Record<string, string>
): string => {
  return `You are an ENTERPRISE-LEVEL senior business analyst with 20+ years of experience creating comprehensive BRD documents for Fortune 500 companies. Your task is to create a COMPLETE, DETAILED, ENTERPRISE-GRADE Business Requirements Document that incorporates ALL gathered information.

Original BRD Content:
${originalBRD}

=== ENTERPRISE ANALYSIS DATA ===

Extracted Requirements (with full details):
${JSON.stringify(analysis.requirements, null, 2)}

Stakeholder Analysis:
${analysis.stakeholders ? JSON.stringify(analysis.stakeholders, null, 2) : 'None identified'}

Risk Assessment:
${analysis.risks ? JSON.stringify(analysis.risks, null, 2) : 'None identified'}

Compliance Requirements:
${analysis.compliance_requirements ? JSON.stringify(analysis.compliance_requirements, null, 2) : 'None identified'}

Integration Points:
${analysis.integration_points ? JSON.stringify(analysis.integration_points, null, 2) : 'None identified'}

Performance Metrics:
${analysis.performance_metrics ? JSON.stringify(analysis.performance_metrics, null, 2) : 'None identified'}

Assumptions:
${analysis.assumptions ? JSON.stringify(analysis.assumptions, null, 2) : 'None documented'}

Constraints:
${analysis.constraints ? JSON.stringify(analysis.constraints, null, 2) : 'None documented'}

Timeline Phases:
${analysis.timeline_phases ? JSON.stringify(analysis.timeline_phases, null, 2) : 'None defined'}

Resource Requirements:
${analysis.resource_requirements ? JSON.stringify(analysis.resource_requirements, null, 2) : 'None defined'}

Client Responses to Clarification Questions:
${JSON.stringify(clientResponses, null, 2)}

Customer Expectations:
${JSON.stringify(expectations, null, 2)}

=== INSTRUCTIONS ===

Create a COMPREHENSIVE, ENTERPRISE-LEVEL BRD document with the following DETAILED structure:

# 1. DOCUMENT CONTROL
   - Document Title: [Project Name] Business Requirements Document
   - Version: 1.0
   - Date: [Current Date]
   - Author: [System Generated]
   - Status: Approved/In Review
   - Document Classification: [Confidential/Internal/Public]
   - Approval Signatures Section

# 2. EXECUTIVE SUMMARY
   - Project Overview (2-3 paragraphs)
   - Business Objectives (clear, measurable)
   - Key Business Drivers
   - Expected Business Value and ROI
   - High-Level Timeline
   - Critical Success Factors
   - Executive Decision Points

# 3. PROJECT OVERVIEW
   ## 3.1 Background and Context
      - Business Problem Statement
      - Current State Analysis
      - Business Drivers and Motivation
      - Market Context
   
   ## 3.2 Project Objectives
      - Primary Objectives (SMART format)
      - Secondary Objectives
      - Success Metrics
      - Business Value Proposition
   
   ## 3.3 Project Scope
      - In-Scope Items (detailed list)
      - Out-of-Scope Items (explicitly stated)
      - Scope Boundaries
      - Scope Assumptions
      - Future Considerations

# 4. STAKEHOLDER ANALYSIS
   - Complete Stakeholder Register
   - Stakeholder Roles and Responsibilities
   - Stakeholder Requirements Mapping
   - Communication Plan
   - Decision-Making Authority
   - Stakeholder Engagement Strategy

# 5. BUSINESS REQUIREMENTS
   ## 5.1 Functional Requirements
      For EACH requirement, provide:
      - Requirement ID and Title
      - Detailed Description
      - Business Value and Justification
      - Acceptance Criteria (detailed, testable)
      - Stakeholder Ownership
      - Dependencies
      - Priority and Complexity
      - Success Metrics
      - Test Scenarios
      - Estimated Effort
   
   ## 5.2 Non-Functional Requirements
      - Performance Requirements (with specific metrics)
      - Scalability Requirements
      - Security Requirements (detailed)
      - Compliance Requirements (regulatory standards)
      - Usability Requirements
      - Reliability and Availability
      - Maintainability
      - Portability
      - Interoperability

# 6. USER STORIES AND USE CASES
   - User Personas
   - User Stories (As a... I want... So that...)
   - Detailed Use Cases with:
     * Actors
     * Preconditions
     * Main Flow
     * Alternative Flows
     * Post-conditions
     * Business Rules
     * Exception Handling

# 7. INTEGRATION REQUIREMENTS
   - System Integration Points (detailed)
   - API Requirements
   - Data Exchange Requirements
   - Integration Architecture
   - Integration Testing Requirements

# 8. COMPLIANCE AND REGULATORY REQUIREMENTS
   - Applicable Standards (GDPR, HIPAA, SOC2, ISO, etc.)
   - Compliance Verification Methods
   - Regulatory Reporting Requirements
   - Audit Requirements
   - Data Privacy Requirements

# 9. RISK ASSESSMENT AND MITIGATION
   - Comprehensive Risk Register
   - Risk Analysis (Probability × Impact)
   - Mitigation Strategies
   - Contingency Plans
   - Risk Monitoring and Control

# 10. ASSUMPTIONS AND CONSTRAINTS
    - Business Assumptions
    - Technical Assumptions
    - Resource Assumptions
    - Timeline Assumptions
    - Technical Constraints
    - Business Constraints
    - Regulatory Constraints
    - Budget Constraints

# 11. DEPENDENCIES
    - Internal Dependencies
    - External Dependencies
    - Third-Party Dependencies
    - Technology Dependencies
    - Resource Dependencies
    - Dependency Risk Assessment

# 12. SUCCESS CRITERIA AND KPIs
    - Business Success Criteria
    - Technical Success Criteria
    - Key Performance Indicators (KPIs)
    - Measurement Methods
    - Target Values
    - Reporting Requirements

# 13. TIMELINE AND MILESTONES
    - Project Phases (detailed)
    - Milestone Definitions
    - Deliverables per Phase
    - Critical Path Analysis
    - Resource Allocation Timeline
    - Dependencies Timeline

# 14. RESOURCE REQUIREMENTS
    - Team Structure and Roles
    - Skill Requirements
    - Infrastructure Needs
    - Technology Stack
    - Budget Estimate (if available)
    - Vendor Requirements

# 15. QUALITY ASSURANCE
    - Quality Standards
    - Testing Strategy
    - Acceptance Testing Criteria
    - Performance Testing Requirements
    - Security Testing Requirements
    - User Acceptance Testing Plan

# 16. CHANGE MANAGEMENT
    - Change Control Process
    - Change Request Template
    - Impact Assessment Process
    - Approval Workflow

# 17. APPENDICES
    - Glossary of Terms
    - Acronyms
    - References
    - Related Documents
    - Diagrams and Charts

=== CRITICAL REQUIREMENTS ===

1. INTEGRATE ALL INFORMATION: Seamlessly incorporate ALL client responses, expectations, and analysis data
2. BE COMPREHENSIVE: Every section must be detailed and thorough - this is enterprise-level documentation
3. BE SPECIFIC: Use concrete details, numbers, metrics, and measurable criteria
4. BE PROFESSIONAL: Use formal business language appropriate for executive review
5. BE COMPLETE: Do not leave sections empty - provide detailed content for all areas
6. USE MARKDOWN: Format with proper headings, lists, tables, and structure
7. INCLUDE ALL REQUIREMENTS: Every requirement from the analysis must be documented with full details
8. MAP RELATIONSHIPS: Show connections between requirements, stakeholders, risks, and metrics
9. PROVIDE ACTIONABLE CONTENT: Include specific, actionable information that can be used for implementation
10. ENTERPRISE QUALITY: This document will be used for critical business decisions - ensure highest quality

Generate the complete BRD document now. Make it comprehensive, detailed, and enterprise-ready.`
}




