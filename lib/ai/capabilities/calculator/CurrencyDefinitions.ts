export const SUPPORTED_CURRENCIES = [
    "USD",
    "EUR",
    "GBP",
    "INR",
    "JPY",
    "AUD",
    "CAD",
    "CHF",
    "CNY",
    "SGD",
] as const;

export type SupportedCurrency =
    typeof SUPPORTED_CURRENCIES[number];