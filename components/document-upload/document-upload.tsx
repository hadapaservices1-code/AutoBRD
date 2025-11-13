'use client'

import { ReactBitsUpload } from '@/components/ui/react-bits-upload'

interface DocumentUploadProps {
  onUpload: (file: File) => Promise<void>
  isLoading?: boolean
}

export function DocumentUpload({ onUpload, isLoading }: DocumentUploadProps) {
  return (
    <ReactBitsUpload
      onUpload={onUpload}
      accept=".pdf,.docx,.txt"
      maxSize={10}
      isLoading={isLoading}
    />
  )
}
