export class SwitchModelError extends Error {
    constructor(
        message = "Switch to the next ranked model."
    ) {
        super(message);

        this.name = "SwitchModelError";
    }
}