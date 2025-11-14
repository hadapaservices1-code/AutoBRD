'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface AnimatedBackgroundProps {
  variant?: 'gradient' | 'grid' | 'dots' | 'beams' | 'professional' | 'mesh' | 'shimmer' | 'lightning'
  className?: string
  children?: React.ReactNode
}

export function AnimatedBackground({ 
  variant = 'gradient', 
  className = '',
  children 
}: AnimatedBackgroundProps) {
  if (variant === 'gradient') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50"
          animate={{
            background: [
              'linear-gradient(135deg, #dbeafe 0%, #f3e8ff 50%, #fce7f3 100%)',
              'linear-gradient(135deg, #f3e8ff 0%, #fce7f3 50%, #dbeafe 100%)',
              'linear-gradient(135deg, #fce7f3 0%, #dbeafe 50%, #f3e8ff 100%)',
              'linear-gradient(135deg, #dbeafe 0%, #f3e8ff 50%, #fce7f3 100%)',
            ],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'grid') {
    return (
      <div className={cn('relative min-h-screen', className)}>
        <div className="absolute inset-0 bg-white">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
        </div>
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10"
          animate={{
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'dots') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        {/* Base gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50" />
        
        {/* Animated dots pattern */}
        <div className="absolute inset-0">
          <svg className="absolute inset-0 h-full w-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="dots-pattern"
                x="0"
                y="0"
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <circle cx="16" cy="16" r="1.5" fill="currentColor" className="text-blue-400/40" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#dots-pattern)" />
          </svg>
        </div>
        
        {/* Animated floating dots */}
        {[...Array(20)].map((_, i) => {
          const positions = [
            { x: '10%', y: '15%' }, { x: '25%', y: '30%' }, { x: '40%', y: '20%' },
            { x: '55%', y: '35%' }, { x: '70%', y: '25%' }, { x: '85%', y: '40%' },
            { x: '15%', y: '55%' }, { x: '30%', y: '65%' }, { x: '45%', y: '60%' },
            { x: '60%', y: '75%' }, { x: '75%', y: '70%' }, { x: '90%', y: '80%' },
            { x: '20%', y: '85%' }, { x: '35%', y: '90%' }, { x: '50%', y: '85%' },
            { x: '65%', y: '95%' }, { x: '80%', y: '88%' }, { x: '5%', y: '50%' },
            { x: '95%', y: '60%' }, { x: '12%', y: '75%' }
          ]
          const pos = positions[i % positions.length]
          const sizes = [2, 3, 4, 2.5, 3.5]
          const size = sizes[i % sizes.length]
          
          return (
            <motion.div
              key={i}
              className="absolute rounded-full bg-blue-400/30"
              style={{
                left: pos.x,
                top: pos.y,
                width: `${size}px`,
                height: `${size}px`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                ease: 'easeInOut',
                delay: (i * 0.2) % 2,
              }}
            />
          )
        })}
        
        {/* Pulsing dots overlay */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(59, 130, 246, 0.1) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Gradient overlay for depth */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-indigo-500/5"
          animate={{
            opacity: [0.4, 0.6, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'professional') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50" />
        
        {/* Animated mesh gradient overlay */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 80% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 60% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 50% 30%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 30% 70%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
              'radial-gradient(circle at 20% 50%, rgba(59, 130, 246, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(99, 102, 241, 0.15) 0%, transparent 50%), radial-gradient(circle at 40% 20%, rgba(139, 92, 246, 0.1) 0%, transparent 50%)',
            ],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.03)_1px,transparent_1px)] bg-[size:32px_32px]" />
        
        {/* Animated orbs */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full blur-3xl opacity-20"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              background: i === 0 
                ? 'radial-gradient(circle, rgba(59, 130, 246, 0.4), transparent)'
                : i === 1
                ? 'radial-gradient(circle, rgba(99, 102, 241, 0.4), transparent)'
                : 'radial-gradient(circle, rgba(139, 92, 246, 0.4), transparent)',
            }}
            animate={{
              x: [
                `${20 + i * 20}%`,
                `${80 - i * 20}%`,
                `${20 + i * 20}%`,
              ],
              y: [
                `${30 + i * 10}%`,
                `${70 - i * 10}%`,
                `${30 + i * 10}%`,
              ],
            }}
            transition={{
              duration: 15 + i * 5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 2,
            }}
          />
        ))}
        
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'mesh') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" />
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: `
              radial-gradient(at 0% 0%, rgba(59, 130, 246, 0.3) 0px, transparent 50%),
              radial-gradient(at 100% 0%, rgba(99, 102, 241, 0.3) 0px, transparent 50%),
              radial-gradient(at 100% 100%, rgba(139, 92, 246, 0.3) 0px, transparent 50%),
              radial-gradient(at 0% 100%, rgba(59, 130, 246, 0.3) 0px, transparent 50%)
            `,
          }}
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'shimmer') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50" />
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
          animate={{
            x: ['-100%', '200%'],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  if (variant === 'lightning') {
    return (
      <div className={cn('relative min-h-screen overflow-hidden', className)}>
        {/* Base dark gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
        
        {/* Animated lightning bolts */}
        {[...Array(5)].map((_, i) => {
          const delays = [0, 1.2, 2.5, 0.8, 1.8]
          const durations = [2.2, 2.8, 2.5, 2.1, 2.6]
          const repeatDelays = [3.5, 4.2, 3.8, 4.5, 3.2]
          
          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${15 + i * 20}%`,
                top: '-10%',
                width: '2px',
                height: '120%',
                background: 'linear-gradient(to bottom, transparent, rgba(147, 197, 253, 0.8), rgba(59, 130, 246, 0.9), rgba(147, 197, 253, 0.8), transparent)',
                filter: 'blur(1px)',
                transform: `rotate(${-5 + i * 2}deg)`,
              }}
              animate={{
                opacity: [0, 0, 1, 0.8, 0],
                y: ['-10%', '110%'],
              }}
              transition={{
                duration: durations[i],
                repeat: Infinity,
                ease: 'easeInOut',
                delay: delays[i],
                repeatDelay: repeatDelays[i],
              }}
            />
          )
        })}
        
        {/* Secondary lightning flashes */}
        {[...Array(3)].map((_, i) => {
          const flashDelays = [0, 2.1, 1.3]
          const flashRepeatDelays = [4.5, 5.2, 4.8]
          
          return (
            <motion.div
              key={`flash-${i}`}
              className="absolute inset-0"
              style={{
                background: `radial-gradient(circle at ${30 + i * 25}% ${40 + i * 10}%, rgba(147, 197, 253, 0.3), transparent 50%)`,
              }}
              animate={{
                opacity: [0, 0.6, 0],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 0.3,
                repeat: Infinity,
                ease: 'easeOut',
                delay: flashDelays[i],
                repeatDelay: flashRepeatDelays[i],
              }}
            />
          )
        })}
        
        {/* Subtle blue glow overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-transparent to-indigo-900/20"
          animate={{
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        
        {/* Grid pattern for depth */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:40px_40px] opacity-30" />
        
        <div className="relative z-10">{children}</div>
      </div>
    )
  }

  // beams variant
  return (
    <div className={cn('relative min-h-screen overflow-hidden', className)}>
      <div className="absolute inset-0 bg-white">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-full w-px bg-gradient-to-b from-transparent via-blue-500/20 to-transparent"
            style={{
              left: `${25 + i * 25}%`,
            }}
            animate={{
              y: ['-100%', '100%'],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 2,
            }}
          />
        ))}
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  )
}

