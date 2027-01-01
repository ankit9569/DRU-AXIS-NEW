import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { cn } from "../lib/utils";

const buttonVariants = cva(
  "button inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "button-primary",
        secondary: "button-secondary",
        text: "button-text",
      },
    },
    defaultVariants: { variant: "primary" },
  },
);

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> & VariantProps<typeof buttonVariants> & {
  to?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement> | MouseEventHandler<HTMLButtonElement>;
};

export function Button({ to, variant = "primary", children, className = "", onClick, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant }), className);
  if (to) {
    return <Link className={classes} to={to} onClick={onClick as MouseEventHandler<HTMLAnchorElement>}>{children}<ArrowRight size={16} aria-hidden="true" /></Link>;
  }
  return <button className={classes} onClick={onClick as MouseEventHandler<HTMLButtonElement>} {...props}>{children}</button>;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <span className="eyebrow">{children}</span>;
}

export function SectionTitle({ eyebrow, title, body, centered = false }: { eyebrow: string; title: string; body?: string; centered?: boolean }) {
  return (
    <div className={`section-title ${centered ? "text-center mx-auto" : ""}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>{title}</h2>
      {body && <p>{body}</p>}
    </div>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={cn("surface-card rounded-lg border bg-white text-ink shadow-sm", className)}>{children}</div>;
}
