const steps = [
  {
    number: "1",
    title: "Add Your Friends",
    description:
      "Sign up and connect with the people you already know. Your network is the foundation.",
  },
  {
    number: "2",
    title: "Explore the Map",
    description:
      "See where your friends and their friends are located. Plan trips or discover who's nearby.",
  },
  {
    number: "3",
    title: "Get Introduced",
    description:
      "Interested in connecting with a friend of a friend? Request an introduction through your mutual connection.",
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-6 bg-muted/30">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground tracking-tight">
            How It Works
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Three simple steps to start making real-world connections.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="text-center space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand text-white font-semibold text-lg">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-foreground">
                {step.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed max-w-sm mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
