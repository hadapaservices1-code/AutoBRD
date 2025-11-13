/**
 * Mock data helpers for testing without OpenAI API
 */

export const mockBRDContent = `
# Business Requirements Document

## Project Overview
This document outlines the requirements for a new web application that allows users to upload and analyze Business Requirements Documents (BRD) using AI.

## Functional Requirements

### FR-1: User Authentication
- Users must be able to create an account with email and password
- Users must be able to sign in securely
- Password must meet minimum security requirements

### FR-2: Document Upload
- Users should be able to upload BRD documents
- Supported formats: PDF, DOCX, TXT
- Maximum file size: 10MB

### FR-3: AI Analysis
- System should analyze uploaded documents
- Extract key requirements
- Identify missing information

## Non-Functional Requirements

### NFR-1: Performance
- System should respond within 2 seconds
- Support concurrent users

### NFR-2: Security
- All data must be encrypted
- User authentication required
`

export const mockAnalysis = {
  requirements: [
    {
      id: 'req-1',
      title: 'User Authentication',
      description: 'Users must be able to sign up and sign in securely',
      priority: 'high',
      category: 'functional'
    },
    {
      id: 'req-2',
      title: 'Document Upload',
      description: 'Users should be able to upload BRD documents in PDF, DOCX, or TXT format',
      priority: 'high',
      category: 'functional'
    },
    {
      id: 'req-3',
      title: 'Performance Requirements',
      description: 'System should respond within 2 seconds for most operations',
      priority: 'medium',
      category: 'non-functional'
    },
    {
      id: 'req-4',
      title: 'Data Security',
      description: 'All user data must be encrypted and stored securely',
      priority: 'high',
      category: 'non-functional'
    }
  ],
  consistency_issues: [
    {
      id: 'issue-1',
      type: 'missing',
      description: 'No mention of error handling strategy',
      affected_requirements: ['req-1', 'req-2'],
      severity: 'medium'
    },
    {
      id: 'issue-2',
      type: 'ambiguity',
      description: 'Unclear definition of "most operations" in performance requirement',
      affected_requirements: ['req-3'],
      severity: 'low'
    }
  ]
}

export const mockQuestions = [
  {
    id: 'q-1',
    question: 'What is the expected user load for the system?',
    category: 'performance',
    priority: 'high',
    context: 'This information is needed to determine scalability requirements'
  },
  {
    id: 'q-2',
    question: 'What are the security compliance requirements? (e.g., GDPR, HIPAA, SOC 2)',
    category: 'security',
    priority: 'high',
    context: 'Needed to ensure proper security measures and compliance'
  },
  {
    id: 'q-3',
    question: 'What is the target deployment environment? (cloud, on-premise, hybrid)',
    category: 'technical',
    priority: 'medium',
    context: 'Required for infrastructure planning'
  },
  {
    id: 'q-4',
    question: 'What is the expected budget range for this project?',
    category: 'business',
    priority: 'medium'
  },
  {
    id: 'q-5',
    question: 'What is the target go-live date?',
    category: 'timeline',
    priority: 'high'
  }
]




