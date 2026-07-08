export enum DocumentType {
    PDF = "pdf",

    DOCX = "docx",

    TXT = "txt",

    MARKDOWN = "markdown",

    CSV = "csv",

    XLSX = "xlsx",

    UNKNOWN = "unknown",
}

export function getDocumentType(
    mimeType: string,
    fileName: string
): DocumentType {

    const name =
        fileName.toLowerCase();

    if (
        mimeType === "application/pdf" ||
        name.endsWith(".pdf")
    ) {
        return DocumentType.PDF;
    }

    if (
        mimeType ===
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
        name.endsWith(".docx")
    ) {
        return DocumentType.DOCX;
    }

    if (
        mimeType.startsWith("text/plain") ||
        name.endsWith(".txt")
    ) {
        return DocumentType.TXT;
    }

    if (
        mimeType.startsWith("text/markdown") ||
        name.endsWith(".md")
    ) {
        return DocumentType.MARKDOWN;
    }

    if (
        mimeType.includes("csv") ||
        name.endsWith(".csv")
    ) {
        return DocumentType.CSV;
    }

    if (
        mimeType.includes(
            "spreadsheetml"
        ) ||
        name.endsWith(".xlsx")
    ) {
        return DocumentType.XLSX;
    }

    return DocumentType.UNKNOWN;
}