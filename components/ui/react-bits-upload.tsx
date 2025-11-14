'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { AnimatedButton } from './animated-button'
import { cn } from '@/lib/utils'

interface ReactBitsUploadProps {
  onUpload: (file: File) => Promise<void>
  accept?: string
  maxSize?: number // in MB
  isLoading?: boolean
  className?: string
}

export function ReactBitsUpload({
  onUpload,
  accept = '.pdf,.docx,.txt',
  maxSize = 10,
  isLoading = false,
  className,
}: ReactBitsUploadProps) {
  const [dragActive, setDragActive] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const dropZoneRef = useRef<HTMLDivElement>(null)
  const dragCounterRef = useRef(0)

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Check if dragging files - support both modern and legacy APIs
    const hasFiles = e.dataTransfer.types 
      ? (Array.from(e.dataTransfer.types).includes('Files') || Array.from(e.dataTransfer.types).some(type => type === 'application/x-moz-file'))
      : true // Fallback: assume files if types not available
    
    if (!hasFiles) {
      return
    }
    
    dragCounterRef.current++
    if (dragCounterRef.current === 1) {
      setDragActive(true)
    }
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    dragCounterRef.current--
    
    // Only deactivate when counter reaches 0 (we've left the drop zone)
    if (dragCounterRef.current <= 0) {
      dragCounterRef.current = 0
      setDragActive(false)
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    // Always set dropEffect to allow drop
    e.dataTransfer.dropEffect = 'copy'
    
    // Ensure drag active state is set
    if (!dragActive) {
      setDragActive(true)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    
    dragCounterRef.current = 0
    setDragActive(false)
    setError(null)

    // Get files from dataTransfer
    const dataTransfer = e.dataTransfer
    if (!dataTransfer) {
      setError('Drop event error: no data transfer object')
      return
    }

    const files = dataTransfer.files
    if (!files || files.length === 0) {
      setError('No file was dropped. Please try again.')
      return
    }

    // Process the first file
    const droppedFile = files[0]
    if (!droppedFile || !(droppedFile instanceof File)) {
      setError('Invalid file object received')
      return
    }

    // Process the file
    handleFile(droppedFile)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (selectedFile: File) => {
    setError(null)
    
    // Basic validation
    if (!selectedFile || !selectedFile.name) {
      setError('Invalid file selected')
      setFile(null)
      return
    }
    
    // Validate file size
    const fileSizeMB = selectedFile.size / (1024 * 1024)
    if (fileSizeMB > maxSize) {
      setError(`File size exceeds ${maxSize}MB limit`)
      setFile(null)
      return
    }

    // Validate file type - check extension first, then MIME type as fallback
    const fileName = selectedFile.name.toLowerCase()
    const fileExtension = '.' + fileName.split('.').pop()
    const acceptedExtensions = accept.split(',').map(ext => ext.trim().toLowerCase())
    
    // Check file extension
    const hasValidExtension = acceptedExtensions.some(ext => {
      const normalizedExt = ext.startsWith('.') ? ext : '.' + ext
      return fileExtension === normalizedExt
    })
    
    // If extension doesn't match, check MIME type (but only if MIME type is set)
    let hasValidMimeType = false
    if (!hasValidExtension && selectedFile.type) {
      const validMimeTypes: Record<string, string[]> = {
        '.pdf': ['application/pdf'],
        '.docx': ['application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
        '.doc': ['application/msword'],
        '.txt': ['text/plain']
      }
      const mimeTypesForExt = validMimeTypes[fileExtension] || []
      hasValidMimeType = mimeTypesForExt.includes(selectedFile.type)
    }
    
    // Accept if extension matches OR MIME type matches
    if (!hasValidExtension && !hasValidMimeType) {
      setError(`File type not allowed. Accepted types: ${accept}`)
      setFile(null)
      return
    }

    // All validations passed - set the file
    setFile(selectedFile)
    setError(null)
  }

  const handleSubmit = async () => {
    console.log('ReactBitsUpload handleSubmit called, file:', file?.name)
    if (!file) {
      setError('Please select a file first')
      return
    }

    setError(null)
    try {
      console.log('Calling onUpload with file:', file.name)
      await onUpload(file)
      console.log('onUpload completed successfully')
      // Don't reset file here - let parent component handle success
    } catch (err) {
      console.error('onUpload error:', err)
      const errorMessage = err instanceof Error ? err.message : 'Upload failed'
      setError(errorMessage)
    }
  }

  const handleBrowse = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={cn('space-y-4', className)}>
      <div
        ref={dropZoneRef}
        className={cn(
          'relative border-2 border-dashed rounded-xl p-6 sm:p-8 md:p-12 text-center transition-all duration-300 cursor-pointer',
          dragActive
            ? 'border-blue-500 bg-blue-50/50 scale-[1.02]'
            : 'border-gray-300 bg-white/50 hover:border-blue-400 hover:bg-blue-50/30',
          error && 'border-red-500 bg-red-50/50'
        )}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
        onClick={handleBrowse}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={handleFileChange}
        />

        {/* Animated upload icon */}
        <motion.div
          className="flex justify-center mb-4 pointer-events-none"
          animate={{
            y: dragActive ? [-8, 8, -8] : 0,
          }}
          transition={{
            duration: 1.5,
            repeat: dragActive ? Infinity : 0,
            ease: 'easeInOut',
          }}
        >
          <motion.svg
            className="w-16 h-16 text-blue-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{
              rotate: dragActive ? [0, 10, -10, 0] : 0,
            }}
            transition={{
              duration: 0.5,
              repeat: dragActive ? Infinity : 0,
            }}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
            />
          </motion.svg>
        </motion.div>

        {/* Upload text */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2 pointer-events-none"
        >
          <h3 className="text-xl font-semibold text-gray-800">
            {dragActive ? 'Drop your file here' : 'Drag & drop your file'}
          </h3>
          <p className="text-sm text-gray-500">
            or <span className="text-blue-600 font-medium">browse</span> to choose a file
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Supported: {accept.replace(/\./g, '').toUpperCase()} • Max size: {maxSize}MB
          </p>
        </motion.div>

        {/* Animated border effect when dragging */}
        {dragActive && (
          <motion.div
            className="absolute inset-0 rounded-xl border-2 border-blue-500 pointer-events-none"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.5, scale: 1 }}
            exit={{ opacity: 0 }}
          />
        )}
      </div>

      {/* File preview */}
      <AnimatePresence>
        {file && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-200 rounded-lg p-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3 flex-1 min-w-0">
                {/* Success checkmark icon instead of spinning */}
                <motion.div
                  className="w-12 h-12 bg-green-500 rounded-lg flex items-center justify-center flex-shrink-0"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                >
                  <motion.svg
                    className="w-7 h-7 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </motion.svg>
                </motion.div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2">
                    <p className="font-semibold text-gray-900 truncate">{file.name}</p>
                    <motion.span
                      className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800 flex-shrink-0"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      Ready
                    </motion.span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB • Ready to upload
                  </p>
                </div>
              </div>
              <motion.button
                onClick={(e) => {
                  e.stopPropagation()
                  setFile(null)
                  setError(null)
                }}
                className="ml-3 text-gray-400 hover:text-red-500 transition-colors flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                aria-label="Remove file"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Error message */}
      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm"
          >
            {error}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Upload button */}
      <AnimatedButton
        onClick={handleSubmit}
        disabled={!file || isLoading}
        className="w-full"
        variant="gradient"
      >
        {isLoading ? (
          <span className="flex items-center justify-center">
            <motion.svg
              className="w-5 h-5 mr-2"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </motion.svg>
            Uploading...
          </span>
        ) : (
          'Upload File'
        )}
      </AnimatedButton>
    </div>
  )
}

