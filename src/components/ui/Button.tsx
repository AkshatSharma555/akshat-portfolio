import type { ComponentProps } from "react";
import { clsx } from "clsx";

type Variant = "primary" | "secondary" | "ghost";
type ButtonProps = ComponentProps<"button"> & { variant?: Variant; loading?: boolean };

const variants = { primary: "btn-primary", secondary: "btn-secondary", ghost: "btn-ghost" };

export function Button({ variant = "primary", type = "button", loading, disabled, className, ...props }: ButtonProps) {
  return (
    <button {...props} type={type} disabled={disabled || loading} aria-busy={loading || undefined}
      className={clsx("btn", variants[variant], className)} />
  );
}

export function IconButton({ variant = "ghost", className, ...props }: ButtonProps & { "aria-label": string }) {
  return <Button {...props} variant={variant} className={clsx("btn-icon", className)} />;
}
