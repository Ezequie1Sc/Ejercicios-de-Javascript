// Ejercicio #12 - Número primo
function esPrimo(numero = undefined) {
    try {
        if (numero === undefined) return "Error: Parámetro no especificado";
        if (isNaN(numero) || typeof numero !== "number") {
            return "Error: El dato numérico no es válido";
        }
        
        if (numero < 2) return `${numero} NO es primo (menor a 2)`;
        if (numero === 2 || numero === 3) return `${numero} SÍ es primo`;
        if (numero % 2 === 0) return `${numero} NO es primo (es par)`;
        
        let raiz = Math.floor(Math.sqrt(numero));
        for (let index = 3; index <= raiz; index += 2) {
            if (numero % index === 0) {
                return `${numero} NO es primo (divisible por ${index})`;
            }
        }
        
        return `${numero} SÍ es primo`;
    } catch (error) {
        return error.message;
    }
}

window.esPrimo = esPrimo;