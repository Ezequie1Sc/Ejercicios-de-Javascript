// Ejercicio #13 - Par o impar
function esPar(numero = undefined) {
    if (typeof numero !== "number" || isNaN(numero)) {
        return "Error: Se espera un número válido";
    }
    
    return (numero & 1) ? `${numero} es Impar` : `${numero} es Par`;
}

window.esPar = esPar;