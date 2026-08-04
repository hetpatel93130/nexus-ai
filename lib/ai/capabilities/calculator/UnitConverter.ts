import {
    LENGTH_UNITS,
    WEIGHT_UNITS,
    VOLUME_UNITS,
} from "./UnitDefinitions";

type UnitTable =
    Record<string, number>;

export class UnitConverter {

    convert(
        value: number,
        from: string,
        to: string
    ): number {

        from = from.toLowerCase();
        to = to.toLowerCase();

        const table =
            this.findTable(from, to);

        if (!table) {
            throw new Error(
                "Unsupported unit conversion."
            );
        }

        const base =
            value * table[from];

        return base / table[to];
    }

    private findTable(
        from: string,
        to: string
    ): UnitTable | null {

        const tables = [
            LENGTH_UNITS,
            WEIGHT_UNITS,
            VOLUME_UNITS,
        ];

        for (const table of tables) {

            if (
                from in table &&
                to in table
            ) {
                return table;
            }

        }

        return null;
    }

}

export const unitConverter =
    new UnitConverter();