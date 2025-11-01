import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const ITEMS_PER_PAGE = 10;

export const generateSlug = (name: string) => {
  return name.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, '');
};

export const extractFieldsFromDescription = (description: string) => {
  const matches = description.match(/\{\{(.*?)\}\}/g);
  if (matches) {
      return matches.map(item => item.slice(2, -2).trim());
  }
  return [];
};
