import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

type NavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  className?: string;
};

const staticAssetPattern = /\.(pdf|zip|png|jpg|jpeg|webp|svg)$/i;

function shouldUseAnchor(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || staticAssetPattern.test(href);
}

export function NavLink({ href, children, className = "", ...props }: NavLinkProps) {
  const isHttp = href.startsWith("http");

  if (shouldUseAnchor(href)) {
    return (
      <a
        href={href}
        className={className}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className} {...props}>
      {children}
    </Link>
  );
}
