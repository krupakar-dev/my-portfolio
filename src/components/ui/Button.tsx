import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Link, type LinkProps } from "react-router-dom";

export type ButtonVariant = "primary" | "secondary" | "surface" | "light" | "ghost-dark";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] px-6 py-3 font-medium";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)]",
  secondary: "border border-border text-text",
  surface:
    "border border-[var(--home-border-strong)] bg-[var(--home-surface)] text-[var(--home-heading)] shadow-[var(--home-card-shadow)]",
  light: "bg-[#ded3bf] text-[#14110e]",
  "ghost-dark": "border border-[rgba(228,218,201,0.3)] text-[#ede5d6]",
};

interface SharedProps {
  variant?: ButtonVariant;
  className?: string;
  children: ReactNode;
}

type RouterLinkProps = SharedProps & Omit<LinkProps, keyof SharedProps>;
type AnchorProps = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps> & {
    href: string;
    to?: never;
  };
type NativeButtonProps = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps> & {
    to?: never;
    href?: never;
  };

export type ButtonProps = RouterLinkProps | AnchorProps | NativeButtonProps;

export default function Button(props: ButtonProps) {
  const { variant = "primary", className = "", children, ...rest } = props;
  const classes = `${base} ${variants[variant]} ${className}`.trim();

  if ("to" in rest && rest.to !== undefined) {
    const linkProps = rest as Omit<LinkProps, keyof SharedProps>;
    return (
      <Link {...linkProps} className={classes}>
        {children}
      </Link>
    );
  }

  if ("href" in rest && rest.href !== undefined) {
    const anchorProps = rest as Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof SharedProps>;
    return (
      <a {...anchorProps} className={classes}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof SharedProps>;
  return (
    <button {...buttonProps} className={classes}>
      {children}
    </button>
  );
}
