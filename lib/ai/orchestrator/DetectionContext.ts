export interface DetectionContext {

    /**
     * Original user prompt.
     */
    prompt: string;

    /**
     * Lowercased, trimmed prompt for matching.
     */
    normalizedPrompt: string;

    /**
     * Number of attached images.
     */
    imageCount: number;

    /**
     * True if any attachment exists.
     */
    hasAttachments: boolean;

    /**
     * Future:
     * pdf
     * image
     * audio
     * video
     * csv
     * docx
     */
    attachmentTypes: string[];

    /**
     * Future conversational routing.
     */
    conversationLength: number;

}