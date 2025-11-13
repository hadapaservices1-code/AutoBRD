import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { AnimatedBackground } from '@/components/ui/animated-background'
import { HomeHero } from '@/components/home-hero/home-hero'

export default async function Home() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  return (
    <AnimatedBackground variant="dots">
      <main className="min-h-screen p-4 flex items-center justify-center">
        <div className="w-full max-w-2xl mx-auto">
          <HomeHero />
        </div>
      </main>
    </AnimatedBackground>
  )
}




