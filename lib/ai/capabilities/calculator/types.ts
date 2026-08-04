export type CalculatorCategory =
    | "math"
    | "unit"
    | "currency";

export interface CalculatorResult {
    text: string;

    expression: string;

    result: string;

    category: CalculatorCategory;

    unitConversion?: {
        value: number;
        from: string;
        to: string;
        result: number;
    };

    currencyConversion?: {
        amount: number;
        from: string;
        to: string;
        result: number;
        rate: number;
    };
}

export interface UnitConversionResult {
    value: number;

    unit: string;
}

export interface CalculatorProvider {
    evaluate(
        expression: string
    ): Promise<CalculatorResult>;
}