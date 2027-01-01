import { MathEngine } from "./MathEngine";
import { unitConverter } from "./UnitConverter";
import { currencyConverter } from "./CurrencyConverter";
import { SUPPORTED_CURRENCIES, type SupportedCurrency } from "./CurrencyDefinitions";

import type {
    CalculatorResult,
} from "./types";

export class CalculatorService {

    constructor(
        private readonly math =
            new MathEngine()
    ) { }

    private readonly unitPattern =
        /^\s*([\d.]+)\s*([a-zA-Z]+)\s+(?:to|in)\s+([a-zA-Z]+)\s*$/i;

    private readonly currencyPattern =
        /^\s*([\d.]+)\s*([a-zA-Z]{3})\s+(?:to|in)\s+([a-zA-Z]{3})\s*$/i;

    async calculate(
        expression: string, signal?: AbortSignal
    ): Promise<CalculatorResult> {

        // --------------------
        // Currency Conversion
        // --------------------

        const currencyMatch =
            expression.match(
                this.currencyPattern
            );

        if (currencyMatch && SUPPORTED_CURRENCIES.includes(currencyMatch[2].toUpperCase() as SupportedCurrency) && SUPPORTED_CURRENCIES.includes(currencyMatch[3].toUpperCase() as SupportedCurrency)) {

            const amount =
                Number(currencyMatch[1]);

            const from =
                currencyMatch[2];

            const to =
                currencyMatch[3];

            const converted =
                await currencyConverter.convert(
                    amount,
                    from,
                    to,
                    signal
                );

            return {

                text: "",

                expression,

                result:
                    converted.result.toString(),

                category: "currency",

                currencyConversion: {

                    amount:
                        converted.amount,

                    from:
                        converted.from,

                    to:
                        converted.to,

                    result:
                        converted.result,

                    rate:
                        converted.rate,

                },

            };

        }

        // --------------------
        // Unit Conversion
        // --------------------

        const unitMatch =
            expression.match(
                this.unitPattern
            );

        if (unitMatch) {

            const value =
                Number(unitMatch[1]);

            const from =
                unitMatch[2];

            const to =
                unitMatch[3];

            const converted =
                unitConverter.convert(
                    value,
                    from,
                    to
                );

            return {

                text: "",

                expression,

                result:
                    converted.toString(),

                category: "unit",

                unitConversion: {

                    value,

                    from,

                    to,

                    result:
                        converted,

                },

            };

        }

        // --------------------
        // Math
        // --------------------

        return this.math.evaluate(
            expression
        );

    }

}

export const calculatorService =
    new CalculatorService();