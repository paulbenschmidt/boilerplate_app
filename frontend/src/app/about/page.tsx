import Link from "next/link"
import { Button } from "@/components/components/Button"
import { Header, Footer } from "@/components/landing/"


export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="px-6 pt-32 pb-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="mb-12">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-muted/30 px-4 py-1.5 text-sm text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
              About
            </div>
            <h1 className="font-serif text-4xl font-medium text-foreground lg:text-5xl">
              About Friends of Friends
            </h1>
          </div>

          {/* Mission */}
          <section className="mb-12">
            <h2 className="mb-4 font-serif text-2xl font-medium text-foreground">
              Our Mission
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground lg:text-lg">
              Friends of Friends exists to help deepen in-person relationships. In an age of virtual connections and a growing loneliness epidemic, we want to make meeting up with friends—and friends of friends—easier and more accessible.
            </p>
            <p className="leading-relaxed text-muted-foreground lg:text-lg">
              Whether you&apos;re traveling to a new city or just looking for a friendly face nearby, Friends of Friends helps you discover the people in your extended network who are close by and open to connecting.
            </p>
          </section>

          {/* How It Works */}
          <section className="mb-12 rounded-2xl border border-border bg-muted/20 p-8">
            <h2 className="mb-6 font-serif text-2xl font-medium text-foreground">
              How It Works
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              See where your friends and their friends live on a map. When you&apos;re planning a trip or moving somewhere new, you can reach out through your mutual connection to make an introduction. It&apos;s that simple.
            </p>
            <p className="leading-relaxed text-muted-foreground">
              We believe the best connections happen through trust. That&apos;s why second-degree connections are always introduced through someone you both know—adding a layer of privacy and familiarity to every interaction.
            </p>
          </section>

          {/* Privacy */}
          <section className="mb-12">
            <h2 className="mb-4 font-serif text-2xl font-medium text-foreground">
              Privacy First
            </h2>
            <p className="leading-relaxed text-muted-foreground lg:text-lg">
              Your exact location is never shared. Friends of Friends is built on the principle that geographical anonymity and personal privacy are essential to creating a safe, trusted platform. You control who sees your information and how you&apos;re contacted.
            </p>
          </section>

          {/* Contact */}
          <section className="mb-12 rounded-2xl border-2 border-brand/20 bg-brand/5 p-8">
            <h2 className="mb-4 font-serif text-2xl font-medium text-foreground">
              Get in Touch
            </h2>
            <p className="mb-4 leading-relaxed text-muted-foreground">
              Have questions, feedback, or just want to say hello? We&apos;d love to hear from you.
            </p>
            <a href="mailto:hello@friendsoffriendsapp.com" className="text-brand hover:underline">
              hello@friendsoffriendsapp.com
            </a>
          </section>

          {/* CTA */}
          <div className="text-center">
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
