import type { SupportedCurrency } from "./CurrencyDefinitions";

interface ExchangeRatesResponse {
    rates: Record<string, number>;
}

export class ExchangeRateProvider {

    private cache:
        Map<
            string,
            {
                timestamp: number;
                rates: Record<string, number>;
            }
        > = new Map();

    private readonly CACHE_TIME =
        1000 * 60 * 60;

    async getRates(
        base: SupportedCurrency, signal?: AbortSignal
    ): Promise<Record<string, number>> {

        const cached =
            this.cache.get(base);

        if (
            cached &&
            Date.now() - cached.timestamp <
            this.CACHE_TIME
        ) {
            return cached.rates;
        }

        const response =
            await fetch(
                `https://open.er-api.com/v6/latest/${base}`,{signal}
            );

        if (!response.ok) {
            throw new Error(
                "Failed to fetch exchange rates."
            );
        }

        const json =
            await response.json() as ExchangeRatesResponse;

        this.cache.set(
            base,
            {
                timestamp: Date.now(),
                rates: json.rates,
            }
        );

        return json.rates;
    }

}

export const exchangeRateProvider =
    new ExchangeRateProvider();