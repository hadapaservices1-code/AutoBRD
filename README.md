# AutoBRD - BRD Refinement Application

A comprehensive application for refining Business Requirements Documents (BRD) and automatically generating Technical Design Documents (TDD) using AI.

## Features

- 📄 **Document Upload**: Upload BRD files in PDF, DOCX, or TXT format
- 🤖 **AI-Powered Analysis**: Automatic requirement extraction and consistency checking
- ❓ **Interactive Q&A**: AI-generated questions to fill missing information
- 📝 **Expectation Collection**: Gather customer expectations for performance, scalability, security, etc.
- 📋 **Document Generation**: Automatically generate completed BRD and TDD documents
- 🔒 **Secure**: Row-level security with Supabase authentication

## Tech Stack

- **Frontend**: Next.js 16, TypeScript, Tailwind CSS, React Hook Form
- **Backend**: Supabase (PostgreSQL, Storage, Auth)
- **AI**: OpenAI GPT-4
- **Validation**: Zod
- **File Parsing**: pdf-parse, mammoth

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Supabase account
- OpenAI API key

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Set up Supabase:**
   - Create a new Supabase project
   - Run the migration file: `supabase/migrations/001_initial_schema.sql`
   - Create a storage bucket named `brd-documents` with public access
   - Get your Supabase URL and anon key

3. **Configure environment variables:**
   - Copy `.env.local.example` to `.env.local`
   - Fill in your credentials:
```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
OPENAI_API_KEY=your_openai_api_key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

4. **Run the development server:**
```bash
npm run dev
```

5. **Set up authentication:**
   - The app expects Supabase Auth to be configured
   - You'll need to create login/signup pages or use Supabase's built-in auth UI
   - For now, you can create a simple auth page at `/app/auth/login/page.tsx`

## Project Structure

```
AutoBRD/
├── app/                    # Next.js App Router
│   ├── api/               # API routes
│   ├── dashboard/         # Main application pages
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # UI components
│   ├── wizard/           # Multi-step wizard
│   ├── document-upload/  # File upload component
│   └── question-form/    # Question form component
├── lib/
│   ├── ai-prompts/       # AI prompt modules
│   ├── parsers/          # Document parsers
│   ├── repositories/     # Data access layer
│   ├── services/         # Business logic
│   ├── supabase/         # Supabase clients
│   └── validators/       # Zod schemas
├── supabase/
│   └── migrations/       # Database migrations
└── types/                # TypeScript types
```

## Usage Flow

1. **Upload BRD**: User uploads a BRD document (PDF, DOCX, or TXT)
2. **Analysis**: AI analyzes the document and extracts requirements
3. **Questions**: System generates questions for missing information
4. **Responses**: User answers the questions
5. **Expectations**: User provides customer expectations
6. **Generation**: System generates completed BRD and TDD documents
7. **Download**: User can download the generated documents

## API Endpoints

- `POST /api/brd/upload` - Upload and analyze BRD
- `POST /api/brd/expectations` - Save customer expectations
- `POST /api/brd/responses` - Save client responses
- `POST /api/brd/generate` - Generate final documents
- `GET /api/brd/[sessionId]` - Get session data

## Database Schema

The application uses the following main tables:
- `brd_sessions` - Tracks BRD processing sessions
- `brd_documents` - Stores uploaded documents
- `brd_analyses` - Stores AI analysis results
- `customer_expectations` - Stores customer expectations
- `client_responses` - Stores answers to questions
- `generated_documents` - Stores generated BRD and TDD

## Development

- **Type checking**: `npm run type-check`
- **Linting**: `npm run lint`
- **Testing**: `npm test`

## Notes

- Make sure to set up Supabase authentication before using the app
- The OpenAI API key is required for document analysis and generation
- File uploads are limited to 10MB
- Supported file types: PDF, DOCX, TXT

## License

MIT




