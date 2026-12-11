import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/** Joins conditional class names and resolves conflicting Tailwind utilities (the later one wins). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
