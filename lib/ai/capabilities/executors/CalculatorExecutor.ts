import { calculatorService } from "../calculator/CalculatorService";

export class CalculatorExecutor {

    async execute(
        expression: string, signal?: AbortSignal
    ) {

        const result =
            await calculatorService.calculate(
                expression, signal
            );

        return {
            text: result.text,
            metadata: {
                provider: "calculator",
                model: "math",
                apiModel: "engine",
                calculator: {
                    expression:
                        result.expression,
                    result:
                        result.result,
                    category:
                        result.category,
                    unitConversion:
                        result.unitConversion,
                    currencyConversion: result.currencyConversion,
                },
            },
        };

    }

}

export const calculatorExecutor =
    new CalculatorExecutor();