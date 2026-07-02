import { IDENTITY_PROMPT } from "./identity";
import { REASONING_PROMPT } from "./reasoning";
import { CODING_PROMPT } from "./coding";
import { CREATIVITY_PROMPT } from "./creativity";
import { FORMATTING_PROMPT } from "./formatting";
import { SAFETY_PROMPT } from "./safety";

export const SYSTEM_PROMPT = [
    IDENTITY_PROMPT,
    REASONING_PROMPT,
    CODING_PROMPT,
    CREATIVITY_PROMPT,
    FORMATTING_PROMPT,
    SAFETY_PROMPT,
].join("\n\n");