const LIVE_PATTERNS = [
    /\blatest\b/i,
    /\btoday\b/i,
    /\blive\b/i,
    /\bcurrent\b/i,
    /\brecent\b/i,
    /\bnews\b/i,
    /\bscore\b/i,
    /\bmatch\b/i,
    /\bweather\b/i,
    /\bprice\b/i,
    /\bstock\b/i,
    /\bbitcoin\b/i,
    /\bcrypto\b/i,
    /\byesterday\b/i,
    /\bthis week\b/i,
    /\bwho won\b/i,
];

export class SearchDetector {
    static shouldSearch(text: string): boolean {
        return LIVE_PATTERNS.some((pattern) =>
            pattern.test(text)
        );
    }
}