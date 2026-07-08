const CODE_BLOCK_REGEX = /```[\s\S]*?```/g;
const INLINE_CODE_REGEX = /`[^`\n]+`/g;

const LATEX_BLOCK_REGEX =
    /\$\$[\s\S]+?\$\$/g;

const LATEX_INLINE_REGEX =
    /\$(?!\$)(?:\\.|[^$\\])+\$/g;

interface ProtectedSegment {
    token: string;
    value: string;
}

interface DetectionResult {
    confidence: number;
    display: boolean;
}

const VARIABLE_REGEX =
    /\b[a-zA-Z](?:_[a-zA-Z0-9]+)?\b/g;

const EQUATION_REGEX =
    /=|≈|≠|≤|≥/;

const POWER_REGEX =
    /\^|\u00B2|\u00B3/;

const ROOT_REGEX =
    /√|\\sqrt/;

const FRACTION_REGEX =
    /\/|\\frac/;

const OPERATOR_REGEX =
    /[+\-*/×÷]/;

const GREEK_REGEX =
    /π|θ|α|β|γ|λ|μ|σ|Δ|Ω|\\alpha|\\beta|\\theta|\\pi/i;

const CALCULUS_REGEX =
    /∫|∑|∏|lim|d\/dx|dx|dy|\\int|\\sum/i;

const MATRIX_REGEX =
    /\\begin\{matrix\}|\\begin\{bmatrix\}/;

function protect(
    text: string,
    regex: RegExp,
    prefix: string,
    store: ProtectedSegment[]
) {
    return text.replace(regex, value => {
        const token =
            `__${prefix}_${store.length}__`;

        store.push({
            token,
            value,
        });

        return token;
    });
}

function restore(
    text: string,
    store: ProtectedSegment[]
) {
    let output = text;

    for (const item of store) {
        output = output.replace(
            item.token,
            item.value
        );
    }

    return output;
}

function alreadyLatex(
    line: string
) {
    return (
        LATEX_BLOCK_REGEX.test(line) ||
        LATEX_INLINE_REGEX.test(line)
    );
}

function confidence(
    line: string
): DetectionResult {

    let score = 0;

    const variables =
        line.match(VARIABLE_REGEX)?.length ?? 0;

    if (variables >= 2) score += 2;

    if (POWER_REGEX.test(line))
        score += 2;

    if (ROOT_REGEX.test(line))
        score += 2;

    if (FRACTION_REGEX.test(line))
        score += 2;

    if (EQUATION_REGEX.test(line))
        score += 2;

    if (OPERATOR_REGEX.test(line))
        score += 1;

    if (GREEK_REGEX.test(line))
        score += 2;

    if (CALCULUS_REGEX.test(line))
        score += 4;

    if (MATRIX_REGEX.test(line))
        score += 4;

    return {
        confidence: score,
        display: score >= 5,
    };
}
function shouldIgnore(
    line: string
) {
    const trimmed = line.trim();

    if (!trimmed) return true;

    if (alreadyLatex(trimmed))
        return true;

    if (
        trimmed.startsWith("#") ||
        trimmed.startsWith(">") ||
        trimmed.startsWith("- ") ||
        trimmed.startsWith("* ") ||
        /^\d+\./.test(trimmed)
    ) {
        return true;
    }

    if (
        trimmed.startsWith("|") &&
        trimmed.endsWith("|")
    ) {
        return true;
    }

    if (
        /^https?:\/\//i.test(trimmed)
    ) {
        return true;
    }

    if (
        /^!\[/.test(trimmed)
    ) {
        return true;
    }

    return false;
}

function looksLikeDisplayMath(
    line: string
) {
    const trimmed = line.trim();

    if (trimmed.length > 70) {
        return true;
    }

    if (
        CALCULUS_REGEX.test(trimmed)
    ) {
        return true;
    }

    if (
        MATRIX_REGEX.test(trimmed)
    ) {
        return true;
    }

    if (
        trimmed.includes("\\begin")
    ) {
        return true;
    }

    return false;
}

function wrapInline(
    line: string
) {
    return `$${line.trim()}$`;
}

function wrapDisplay(
    line: string
) {
    return [
        "$$",
        line.trim(),
        "$$",
    ].join("\n");
}

function normalizeLine(
    line: string
) {
    if (shouldIgnore(line)) {
        return line;
    }

    const result =
        confidence(line);

    if (
        result.confidence < 5
    ) {
        return line;
    }

    if (
        looksLikeDisplayMath(line)
    ) {
        return wrapDisplay(line);
    }

    return wrapInline(line);
}

function normalizeLines(
    text: string
) {
    return text
        .split("\n")
        .map(normalizeLine)
        .join("\n");
}
export function normalizeMath(
    content: string
): string {

    const protectedSegments: ProtectedSegment[] = [];

    let normalized = content;

    // Protect fenced code blocks.
    normalized = protect(
        normalized,
        CODE_BLOCK_REGEX,
        "CODE",
        protectedSegments
    );

    // Protect inline code.
    normalized = protect(
        normalized,
        INLINE_CODE_REGEX,
        "INLINE",
        protectedSegments
    );

    // Protect existing display math.
    normalized = protect(
        normalized,
        LATEX_BLOCK_REGEX,
        "DISPLAY_MATH",
        protectedSegments
    );

    // Protect existing inline math.
    normalized = protect(
        normalized,
        LATEX_INLINE_REGEX,
        "INLINE_MATH",
        protectedSegments
    );

    // Detect plain mathematical expressions.
    normalized = normalizeLines(
        normalized
    );

    // Restore everything exactly.
    normalized = restore(
        normalized,
        protectedSegments
    );

    return normalized;
}