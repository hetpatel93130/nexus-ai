import {
    SUPPORTED_CURRENCIES,
    type SupportedCurrency,
} from "./CurrencyDefinitions";

import { exchangeRateProvider } from "./ExchangeRateProvider";

export class CurrencyConverter {

    private isCurrency(
        value: string
    ): value is SupportedCurrency {

        return SUPPORTED_CURRENCIES.includes(
            value.toUpperCase() as SupportedCurrency
        );

    }

    async convert(
        amount: number,
        from: string,
        to: string, signal?: AbortSignal
    ) {

        const source =
            from.toUpperCase();

        const target =
            to.toUpperCase();

        if (
            !this.isCurrency(source) ||
            !this.isCurrency(target)
        ) {
            throw new Error(
                "Unsupported currency."
            );
        }

        const rates =
            await exchangeRateProvider.getRates(
                source, signal
            );

        const rate =
            rates[target];

        if (rate === undefined) {
            throw new Error(
                "Exchange rate unavailable."
            );
        }

        return {
            amount,
            from: source,
            to: target,
            result: amount * rate,
            rate,
        };

    }

}

export const currencyConverter =
    new CurrencyConverter();