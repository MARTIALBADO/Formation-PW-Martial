// Transforme un prix affiché en nombre
// Exemples : "$29.99" devient 29.99, et "$29,99" devient aussi 29.99
export function priceToNumber(text: string): number {
    const cleaned = text
        .replace('$', '')   // enlève le symbole dollar
        .replace(',', '.')  // la virgule française devient un point
        .trim();            // enlève les espaces autour
    return Number(cleaned);
}

// Transforme une liste de prix affichés en liste de nombres
// Exemple : ["$29.99", "$9.99"] devient [29.99, 9.99]
export function pricesToNumbers(prices: string[]): number[] {
    return prices.map(priceToNumber);
}
