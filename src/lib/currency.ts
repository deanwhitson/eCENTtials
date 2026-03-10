/**
 * Currency utilities for South African Rands
 */

export const CURRENCY = {
  code: 'ZAR',
  symbol: 'R',
  locale: 'en-ZA'
};

/**
 * Format price in South African Rands
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat(CURRENCY.locale, {
    style: 'currency',
    currency: CURRENCY.code,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(price);
}

/**
 * Format price with symbol (R)
 */
export function formatPriceWithSymbol(price: number): string {
  return `${CURRENCY.symbol}${price.toFixed(2)}`;
}

/**
 * Get currency symbol
 */
export function getCurrencySymbol(): string {
  return CURRENCY.symbol;
}
