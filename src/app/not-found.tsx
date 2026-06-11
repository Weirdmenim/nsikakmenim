import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <section className="site-container py-20 md:py-28">
      <div className="max-w-reading border border-line bg-surface p-8 md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-accent">Page not found</p>
        <h1 className="mt-5 font-display text-[clamp(2.5rem,6vw,5rem)] leading-[0.95] tracking-[-0.06em] text-primary">
          This page is not available.
        </h1>
        <p className="mt-6 text-base leading-8 text-secondary">
          The portfolio page you requested could not be found. You can return to the selected work page or go back to the homepage.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/work">View Work</Button>
          <Button href="/" variant="outline">Return Home</Button>
        </div>
      </div>
    </section>
  );
}
