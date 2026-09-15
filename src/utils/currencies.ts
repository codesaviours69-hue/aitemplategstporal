import { CurrencyConfig } from '../types';

export const CURRENCIES: Record<string, CurrencyConfig> = {
  USD: { code: 'USD', name: 'US Dollar', symbol: '$', rateToUSD: 1.0, decimals: 2 },
  EUR: { code: 'EUR', name: 'Euro', symbol: '€', rateToUSD: 1.08, decimals: 2 },
  GBP: { code: 'GBP', name: 'British Pound', symbol: '£', rateToUSD: 1.28, decimals: 2 },
  INR: { code: 'INR', name: 'Indian Rupee', symbol: '₹', rateToUSD: 0.012, decimals: 2 },
  CAD: { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', rateToUSD: 0.74, decimals: 2 },
  AUD: { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', rateToUSD: 0.66, decimals: 2 },
  AED: { code: 'AED', name: 'UAE Dirham', symbol: 'AED', rateToUSD: 0.272, decimals: 2 },
  SAR: { code: 'SAR', name: 'Saudi Riyal', symbol: 'SAR', rateToUSD: 0.267, decimals: 2 },
  SGD: { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', rateToUSD: 0.75, decimals: 2 },
  NZD: { code: 'NZD', name: 'New Zealand Dollar', symbol: 'NZ$', rateToUSD: 0.61, decimals: 2 },
  JPY: { code: 'JPY', name: 'Japanese Yen', symbol: '¥', rateToUSD: 0.0067, decimals: 0 },
  CHF: { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', rateToUSD: 1.12, decimals: 2 },
};

export const CURRENCY_MAP = CURRENCIES;
export const SUPPORTED_CURRENCIES = Object.values(CURRENCIES);

export function formatCurrency(amount: number, currencyCode: string = 'USD'): string {
  const curr = CURRENCIES[currencyCode] || { symbol: currencyCode, decimals: 2 };
  const num = Number(amount || 0);
  const formatted = num.toLocaleString('en-US', {
    minimumFractionDigits: curr.decimals,
    maximumFractionDigits: curr.decimals,
  });
  return `${curr.symbol}${formatted}`;
}

export function convertCurrency(
  amount: number,
  fromCode: string,
  toCode: string,
  customRate?: number
): number {
  if (fromCode === toCode) return amount;
  if (customRate && customRate > 0) {
    return Math.round(amount * customRate * 100) / 100;
  }
  const fromRate = CURRENCIES[fromCode]?.rateToUSD || 1.0;
  const toRate = CURRENCIES[toCode]?.rateToUSD || 1.0;
  
  // Convert from origin to USD, then USD to target
  const inUSD = amount * fromRate;
  const inTarget = inUSD / toRate;
  return Math.round(inTarget * 100) / 100;
}

export interface LiveRatesResponse {
  base: string;
  rates: Record<string, number>;
  lastUpdated: string;
  source: 'live-market' | 'benchmark-reference' | 'client-cache';
}

const ratesCache: Record<string, { data: LiveRatesResponse; expiry: number }> = {};

export async function fetchLiveExchangeRates(baseCurrency: string = 'USD'): Promise<LiveRatesResponse> {
  const base = baseCurrency.toUpperCase();
  const now = Date.now();

  // Check in-memory cache (5 min TTL)
  if (ratesCache[base] && ratesCache[base].expiry > now) {
    return ratesCache[base].data;
  }

  try {
    const res = await fetch(`/api/exchange-rates?base=${base}`);
    if (res.ok) {
      const json = await res.json();
      if (json.success && json.rates) {
        const result: LiveRatesResponse = {
          base: json.base || base,
          rates: json.rates,
          lastUpdated: json.lastUpdated || new Date().toISOString(),
          source: json.source || 'live-market',
        };
        ratesCache[base] = { data: result, expiry: now + 5 * 60 * 1000 };
        return result;
      }
    }
  } catch (e) {
    console.warn('Failed to fetch from server exchange rate route, using client fallback:', e);
  }

  // Fallback direct calculation if offline
  const baseRateToUSD = CURRENCIES[base]?.rateToUSD || 1.0;
  const fallbackRates: Record<string, number> = {};
  Object.keys(CURRENCIES).forEach((code) => {
    const targetRateToUSD = CURRENCIES[code]?.rateToUSD || 1.0;
    // 1 base = (baseRateToUSD / targetRateToUSD) target
    fallbackRates[code] = Number((baseRateToUSD / targetRateToUSD).toFixed(6));
  });

  const fallbackData: LiveRatesResponse = {
    base,
    rates: fallbackRates,
    lastUpdated: new Date().toISOString(),
    source: 'benchmark-reference',
  };
  ratesCache[base] = { data: fallbackData, expiry: now + 60 * 1000 };
  return fallbackData;
}

