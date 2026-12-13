import type { ComponentProps } from "react";
import { clsx } from "clsx";
import { Container } from "./Container";

type SectionProps = ComponentProps<"section"> & { id: string; contentClassName?: string };

export function Section({ className, contentClassName, children, ...props }: SectionProps) {
  return (
    <section tabIndex={-1} {...props} className={clsx("page-section", className)}>
      <Container className={contentClassName}>{children}</Container>
    </section>
  );
}
