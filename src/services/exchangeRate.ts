import { SUPPORTED_CURRENCIES } from '../data/currencies';

interface RateCache {
  base: string;
  rates: Record<string, number>;
  timestamp: number;
}

const cache: Record<string, RateCache> = {};
const CACHE_DURATION_MS = 10 * 60 * 1000; // 10 minutes cache

export async function fetchLiveExchangeRates(baseCurrency: string = 'USD'): Promise<Record<string, number>> {
  const normalizedBase = baseCurrency.toUpperCase();
  const now = Date.now();

  if (cache[normalizedBase] && now - cache[normalizedBase].timestamp < CACHE_DURATION_MS) {
    return cache[normalizedBase].rates;
  }

  try {
    const response = await fetch(`/api/rates?base=${encodeURIComponent(normalizedBase)}`);
    if (!response.ok) throw new Error(`Rates API failed: ${response.status}`);

    const data = await response.json();
    if (!data?.rates) throw new Error('Invalid rates response');

    cache[normalizedBase] = {
      base: normalizedBase,
      rates: data.rates,
      timestamp: now,
    };

    return data.rates;
  } catch (err) {
    console.warn(`[ExchangeRate] Local rates API failed for ${normalizedBase}.`, err);
    return calculateFallbackRates(normalizedBase);
  }
}

function calculateFallbackRates(base: string): Record<string, number> {
  const baseCurrencyObj = SUPPORTED_CURRENCIES.find((c) => c.code === base);
  const baseToUSD = baseCurrencyObj ? baseCurrencyObj.defaultRateToUSD : 1;

  const result: Record<string, number> = {};
  SUPPORTED_CURRENCIES.forEach((curr) => {
    // curr.defaultRateToUSD is value of 1 curr in USD (e.g. 1 SEK = 0.096 USD)
    // To get 1 Base in Target: (Base in USD) / (Target in USD)
    const targetToUSD = curr.defaultRateToUSD;
    if (targetToUSD > 0) {
      result[curr.code] = baseToUSD / targetToUSD;
    } else {
      result[curr.code] = 1;
    }
  });
  return result;
}

export function calculateFxBreakdown(
  sendAmount: number,
  sendCurr: string,
  receiveCurr: string,
  liveRates: Record<string, number>
) {
  let rate = liveRates[receiveCurr];
  if (!rate || rate <= 0) {
    const fallback = calculateFallbackRates(sendCurr);
    rate = fallback[receiveCurr] || 1;
  }

  // Hidmona competitive FX rate with slight margin transparency
  const ourRate = Number((rate * 0.992).toFixed(4));
  const marketFxRate = Number(rate.toFixed(4));

  // Dynamic low transaction fee structure (e.g. 0 SEK/EUR under 500, or flat 15/20)
  let fee = 0;
  if (sendAmount <= 0) {
    fee = 0;
  } else if (sendCurr === 'SEK') {
    fee = sendAmount > 5000 ? 25 : 15;
  } else if (sendCurr === 'EUR' || sendCurr === 'USD' || sendCurr === 'CHF') {
    fee = sendAmount > 500 ? 2.5 : 1.5;
  } else {
    fee = Math.round(sendAmount * 0.005 * 100) / 100;
  }

  const receiveAmount = Math.round(sendAmount * ourRate * 100) / 100;
  const totalSending = sendAmount + fee;
  const netReceiving = receiveAmount;

  return {
    exchangeRate: ourRate,
    marketFxRate,
    fee,
    receiveAmount,
    totalSending,
    netReceiving,
  };
}
