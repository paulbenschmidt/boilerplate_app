export function HeroSection() {
  return (
    <section className="min-h-[calc(100vh-8rem)] flex items-center pt-36 lg:pt-20 pb-8 px-6">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Left Column - Copy */}
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.1] tracking-tight text-foreground text-balance">
                Life is Richer with Friends of Friends
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg text-pretty">
                Join the movement of in-person connection.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
