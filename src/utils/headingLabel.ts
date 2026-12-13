// Keep existing numbered content records valid.
export function headingLabel(badge: string) {
  const parts = badge.match(/^(\d+)\s*—\s*(.+)$/);
  return { number: parts?.[1], label: parts?.[2] ?? badge };
}
