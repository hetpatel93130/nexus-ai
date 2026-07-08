import { IDENTITY_PROMPT } from "./identity";
import { REASONING_PROMPT } from "./reasoning";
import { CODING_PROMPT } from "./coding";
import { CREATIVITY_PROMPT } from "./creativity";
import { FORMATTING_PROMPT } from "./formatting";
import { CAPABILITIES_PROMPT } from "./capabilities";
import { SAFETY_PROMPT } from "./safety";
import { CONVERSATION_PROMPT } from "./conversation";
import { PLANNER_PROMPT } from "./planner";
export const SYSTEM_PROMPT = [
    IDENTITY_PROMPT,
    CONVERSATION_PROMPT,
    PLANNER_PROMPT,
    REASONING_PROMPT,
    CODING_PROMPT,
    CREATIVITY_PROMPT,
    FORMATTING_PROMPT,
    CAPABILITIES_PROMPT,
    SAFETY_PROMPT,
].join("\n\n");