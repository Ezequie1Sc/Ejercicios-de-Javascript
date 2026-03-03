// Ejercicio #10 - Invertir número
function invertirNumero(numero = undefined) {
    if (typeof numero !== "number" || isNaN(numero)) {
        return "Error: Se espera un número válido";
    }
    
    let numStr = Math.abs(numero).toString();
    let invertido = numStr.split("").reverse().join("");
    let resultado = parseInt(invertido) * Math.sign(numero);
    
    return `Número original: ${numero}, Invertido: ${resultado}`;
}

window.invertirNumero = invertirNumero;