import { SwitchModelError } from "./SwitchModelError";
export class InvalidStructuredOutputError extends SwitchModelError {
    constructor() {super("Model returned invalid structured output.");this.name="InvalidStructuredOutputError";}
}
export function validateJsonOutput(text:string):string {
    const trimmed=text.trim().replace(/^\x60\x60\x60(?:json)?\s*\n?/i,"").replace(/\n?\x60\x60\x60$/,"").trim();
    try {JSON.parse(trimmed);return trimmed;} catch {throw new InvalidStructuredOutputError();}
}
