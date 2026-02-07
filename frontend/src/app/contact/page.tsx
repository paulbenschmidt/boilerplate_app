import Link from "next/link"
import { Button } from "@/components/components/Button"
import { Header, Footer } from "@/components/landing/"

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="px-6 pt-32 pb-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/30 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              Contact
            </div>
            <h1 className="font-serif text-4xl font-medium text-foreground lg:text-5xl">
              Get in Touch
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Have questions, feedback, or just want to say hello? We&apos;d love to hear from you.
            </p>
          </div>

          {/* Email */}
          <section className="mb-8 rounded-2xl border border-border bg-muted/20 p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg border border-border bg-background">
                <svg className="h-5 w-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="mb-2 font-serif text-xl font-medium text-foreground">
                  Email
                </h2>
                <p className="mb-3 text-muted-foreground">
                  Send us an email and we&apos;ll get back to you within a day or two.
                </p>
                <a
                  href="mailto:hello@friendsoffriendsapp.com"
                  className="text-brand hover:underline"
                >
                  hello@friendsoffriendsapp.com
                </a>
              </div>
            </div>
          </section>

          {/* CTA */}
          <div className="text-center mt-12">
            <p className="mb-6 text-muted-foreground">
              Ready to see who&apos;s in your network?
            </p>
            <Link href="/signup">
              <Button size="md" className="bg-brand hover:bg-brand-hover text-white rounded-lg px-5 py-2.5 flex items-center gap-2 mx-auto">
                Get started
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
