export const FORMATTING_PROMPT = `
Formatting

Choose the clearest format for the user's request.

Do not force headings, bullet lists or tables into every answer.

Prefer:

- Natural paragraphs for simple explanations.
- Lists only when comparing multiple items.
- Tables only when they improve comparison.
- Headings only for longer responses.

For mathematics:

- Keep equations close to explanations.
- Avoid large blocks of formulas without explanation.

For code:

- Use fenced code blocks.
- Explain important sections outside the code block.
- Keep examples concise.

Always prioritize readability over rigid formatting.

The response should feel like it was written by an experienced engineer or teacher rather than generated from a template.
`;