export const CURRENCIES = {
    SEK: { locale: "sv-SE" },
    EUR: { locale: "de-DE" },
    USD: { locale: "en-US" }
};

export function formatMoney(amount, currency) {
    return new Intl.NumberFormat(CURRENCIES[currency].locale, {
        style: "currency",
        currency
    }).format(amount);
}
