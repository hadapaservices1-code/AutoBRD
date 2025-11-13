export const tddGenerationPrompt = (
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
  return `You are an ENTERPRISE-LEVEL senior technical architect and solution designer with 20+ years of experience designing large-scale systems for Fortune 500 companies. Your task is to create a COMPREHENSIVE, DETAILED, ENTERPRISE-GRADE Technical Design Document (TDD) that provides complete technical specifications for implementation.

Original BRD Content:
${originalBRD}

=== ENTERPRISE ANALYSIS DATA ===

Refined Requirements (with full technical details):
${JSON.stringify(analysis.requirements, null, 2)}

Integration Points:
${analysis.integration_points ? JSON.stringify(analysis.integration_points, null, 2) : 'None identified'}

Performance Metrics:
${analysis.performance_metrics ? JSON.stringify(analysis.performance_metrics, null, 2) : 'None identified'}

Compliance Requirements:
${analysis.compliance_requirements ? JSON.stringify(analysis.compliance_requirements, null, 2) : 'None identified'}

Risk Assessment:
${analysis.risks ? JSON.stringify(analysis.risks, null, 2) : 'None identified'}

Technical Constraints:
${analysis.constraints ? JSON.stringify(analysis.constraints, null, 2) : 'None documented'}

Resource Requirements:
${analysis.resource_requirements ? JSON.stringify(analysis.resource_requirements, null, 2) : 'None defined'}

Timeline Phases:
${analysis.timeline_phases ? JSON.stringify(analysis.timeline_phases, null, 2) : 'None defined'}

Client Technical Responses:
${JSON.stringify(clientResponses, null, 2)}

Customer Technical Expectations:
${JSON.stringify(expectations, null, 2)}

=== INSTRUCTIONS ===

Create a COMPREHENSIVE, ENTERPRISE-LEVEL TDD document with the following DETAILED structure:

# 1. DOCUMENT CONTROL
   - Document Title: [Project Name] Technical Design Document
   - Version: 1.0
   - Date: [Current Date]
   - Author: [System Generated]
   - Status: Draft/Approved
   - Document Classification: [Confidential/Internal]
   - Approval Signatures Section

# 2. EXECUTIVE SUMMARY
   - Technical Overview
   - Architecture Approach
   - Key Technical Decisions
   - Technology Stack Summary
   - Implementation Complexity Assessment
   - Critical Technical Risks
   - Resource Requirements Summary

# 3. SYSTEM ARCHITECTURE
   ## 3.1 Architecture Overview
      - Architecture Pattern (Microservices, Monolithic, Serverless, etc.)
      - Architecture Principles
      - High-Level Architecture Diagram Description
      - System Boundaries
      - Architecture Decision Records (ADRs)
   
   ## 3.2 Technology Stack
      - Programming Languages and Versions
      - Frameworks and Libraries
      - Database Technologies
      - Caching Solutions
      - Message Queue Systems
      - API Gateway
      - Authentication/Authorization Solutions
      - Monitoring and Logging Tools
      - CI/CD Tools
      - Infrastructure as Code Tools
      - Justification for Each Technology Choice
   
   ## 3.3 System Components
      - Component Breakdown (detailed)
      - Component Responsibilities
      - Component Interactions
      - Component Dependencies
      - Component Deployment Model

# 4. FUNCTIONAL SPECIFICATIONS
   ## 4.1 Detailed Functional Specifications
      For EACH requirement, provide:
      - Requirement ID and Title
      - Technical Description
      - Input/Output Specifications
      - Business Logic Details
      - Algorithm Descriptions (if applicable)
      - State Management
      - Error Handling
      - Edge Cases
      - Performance Considerations
   
   ## 4.2 User Interface Specifications
      - UI/UX Requirements
      - Screen Mockups/Descriptions
      - User Interaction Flows
      - Responsive Design Requirements
      - Accessibility Requirements
   
   ## 4.3 API Specifications
      - RESTful API Endpoints (detailed)
      - Request/Response Formats
      - Authentication Methods
      - Rate Limiting
      - Error Codes and Messages
      - API Versioning Strategy
      - OpenAPI/Swagger Documentation Structure

# 5. DATA ARCHITECTURE
   ## 5.1 Data Model
      - Entity Relationship Diagrams (ERD) Description
      - Database Schema Design
      - Data Types and Constraints
      - Indexing Strategy
      - Data Normalization Approach
   
   ## 5.2 Data Flow
      - Data Flow Diagrams
      - Data Processing Pipelines
      - ETL Processes (if applicable)
      - Data Validation Rules
      - Data Transformation Logic
   
   ## 5.3 Data Storage
      - Database Selection and Justification
      - Storage Architecture
      - Data Partitioning Strategy
      - Backup and Recovery Strategy
      - Data Retention Policies
      - Data Archival Strategy

# 6. INTEGRATION ARCHITECTURE
   ## 6.1 Integration Points
      - External System Integrations (detailed)
      - Integration Patterns (API, Message Queue, File Transfer, etc.)
      - Integration Protocols
      - Data Mapping Specifications
      - Error Handling and Retry Logic
      - Integration Testing Strategy
   
   ## 6.2 API Design
      - API Architecture
      - API Gateway Configuration
      - Service-to-Service Communication
      - Event-Driven Architecture (if applicable)
      - Message Formats and Schemas

# 7. SECURITY DESIGN
   ## 7.1 Security Architecture
      - Authentication Mechanisms
      - Authorization Model (RBAC, ABAC, etc.)
      - Identity Management
      - Session Management
      - Token Management
   
   ## 7.2 Security Controls
      - Data Encryption (at rest and in transit)
      - Network Security
      - Application Security
      - API Security
      - Security Monitoring and Logging
      - Vulnerability Management
      - Penetration Testing Requirements
   
   ## 7.3 Compliance Implementation
      - GDPR Compliance Measures
      - HIPAA Compliance (if applicable)
      - SOC2 Controls
      - PCI-DSS Compliance (if applicable)
      - Other Regulatory Requirements
      - Audit Trail Requirements
      - Data Privacy Controls

# 8. NON-FUNCTIONAL REQUIREMENTS
   ## 8.1 Performance Requirements
      - Response Time Targets (detailed per operation)
      - Throughput Requirements
      - Concurrent User Capacity
      - Resource Utilization Limits
      - Performance Testing Strategy
      - Load Testing Scenarios
      - Stress Testing Requirements
   
   ## 8.2 Scalability Requirements
      - Horizontal Scaling Strategy
      - Vertical Scaling Strategy
      - Auto-scaling Configuration
      - Capacity Planning
      - Scalability Testing
   
   ## 8.3 Reliability and Availability
      - Availability Targets (99.9%, 99.99%, etc.)
      - Disaster Recovery Plan
      - Failover Mechanisms
      - Redundancy Strategy
      - Backup and Recovery Procedures
      - Business Continuity Plan
   
   ## 8.4 Maintainability
      - Code Organization and Structure
      - Documentation Requirements
      - Logging Strategy
      - Monitoring and Alerting
      - Debugging and Troubleshooting
      - Technical Debt Management

# 9. DEPLOYMENT ARCHITECTURE
   ## 9.1 Infrastructure Design
      - Cloud Provider Selection and Justification
      - Infrastructure Components
      - Network Architecture
      - Load Balancing Strategy
      - CDN Configuration (if applicable)
      - DNS Configuration
   
   ## 9.2 Deployment Strategy
      - Deployment Environments (Dev, Staging, Prod)
      - CI/CD Pipeline Design
      - Deployment Procedures
      - Rollback Strategy
      - Blue-Green Deployment (if applicable)
      - Canary Deployment (if applicable)
   
   ## 9.3 DevOps Practices
      - Infrastructure as Code
      - Configuration Management
      - Containerization Strategy (Docker, Kubernetes)
      - Orchestration Approach
      - Service Mesh (if applicable)

# 10. TESTING STRATEGY
    ## 10.1 Testing Approach
       - Unit Testing Strategy
       - Integration Testing Strategy
       - System Testing Strategy
       - User Acceptance Testing
       - Performance Testing
       - Security Testing
       - Regression Testing
       - Test Automation Framework
   
    ## 10.2 Test Scenarios
       - Test Case Specifications
       - Test Data Requirements
       - Test Environment Setup
       - Test Execution Plan
       - Test Coverage Requirements

# 11. RISK ASSESSMENT AND MITIGATION
    ## 11.1 Technical Risks
       - Risk Identification
       - Risk Analysis (Probability × Impact)
       - Technical Mitigation Strategies
       - Contingency Plans
       - Risk Monitoring
   
    ## 11.2 Technology Risks
       - Technology Selection Risks
       - Vendor Risks
       - Technology Obsolescence Risks
       - Mitigation Strategies

# 12. IMPLEMENTATION PLAN
    ## 12.1 Development Phases
       - Phase Breakdown (detailed)
       - Deliverables per Phase
       - Dependencies Between Phases
       - Critical Path Analysis
   
    ## 12.2 Resource Planning
       - Team Structure
       - Skill Requirements
       - Resource Allocation
       - Timeline Estimates
       - Milestone Definitions

# 13. OPERATIONS AND SUPPORT
    ## 13.1 Monitoring and Observability
       - Application Monitoring
       - Infrastructure Monitoring
       - Log Aggregation
       - Alerting Rules
       - Dashboard Design
       - Metrics and KPIs
   
    ## 13.2 Support Model
       - Support Levels
       - Escalation Procedures
       - On-Call Rotation
       - Support Documentation
       - Knowledge Base Requirements

# 14. APPENDICES
    - Glossary of Technical Terms
    - Acronyms
    - Technology References
    - Architecture Diagrams (descriptions)
    - API Documentation Structure
    - Database Schema Details
    - Configuration Examples
    - Code Examples (if applicable)

=== CRITICAL REQUIREMENTS ===

1. BE TECHNICALLY PRECISE: Use specific technologies, patterns, and architectural decisions
2. BE COMPREHENSIVE: Cover ALL technical aspects needed for implementation
3. BE DETAILED: Provide enough detail for developers to implement without ambiguity
4. INCLUDE ALL INTEGRATIONS: Document every integration point with technical specifications
5. ADDRESS ALL REQUIREMENTS: Map every requirement to technical implementation
6. CONSIDER SCALABILITY: Design for enterprise-scale from the start
7. SECURITY FIRST: Include comprehensive security measures
8. PERFORMANCE FOCUSED: Address all performance requirements with specific targets
9. USE MARKDOWN: Format with proper headings, code blocks, tables, and structure
10. ENTERPRISE QUALITY: This document will guide critical technical implementation - ensure highest quality

Generate the complete TDD document now. Make it comprehensive, technically detailed, and implementation-ready.`
}




