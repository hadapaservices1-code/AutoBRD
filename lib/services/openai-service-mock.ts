/**
 * Mock OpenAI service for testing without API credits
 * Returns sample responses that match the expected format
 */

export async function callOpenAIMock(
  prompt: string,
  model?: string,
  temperature: number = 0.3
): Promise<string> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))

  // Detect what type of prompt this is based on content
  // Check for missing info questions first (more specific)
  if (prompt.includes('missing information') || prompt.includes('Generate a list of questions') || prompt.includes('questions to ask the client')) {
    // Missing Info Questions response - must return an array directly
    return JSON.stringify([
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
    ])
  }

  // Check for BRD analysis (more specific - check for consistency_issues in response structure)
  if (prompt.includes('analyze the following BRD') || prompt.includes('consistency_issues') || (prompt.includes('requirements') && prompt.includes('consistency_issues'))) {
    // BRD Analysis response - returns object with requirements and consistency_issues (NO missing_info_questions)
    return JSON.stringify({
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
    })
  }

  if (prompt.includes('completed BRD') || prompt.includes('final BRD')) {
    // Completed BRD generation
    return `# Completed Business Requirements Document

## 1. Introduction
This document outlines the complete business requirements for the AutoBRD system, incorporating all user responses and clarifications.

## 2. Functional Requirements

### 2.1 User Authentication
- Users must be able to sign up with email and password
- Users must be able to sign in securely
- Password must meet security requirements (minimum 6 characters)
- User profile information should be stored (name, company, job title, phone)

### 2.2 Document Management
- Users can upload BRD documents
- Supported formats: PDF, DOCX, TXT
- Maximum file size: 10MB
- Documents should be stored securely with access control

### 2.3 AI-Powered Analysis
- System should analyze uploaded BRD documents
- Extract requirements automatically
- Identify missing information
- Generate questions for clarification

### 2.4 Document Generation
- Generate completed BRD documents
- Generate Technical Design Documents (TDD)
- Allow users to download generated documents

## 3. Non-Functional Requirements

### 3.1 Performance
- System should respond within 2 seconds for most operations
- Support up to 1000 concurrent users
- File upload should complete within 30 seconds for files up to 10MB

### 3.2 Security
- All data must be encrypted in transit (HTTPS)
- User authentication required for all operations
- Row-level security on database tables
- Secure file storage with access control

### 3.3 Scalability
- System should scale horizontally
- Database should handle increasing load
- Storage should accommodate growing document volume

### 3.4 Usability
- Intuitive user interface
- Clear error messages
- Responsive design for mobile and desktop

## 4. Technical Requirements
- Built with Next.js 14 and TypeScript
- Uses Supabase for backend (PostgreSQL + Storage)
- OpenAI integration for AI features
- Tailwind CSS for styling

## 5. Business Rules
- Only authenticated users can upload documents
- Users can only access their own documents
- Documents are processed asynchronously
- Generated documents are stored for future reference

## 6. Constraints
- File size limit: 10MB
- Supported file types: PDF, DOCX, TXT only
- Requires OpenAI API access for AI features
- Requires Supabase account for backend services
`
  }

  if (prompt.includes('Technical Design Document') || prompt.includes('TDD')) {
    // TDD generation
    return `# Technical Design Document

## 1. System Architecture

### 1.1 Overview
The AutoBRD system follows a modern web application architecture with:
- Frontend: Next.js 14 with React and TypeScript
- Backend: Supabase (PostgreSQL + Storage + Auth)
- AI Integration: OpenAI API
- Deployment: Vercel or similar platform

### 1.2 Technology Stack
- **Frontend Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Forms**: React Hook Form with Zod validation
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **AI Service**: OpenAI API (GPT-4o)

## 2. Component Design

### 2.1 Authentication Module
- Sign up page with user profile creation
- Sign in page with session management
- Protected routes using middleware
- User profile storage in user_profiles table

### 2.2 Document Processing Module
- File upload component with drag-and-drop
- Document parser (PDF using pdf-parse, DOCX using mammoth, TXT direct)
- AI analysis integration
- Document storage and retrieval
- Session management for multi-step workflow

### 2.3 AI Analysis Module
- BRD analysis service
- Question generation service
- Document completion service
- TDD generation service

### 2.4 UI Components
- Wizard component for multi-step process
- Document upload component
- Question form component
- Results display component

## 3. API Design

### 3.1 Endpoints
- POST /api/brd/upload - Upload and analyze BRD
- POST /api/brd/responses - Save user responses to questions
- POST /api/brd/expectations - Save customer expectations
- POST /api/brd/generate - Generate final BRD and TDD documents
- GET /api/brd/[sessionId] - Get session data
- GET /api/test/openai - Test OpenAI connection

### 3.2 Request/Response Formats
- File uploads use FormData
- Other endpoints use JSON
- All responses follow consistent error format

## 4. Database Schema

### 4.1 Tables
- **user_profiles**: User information (id, full_name, company, phone, job_title)
- **brd_sessions**: Processing sessions (id, user_id, status, timestamps)
- **brd_documents**: Uploaded documents (id, session_id, file metadata, content)
- **brd_analyses**: AI analysis results (id, session_id, requirements, questions, issues)
- **customer_expectations**: User expectations (id, session_id, expectations JSON)
- **client_responses**: User answers (id, session_id, question_id, response)
- **generated_documents**: Final documents (id, session_id, document_type, content)

### 4.2 Relationships
- All tables reference brd_sessions
- brd_sessions references auth.users
- Row-level security on all tables

## 5. Security Considerations

### 5.1 Authentication
- Supabase Auth for user authentication
- Session management via cookies
- Protected API routes check authentication

### 5.2 Authorization
- Row-level security (RLS) on all tables
- Users can only access their own data
- API routes verify user ownership

### 5.3 Data Protection
- File upload validation (type, size)
- Input validation using Zod schemas
- SQL injection prevention via Supabase client
- XSS prevention via React's built-in escaping

### 5.4 API Security
- Environment variables for sensitive keys
- No API keys exposed to client
- Rate limiting considerations
- Error messages don't expose sensitive info

## 6. Error Handling

### 6.1 Client-Side
- Form validation errors displayed inline
- API errors shown to user with helpful messages
- Loading states for async operations

### 6.2 Server-Side
- Try-catch blocks in all API routes
- Proper HTTP status codes
- Detailed error logging
- User-friendly error messages

## 7. Performance Optimization

### 7.1 Frontend
- Code splitting via Next.js
- Image optimization
- Lazy loading where appropriate
- Efficient re-renders with React

### 7.2 Backend
- Database indexes on foreign keys
- Efficient queries
- Connection pooling via Supabase
- Async processing for AI operations

## 8. Deployment Considerations

### 8.1 Environment Variables
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY
- OPENAI_API_KEY
- OPENAI_MODEL (optional)
- USE_OPENAI_MOCK (for testing)

### 8.2 Build Process
- TypeScript compilation
- Next.js optimization
- Static page generation where possible

## 9. Testing Strategy

### 9.1 Unit Tests
- Component tests with React Testing Library
- Service tests with mocked dependencies
- Validation schema tests

### 9.2 Integration Tests
- API route tests
- Database operation tests
- End-to-end workflow tests

### 9.3 Mock Mode
- Mock OpenAI service for testing without credits
- Sample data generators
- Test fixtures
`
  }

  // Default response
  return JSON.stringify({ 
    message: 'Mock response', 
    note: 'This is a mock response. Set USE_OPENAI_MOCK=false to use real API.',
    prompt_preview: prompt.substring(0, 100) + '...'
  })
}

export async function parseJSONResponseMock<T>(response: string): Promise<T> {
  try {
    // Try to extract JSON from markdown code blocks if present
    const jsonMatch = response.match(/```(?:json)?\s*(\{[\s\S]*\}|\[[\s\S]*\])\s*```/)
    if (jsonMatch) {
      return JSON.parse(jsonMatch[1]) as T
    }
    return JSON.parse(response) as T
  } catch (error) {
    console.error('JSON Parse Error:', error, 'Response:', response)
    throw new Error(`Failed to parse JSON response: ${error instanceof Error ? error.message : 'Unknown error'}`)
  }
}

