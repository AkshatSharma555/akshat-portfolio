import type { ComponentProps } from "react";
import { clsx } from "clsx";

export function Container({ className, ...props }: ComponentProps<"div">) {
  return <div {...props} className={clsx("shell", className)} />;
}
