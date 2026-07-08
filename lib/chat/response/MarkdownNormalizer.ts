function normalizeHeadings(
    input: string
): string {
    return input.replace(
        /^(#{1,6})([^\s#])/gm,
        "$1 $2"
    );
}

function normalizeHorizontalRules(
    input: string
): string {
    return input.replace(
        /^-{4,}$/gm,
        "---"
    );
}

function normalizeLists(
    input: string
): string {
    return input
        .replace(/^\*\s/gm, "- ")
        .replace(/^\+\s/gm, "- ");
}

function normalizeBold(
    input: string
): string {
    return input.replace(
        /\*\*\s+(.+?)\s+\*\*/g,
        "**$1**"
    );
}

function normalizeTables(
    input: string
): string {
    return input.replace(
        /\|\s+\|/g,
        "| |"
    );
}

function collapseBlankLines(
    input: string
): string {
    return input.replace(
        /\n{3,}/g,
        "\n\n"
    );
}

 export function normalizeMarkdown(
    content: string
): string {
    const codeBlocks: string[] = [];

    let formatted = content.replace(
        /```[\s\S]*?```/g,
        (match) => {
            codeBlocks.push(match);

            return `__CODE_BLOCK_${codeBlocks.length - 1}__`;
        }
    );

    formatted = normalizeHeadings(
        formatted
    );

    formatted = normalizeHorizontalRules(
        formatted
    );

    formatted = normalizeLists(
        formatted
    );

    formatted = normalizeBold(
        formatted
    );

    formatted = normalizeTables(
        formatted
    );

    formatted = collapseBlankLines(
        formatted
    );

    codeBlocks.forEach(
        (block, index) => {
            formatted =
                formatted.replace(
                    `__CODE_BLOCK_${index}__`,
                    block
                );
        }
    );

    return formatted;
}