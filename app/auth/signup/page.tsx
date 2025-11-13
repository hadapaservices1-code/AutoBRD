'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { AnimatedButton } from '@/components/ui/animated-button'
import { AnimatedInput } from '@/components/ui/animated-input'
import { AnimatedCard } from '@/components/ui/animated-card'
import { AnimatedText } from '@/components/ui/animated-text'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { signUpSchema } from '@/lib/validators/brd-schemas'
import { z } from 'zod'
import { motion } from 'framer-motion'

type SignUpFormData = z.infer<typeof signUpSchema>

export default function SignUpPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpFormData) => {
    setError(null)
    setSuccess(false)

    try {
      const supabase = createClient()
      const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      })

      if (signUpError) throw signUpError

      // Store user profile data if user was created
      if (signUpData.user) {
        const { error: profileError } = await supabase
          .from('user_profiles')
          // @ts-ignore - Supabase types issue with updated package version
          .insert({
            id: signUpData.user.id,
            full_name: data.full_name,
            company: data.company || null,
            phone: data.phone || null,
            job_title: data.job_title || null,
          })

        if (profileError) {
          console.error('Error creating user profile:', profileError)
          // Don't throw here - account is created, profile can be updated later
        }
      }

      setSuccess(true)
      // Optionally redirect after a delay
      setTimeout(() => {
        router.push('/auth/login')
      }, 2000)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during sign up')
    }
  }

  return (
    <AnimatedBackground variant="gradient">
      <div className="min-h-screen flex items-center justify-center py-12 p-4">
        <AnimatedCard className="max-w-md w-full space-y-8 p-8" delay={0.1}>
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <AnimatedText variant="h2" className="text-center text-gray-900">
              AutoBRD
            </AnimatedText>
            <AnimatedText variant="p" className="mt-2 text-center text-gray-600" delay={0.1}>
              Create your account
            </AnimatedText>
          </motion.div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {error && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg"
              >
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg"
              >
                Account created successfully! Please check your email for the confirmation link. Redirecting to login...
              </motion.div>
            )}
            <div className="space-y-4">
              <AnimatedInput
                id="full_name"
                type="text"
                label={
                  <>
                    Full Name <span className="text-red-500">*</span>
                  </>
                }
                placeholder="John Doe"
                {...register('full_name')}
                error={errors.full_name?.message}
              />
              <AnimatedInput
                id="email"
                type="email"
                label={
                  <>
                    Email address <span className="text-red-500">*</span>
                  </>
                }
                placeholder="you@example.com"
                {...register('email')}
                error={errors.email?.message}
              />
              <AnimatedInput
                id="password"
                type="password"
                label={
                  <>
                    Password <span className="text-red-500">*</span>
                  </>
                }
                placeholder="••••••••"
                {...register('password')}
                error={errors.password?.message}
              />
              <AnimatedInput
                id="company"
                type="text"
                label="Company"
                placeholder="Acme Inc."
                {...register('company')}
                error={errors.company?.message}
              />
              <AnimatedInput
                id="job_title"
                type="text"
                label="Job Title"
                placeholder="Product Manager"
                {...register('job_title')}
                error={errors.job_title?.message}
              />
              <AnimatedInput
                id="phone"
                type="tel"
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
                {...register('phone')}
                error={errors.phone?.message}
              />
            </div>

            <div className="space-y-3">
              <AnimatedButton
                type="submit"
                disabled={isSubmitting || success}
                className="w-full"
                variant="gradient"
              >
                {isSubmitting ? 'Creating account...' : 'Sign up'}
              </AnimatedButton>
              <div className="text-center text-sm">
                <span className="text-gray-600">Already have an account? </span>
                <Link href="/auth/login" className="text-blue-600 hover:text-blue-500 font-medium transition-colors">
                  Sign in
                </Link>
              </div>
            </div>
          </form>
        </AnimatedCard>
      </div>
    </AnimatedBackground>
  )
}

