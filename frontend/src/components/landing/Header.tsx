'use client'

import Link from "next/link"
import { Logo } from "../Logo"

export function Header() {

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border/50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Logo size="md" />
          <span className="font-serif text-2xl font-medium text-foreground cursor-pointer">Friends of Friends</span>
        </Link>
        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden sm:block"
          >
            Log in
          </Link>
        </div>
      </div>
    </header>
  )
}
