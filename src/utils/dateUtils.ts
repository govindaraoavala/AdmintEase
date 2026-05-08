const LOCALE = 'en-IN';

function parseDate(iso: string | null | undefined): Date | null {
  if (!iso) return null;
  try {
    const d = new Date(iso);
    return isNaN(d.getTime()) ? null : d;
  } catch {
    return null;
  }
}

/** "6 Apr" — for table last-contacted columns */
export function formatDateShort(iso: string | null | undefined): string {
  const d = parseDate(iso);
  if (!d) return 'N/A';
  return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short' });
}

/** "6 Apr 2025" — for transaction date columns */
export function formatDateLong(iso: string | null | undefined): string {
  const d = parseDate(iso);
  if (!d) return 'N/A';
  return d.toLocaleDateString(LOCALE, { day: 'numeric', month: 'short', year: 'numeric' });
}

/** "2025-04-06" — replaces manual .split('T')[0] calls */
export function toDateString(iso: string | null | undefined): string | null {
  const d = parseDate(iso);
  if (!d) return null;
  return d.toISOString().split('T')[0];
}

/** "2 days ago" / "just now" */
export function formatDateRelative(iso: string | null | undefined): string {
  const d = parseDate(iso);
  if (!d) return 'N/A';
  const diff = Math.floor((Date.now() - d.getTime()) / 1000);
  if (diff < 60) return 'just now';
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}
