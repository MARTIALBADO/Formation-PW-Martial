// Retourne un nom unique 
export function UniqueName(prefix: string): string {
    return prefix + '-' + Date.now();
}
export function uniqueLastName(prefix: string): string {
    return prefix + '-' + Date.now();
}
//console.log(UniqueName('Client'));
//console.log(uniqueLastName('Client'));

// Retourne un code postal à 5 chiffres aléatoires
export function randomPostalCode(): string {
    const code = Math.floor(10000 + Math.random() * 90000); // Génère un nombre aléatoire entre 10000 et 99999
    return code.toString();
}
//console.log(randomPostalCode());