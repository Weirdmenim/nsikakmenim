import { Button } from "./Button";

export function ContactCTA() {
  return (
    <section id="contact" className="site-container py-16 md:py-24">
      <div className="border border-line bg-dark p-8 text-white md:p-12 lg:p-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.26em] text-accent-soft">Contact</p>
            <h2 className="font-display text-[clamp(2rem,4vw,3.8rem)] leading-[0.98] tracking-[-0.04em]">
              Working through an early-stage positioning, GTM, or product-adoption challenge?
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 md:text-lg">
              Reach Nsikak directly for Growth and Product Marketing opportunities, early-stage product work, and venture-building conversations.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <Button href="mailto:nemenim@gmail.com" variant="primary" className="border-white bg-white text-dark hover:border-accent-soft hover:bg-accent-soft">
              Email Nsikak
            </Button>
            <Button href="https://www.linkedin.com/in/nsikak-menim-07b772415/" variant="outline" className="border-white/25 text-white hover:border-white hover:bg-white hover:text-dark">
              Connect on LinkedIn
            </Button>
            <Button href="/downloads/nsikak-menim-cv.pdf" variant="outline" className="border-white/25 text-white hover:border-white hover:bg-white hover:text-dark">
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
