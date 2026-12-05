'use client'
import { ThemeProvider } from 'next-themes'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ScrollEffects } from '@/components/layout/scroll-effects'
import type { ReactNode } from 'react'
export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="light"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipProvider>
        <ScrollEffects />
        {children}
      </TooltipProvider>
    </ThemeProvider>
  )
}
