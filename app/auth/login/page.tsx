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
import { signInSchema } from '@/lib/validators/brd-schemas'
import { z } from 'zod'
import { motion } from 'framer-motion'

type SignInFormData = z.infer<typeof signInSchema>

export default function LoginPage() {
  const router = useRouter()
  const [error, setError] = useState<string | null>(null)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  })

  const onSubmit = async (data: SignInFormData) => {
    setError(null)
    try {
      const supabase = createClient()
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      })

      if (signInError) throw signInError

      router.push('/dashboard')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during sign in')
    }
  }

  return (
    <AnimatedBackground variant="gradient">
      <div className="min-h-screen flex items-center justify-center p-4">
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
              Sign in to your account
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
            <div className="space-y-4">
              <AnimatedInput
                id="email"
                type="email"
                label="Email address"
                placeholder="you@example.com"
                {...register('email')}
                error={errors.email?.message}
              />
              <AnimatedInput
                id="password"
                type="password"
                label="Password"
                placeholder="••••••••"
                {...register('password')}
                error={errors.password?.message}
              />
            </div>

            <div className="space-y-3">
              <AnimatedButton
                type="submit"
                disabled={isSubmitting}
                className="w-full"
                variant="gradient"
              >
                {isSubmitting ? 'Signing in...' : 'Sign in'}
              </AnimatedButton>
              <div className="text-center text-sm">
                <span className="text-gray-600">Don't have an account? </span>
                <Link href="/auth/signup" className="text-blue-600 hover:text-blue-500 font-medium transition-colors">
                  Sign up
                </Link>
              </div>
            </div>
          </form>
        </AnimatedCard>
      </div>
    </AnimatedBackground>
  )
}

