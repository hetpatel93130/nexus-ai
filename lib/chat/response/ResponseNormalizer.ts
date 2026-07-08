import { normalizeMath } from "./MathNormalizer";
import { normalizeMarkdown } from "./MarkdownNormalizer";
import { normalizeTypography } from "./TypographyNormalizer";

export function formatResponse(
    content: string
): string {
    if (!content.trim()) {
        return content;
    }

    let normalized = normalizeMath(content);

    normalized = normalizeMarkdown(normalized);

    normalized = normalizeTypography(normalized);

    return normalized.trim();
}