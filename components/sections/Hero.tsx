import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CodeTerminal } from "./CodeTerminal";

export function Hero() {
  return (
    <section className="section-grid-bg relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
      <div className="absolute inset-0 -z-10 bg-glow-radial" aria-hidden="true" />

      <Container className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <p className="eyebrow">Elora Tech Institute · Cohort platform</p>

          <h1 className="mt-5 text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
            Learn, build and grow with{" "}
            <span className="bg-brand-gradient bg-clip-text text-transparent">ETI cohorts</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
            Explore practical learning programmes, discover upcoming classes and choose the cohort
            that fits your goals.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href="#curriculum" className="btn-primary">
              Explore cohorts
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <CodeTerminal />
        </div>
      </Container>
    </section>
  );
}
