import Link from "next/link"
import { Logo } from "../Logo"

export function Footer() {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Logo size="md" />
              <span className="font-semibold text-foreground">Friends of Friends</span>
            </Link>
            <p className="text-sm text-muted-foreground max-w-xs">
              A social app built to connect friends in real life.
            </p>
          </div>

          <div className="flex gap-12">
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Product</h4>
              <nav className="flex flex-col gap-2">
                <Link
                  href="/#features"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Features
                </Link>
                <Link
                  href="/#how-it-works"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  How it works
                </Link>
              </nav>
            </div>
            <div className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">Company</h4>
              <nav className="flex flex-col gap-2">
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  About
                </Link>
                <Link
                  href="/contact"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Contact
                </Link>
                <Link
                  href="/privacy"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privacy
                </Link>
                <Link
                  href="/terms"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Terms
                </Link>
              </nav>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Friends of Friends. All rights reserved.</p>
          <p className="text-sm text-muted-foreground">Bringing people together.</p>
        </div>
      </div>
    </footer>
  )
}
