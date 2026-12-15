import { Badge } from "./Badge";

export function AvailabilityBadge({ text }: { text?: string }) {
  return text ? <Badge><span aria-hidden="true" />{text}</Badge> : null;
}
