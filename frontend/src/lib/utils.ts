import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { differenceInDays, parseISO } from 'date-fns';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getDaysUntilNext(lastDate: string | undefined, intervalDays: number): number {
  if (!lastDate) return 0;
  const last = parseISO(lastDate);
  const next = new Date(last);
  next.setDate(last.getDate() + intervalDays);
  return differenceInDays(next, new Date());
}