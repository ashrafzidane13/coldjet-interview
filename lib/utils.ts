/**
 * Utility functions for formatting numbers and values
 */

/**
 * Formats a number with zero-padding (e.g., 5 -> "05", 12 -> "12")
 * @param value - The number to format
 * @param length - The minimum length (default: 2)
 * @returns Zero-padded string representation
 */
export function formatTimeValue(value: number, length: number = 2): string {
  return String(value).padStart(length, "0");
}

/**
 * Formats a number as a locale string (e.g., 50000 -> "50,000")
 * @param value - The number to format
 * @returns Formatted string with locale-specific number formatting
 */
export function formatNumber(value: number): string {
  return value.toLocaleString();
}

/**
 * Formats a price/currency value with locale formatting
 * @param value - The price value to format
 * @returns Formatted string (e.g., 50000 -> "50,000")
 */
export function formatPrice(value: number): string {
  return formatNumber(value);
}
