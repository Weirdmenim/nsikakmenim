"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "./Button";
import { NavLink } from "./NavLink";

const links = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Download CV", href: "/downloads/nsikak-menim-cv.pdf" },
  { label: "Contact", href: "mailto:nemenim@gmail.com" },
];

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  if (!href.startsWith("/") || href.startsWith("/downloads/")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-background/95 backdrop-blur-md">
      <a href="#main-content" className="focus-ring sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-5 focus:z-[60] focus:bg-surface focus:px-4 focus:py-3 focus:text-sm focus:font-semibold">
        Skip to content
      </a>
      <nav className="site-container flex h-20 items-center justify-between" aria-label="Main navigation">
        <NavLink href="/" className="focus-ring font-semibold tracking-[-0.03em] text-primary" onClick={() => setIsOpen(false)} aria-current={pathname === "/" ? "page" : undefined}>
          Nsikak Menim
        </NavLink>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map((link) => {
            const current = isCurrent(pathname, link.href);
            return (
              <NavLink
                key={link.label}
                href={link.href}
                aria-current={current ? "page" : undefined}
                className={`focus-ring text-sm font-medium transition duration-200 hover:text-primary ${current ? "text-primary" : "text-secondary"}`}
              >
                {link.label}
              </NavLink>
            );
          })}
          <Button href="/work" variant="primary">View Work</Button>
        </div>

        <button
          type="button"
          aria-label={isOpen ? "Close mobile menu" : "Open mobile menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          onClick={() => setIsOpen((value) => !value)}
          className="focus-ring inline-flex h-11 w-11 items-center justify-center border border-line bg-surface text-primary lg:hidden"
        >
          <span aria-hidden="true" className="flex flex-col gap-1.5">
            <span className={`h-px w-5 bg-primary transition duration-200 ${isOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-px w-5 bg-primary transition duration-200 ${isOpen ? "opacity-0" : ""}`} />
            <span className={`h-px w-5 bg-primary transition duration-200 ${isOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>

      {isOpen ? (
        <div id="mobile-menu" className="border-t border-line bg-background lg:hidden">
          <div className="site-container flex flex-col gap-2 py-5">
            {links.map((link) => {
              const current = isCurrent(pathname, link.href);
              return (
                <NavLink
                  key={link.label}
                  href={link.href}
                  aria-current={current ? "page" : undefined}
                  className={`focus-ring border border-line bg-surface px-4 py-4 text-sm font-semibold ${current ? "text-primary" : "text-secondary"}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </NavLink>
              );
            })}
            <Button href="/work" variant="primary" onClick={() => setIsOpen(false)}>
              View Work
            </Button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
