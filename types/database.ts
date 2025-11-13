export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      brd_sessions: {
        Row: {
          id: string
          user_id: string
          status: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          status?: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          status?: string
          created_at?: string
          updated_at?: string
        }
      }
      brd_documents: {
        Row: {
          id: string
          session_id: string
          file_name: string
          file_type: string
          file_size: number
          storage_path: string
          raw_content: string | null
          parsed_content: Json | null
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          file_name: string
          file_type: string
          file_size: number
          storage_path: string
          raw_content?: string | null
          parsed_content?: Json | null
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          file_name?: string
          file_type?: string
          file_size?: number
          storage_path?: string
          raw_content?: string | null
          parsed_content?: Json | null
          created_at?: string
        }
      }
      brd_analyses: {
        Row: {
          id: string
          session_id: string
          requirements: Json
          missing_info_questions: Json
          consistency_issues: Json
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          requirements: Json
          missing_info_questions: Json
          consistency_issues: Json
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          requirements?: Json
          missing_info_questions?: Json
          consistency_issues?: Json
          created_at?: string
        }
      }
      customer_expectations: {
        Row: {
          id: string
          session_id: string
          expectations: Json
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          expectations: Json
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          expectations?: Json
          created_at?: string
        }
      }
      client_responses: {
        Row: {
          id: string
          session_id: string
          question_id: string
          response: string
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          question_id: string
          response: string
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          question_id?: string
          response?: string
          created_at?: string
        }
      }
      generated_documents: {
        Row: {
          id: string
          session_id: string
          document_type: string
          content: string
          storage_path: string | null
          created_at: string
        }
        Insert: {
          id?: string
          session_id: string
          document_type: string
          content: string
          storage_path?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          session_id?: string
          document_type?: string
          content?: string
          storage_path?: string | null
          created_at?: string
        }
      }
      user_profiles: {
        Row: {
          id: string
          full_name: string | null
          company: string | null
          phone: string | null
          job_title: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          full_name?: string | null
          company?: string | null
          phone?: string | null
          job_title?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          full_name?: string | null
          company?: string | null
          phone?: string | null
          job_title?: string | null
          created_at?: string
          updated_at?: string
        }
      }
    }
  }
}

