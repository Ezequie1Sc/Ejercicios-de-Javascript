// Ejercicio #11 - Factorial
function factorial(numero = undefined) {
    try {
        if (numero === undefined) return "Error: Parámetro no especificado";
        if (typeof numero !== "number" || isNaN(numero)) {
            return "Error: El parámetro no es un número";
        }
        if (numero < 0) return "Error: El número no puede ser negativo";
        
        let resultado = 1;
        for (let index = 1; index <= numero; index++) {
            resultado *= index;
        }
        
        return `El factorial de ${numero} : ${resultado}`;
    } catch (error) {
        return error.message;
    }
}

window.factorial = factorial;