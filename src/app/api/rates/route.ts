import { NextRequest, NextResponse } from 'next/server';
import { SUPPORTED_CURRENCIES } from '@/data/currencies';

export const revalidate = 600;

function fallbackRates(base: string) {
  const baseCurrency = SUPPORTED_CURRENCIES.find((currency) => currency.code === base);
  const baseToUSD = baseCurrency?.defaultRateToUSD ?? 1;

  return Object.fromEntries(
    SUPPORTED_CURRENCIES.map((currency) => [
      currency.code,
      currency.defaultRateToUSD > 0 ? baseToUSD / currency.defaultRateToUSD : 1,
    ]),
  );
}

export async function GET(request: NextRequest) {
  const base = (request.nextUrl.searchParams.get('base') || 'USD').toUpperCase();

  if (!/^[A-Z]{3}$/.test(base)) {
    return NextResponse.json({ error: 'Invalid base currency.' }, { status: 400 });
  }

  try {
    const response = await fetch(`https://open.er-api.com/v6/latest/${base}`, {
      next: { revalidate: 600 },
    });

    if (!response.ok) throw new Error(`Exchange API returned ${response.status}`);

    const data = await response.json();
    if (!data?.rates) throw new Error('Invalid exchange API response');

    return NextResponse.json(
      { base, rates: data.rates, source: 'open.er-api.com' },
      { headers: { 'Cache-Control': 's-maxage=600, stale-while-revalidate=3600' } },
    );
  } catch (error) {
    console.warn(`[Rates API] Falling back for ${base}`, error);
    return NextResponse.json(
      { base, rates: fallbackRates(base), source: 'fallback' },
      { headers: { 'Cache-Control': 's-maxage=600, stale-while-revalidate=3600' } },
    );
  }
}
