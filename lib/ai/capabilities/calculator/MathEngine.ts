import { Parser } from "expr-eval";

import type {
    CalculatorProvider,
    CalculatorResult,
} from "./types";

export class MathEngine
    implements CalculatorProvider {

    private readonly parser =
        new Parser();

    async evaluate(
        expression: string
    ): Promise<CalculatorResult> {

        if(expression.length>256||!/^[0-9A-Za-z\s+*/().%^,-]+$/.test(expression))throw new Error("Invalid mathematical expression.");
        const identifiers=expression.match(/[A-Za-z]+/g)??[];
        const allowed=new Set(["pi","e","sqrt","sin","cos","tan","asin","acos","atan","log","ln","abs","ceil","floor","round","min","max","exp"]);
        if(identifiers.some(name=>!allowed.has(name.toLowerCase())))throw new Error("Unsupported mathematical function.");
        let depth=0;
        for(const char of expression) {
            if(char==="("&&++depth>32)throw new Error("Expression nesting limit exceeded.");
            if(char===")")depth--;
        }
        let value: number;

        try {

            value =
                this.parser.evaluate(
                    expression,
                    {
                        pi: Math.PI,
                        e: Math.E,
                    }
                );

        } catch {

            throw new Error(
                "Invalid mathematical expression."
            );

        }

        if (
            typeof value !== "number" ||
            !Number.isFinite(value)
        ) {

            throw new Error(
                "Calculation failed."
            );

        }

        return {

            text: "",

            expression,

            result: this.format(value),

            category: "math",

        };

    }

    private format(
        value: number
    ): string {

        if (
            Number.isInteger(value)
        ) {
            return value.toString();
        }

        return Number(
            value.toFixed(10)
        ).toString();

    }

}

export const mathEngine =
    new MathEngine();