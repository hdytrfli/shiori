import { BookOpen, PlantPot } from "lucide-react"
import * as React from "react"

const steps = [
  { title: "Catalog first", description: "Keep title, author, status, and rating in one place." },
  {
    title: "Find anything fast",
    description: "Server-side search, filters, sorting, and pagination.",
  },
  { title: "Stay in sync", description: "Every change is published to open sessions instantly." },
]

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen bg-canvas lg:grid-cols-2">
      <section className="hidden flex-col justify-between border-r border-line bg-ink p-10 text-canvas lg:flex">
        <div className="flex items-center gap-2 text-sm font-semibold">
          <PlantPot className="size-5" />
          Shiori
        </div>
        <div className="max-w-lg">
          <h1 className="text-4xl leading-tight font-semibold tracking-tight">
            A quiet home for every book.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-6 text-canvas">
            Catalog, search, and manage your collection with a focused review-first workspace.
          </p>
          <div className="mt-10 space-y-5">
            {steps.map((step) => (
              <div key={step.title} className="flex gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full border border-line">
                  <BookOpen className="size-3.5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-sm font-medium">{step.title}</div>
                  <p className="mt-0.5 text-xs leading-5 text-canvas">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-canvas">
          Self-hosted. Typed end to end. No silent surprises.
        </div>
      </section>
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">{children}</div>
      </section>
    </div>
  )
}
