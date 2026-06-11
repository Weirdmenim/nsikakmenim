import { NavLink } from "./NavLink";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-soft">
      <div className="site-container py-10">
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <p className="font-semibold tracking-[-0.02em] text-primary">Nsikak Menim</p>
            <p className="mt-2 text-sm text-secondary">Growth & Product Marketing Associate</p>
            <p className="mt-4 text-sm text-muted">Customer insight into practical growth decisions.</p>
          </div>
          <div className="flex flex-col gap-2 text-sm text-secondary md:items-end">
            <p>Lagos, Nigeria</p>
            <a className="focus-ring hover:text-accent" href="mailto:nemenim@gmail.com">nemenim@gmail.com</a>
            <NavLink className="focus-ring hover:text-accent" href="https://www.linkedin.com/in/nsikak-menim-07b772415/">LinkedIn</NavLink>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-xs text-muted">
          © {new Date().getFullYear()} Nsikak Menim. Growth and Product Marketing portfolio.
        </div>
      </div>
    </footer>
  );
}
