import type { ClassValue } from 'clsx';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function blankAsUndefined(
  value: string | null | undefined,
): string | undefined {
  if (typeof value !== 'string' || value.trim() === '') {
    return undefined;
  } else {
    return value;
  }
}
