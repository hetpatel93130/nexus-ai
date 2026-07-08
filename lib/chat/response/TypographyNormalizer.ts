function normalizeQuotes(input: string): string {
    return input
        .replace(/(\w)"(\w)/g, '$1"$2')
        .replace(/(\w)'(\w)/g, "$1'$2");
}

function normalizeDashes(input: string): string {
    return input
        .replace(/ ?--- ?/g, " — ")
        .replace(/ ?-- ?/g, " – ");
}

function normalizeEllipsis(input: string): string {
    return input.replace(/\.{3}/g, "…");
}

function normalizeWhitespace(input: string): string {
    return input
        .replace(/[ \t]+\n/g, "\n")
        .replace(/\n{3,}/g, "\n\n")
        .replace(/[ \t]{2,}/g, " ")
        .trim();
}

function normalizeBullets(input: string): string {
    return input.replace(/^[•◦▪]\s?/gm, "- ");
}

function normalizeNumberedLists(input: string): string {
    return input.replace(/^(\d+)\)\s/gm, "$1. ");
}

function normalizeSpacingAroundHeadings(
    input: string
): string {
    return input.replace(
        /([^\n])\n(#{1,6}\s)/g,
        "$1\n\n$2"
    );
}

export function normalizeTypography(
    content: string
): string {
    let formatted = content;

    formatted = normalizeQuotes(formatted);

    formatted = normalizeDashes(formatted);

    formatted = normalizeEllipsis(formatted);

    formatted = normalizeBullets(formatted);

    formatted = normalizeNumberedLists(formatted);

    formatted =
        normalizeSpacingAroundHeadings(
            formatted
        );

    formatted =
        normalizeWhitespace(formatted);

    return formatted;
}