import { ArrowRightLeft } from "lucide-react";

interface CalculatorCardProps {
    calculator: {
        expression: string;
        result: string;
        category: "math" | "unit" | "currency";
        unitConversion?: {
            value: number;
            from: string;
            to: string;
            result: number;
        };
    };
}

export function CalculatorCard({
    calculator,
}: CalculatorCardProps) {

    if (
        calculator.category === "unit" &&
        calculator.unitConversion
    ) {

        const conversion =
            calculator.unitConversion;

        return (
            <div
                className="
                    mt-3
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    backdrop-blur-xl
                    p-4
                "
            >
                <div className="flex items-center gap-2 text-xs text-zinc-400">
                    <ArrowRightLeft className="h-4 w-4" />
                    Unit Conversion
                </div>

                <div className="mt-4 flex items-center justify-between">

                    <div className="text-center">
                        <div className="text-2xl font-semibold">
                            {conversion.value}
                        </div>

                        <div className="text-sm uppercase text-zinc-400">
                            {conversion.from}
                        </div>
                    </div>

                    <ArrowRightLeft className="h-5 w-5 text-zinc-500" />

                    <div className="text-center">
                        <div className="text-2xl font-semibold text-cyan-300">
                            {Number(
                                conversion.result.toFixed(6)
                            )}
                        </div>

                        <div className="text-sm uppercase text-zinc-400">
                            {conversion.to}
                        </div>
                    </div>

                </div>
            </div>
        );

    }

    return (
        <div
            className="
                mt-3
                rounded-2xl
                border
                border-white/10
                bg-white/5
                backdrop-blur-xl
                p-4
            "
        >
            <div className="text-xs text-zinc-400">
                Calculator
            </div>

            <div className="mt-2 text-sm text-zinc-300">
                {calculator.expression}
            </div>

            <div className="mt-2 text-3xl font-semibold">
                {calculator.result}
            </div>
        </div>
    );

}