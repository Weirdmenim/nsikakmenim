import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";

const variantClasses = {
  primary:
    "border-dark bg-dark text-white hover:border-dark-soft hover:bg-dark-soft",
  outline:
    "border-line bg-transparent text-primary hover:border-primary hover:bg-surface",
  text:
    "border-transparent bg-transparent text-primary underline-offset-4 hover:text-accent hover:underline",
};

const sizeClasses = {
  primary: "px-5 py-3",
  outline: "px-5 py-3",
  text: "px-0 py-1",
};

const staticAssetPattern = /\.(pdf|zip|png|jpg|jpeg|webp|svg)$/i;

type ButtonVariant = keyof typeof variantClasses;

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
};

function shouldUseAnchor(href: string) {
  return href.startsWith("http") || href.startsWith("mailto:") || staticAssetPattern.test(href);
}

export function Button({ href, children, variant = "primary", className = "", ...props }: ButtonProps) {
  const classes = `focus-ring inline-flex min-h-11 items-center justify-center border text-sm font-semibold tracking-wide transition duration-200 ${sizeClasses[variant]} ${variantClasses[variant]} ${className}`;
  const isHttp = href.startsWith("http");

  if (shouldUseAnchor(href)) {
    return (
      <a
        href={href}
        className={classes}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
