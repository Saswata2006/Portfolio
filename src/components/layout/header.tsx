'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { Menu } from 'lucide-react'
import { site } from '@/config/site'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from '@/components/ui/sheet'
import { ThemeToggle } from '@/components/shared/theme-toggle'
export function Header() {
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const [openedPath, setOpenedPath] = useState(path)
  const links = site.navigation.map((item) => (
    <Link
      key={item.href}
      href={item.href}
      onClick={() => setOpen(false)}
      aria-current={
        path === item.href || path.startsWith(item.href + '/')
          ? 'page'
          : undefined
      }
      className="nav-link"
    >
      {item.label}
    </Link>
  ))
  return (
    <header className="border-border/70 bg-background/90 sticky top-0 z-40 border-b backdrop-blur-xl">
      <div className="container-page flex h-20 items-center justify-between gap-4">
        <Link href="/" className="wordmark" aria-label={`${site.name} home`}>
          {site.wordmark}
          <span className="text-accent">.</span>
        </Link>
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {links}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="md:hidden">
            <Sheet
              open={open && openedPath === path}
              onOpenChange={(value) => {
                setOpenedPath(path)
                setOpen(value)
              }}
            >
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Open navigation"
                >
                  <Menu aria-hidden="true" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Navigate</SheetTitle>
                  <SheetDescription>Explore the portfolio.</SheetDescription>
                </SheetHeader>
                <nav
                  aria-label="Mobile navigation"
                  className="flex flex-col gap-6 px-6 py-8 text-2xl"
                >
                  {links}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
