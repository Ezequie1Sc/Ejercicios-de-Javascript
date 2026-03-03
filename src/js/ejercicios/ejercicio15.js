// Ejercicio #15 - Binario/Decimal

// Función para pasar de Binario a Decimal
function aDecimal(valorBinario) {
    let valor = valorBinario;
    let comodin = 1;
    let resultado = 0;

    for (let index = valorBinario.toString().length - 1; index >= 0; index--) {
        let digito = valor % 10;
        resultado += digito * comodin;
        comodin *= 2;
        valor = Math.floor(valor / 10);
    }

    return `Binario ${valorBinario} = Decimal ${resultado}`;
}

// Función para pasar de Decimal a Binario
function aBinario(valorDecimal) {
    let numero = valorDecimal;
    let binario = "";
    
    if (numero === 0) return "Decimal 0 = Binario 0";
    
    while (numero > 0) {
        binario = (numero % 2) + binario;
        numero = Math.floor(numero / 2);
    }

    return `Decimal ${valorDecimal} = Binario ${binario}`;
}

// Función principal
function binarioADecimal(numero = undefined, base = undefined) {
    try {
        if (numero === undefined || base === undefined) {
            return "Error: Parámetros necesarios";
        }
        if (typeof numero !== "number" || isNaN(numero)) {
            return "Error: Número inválido";
        }
        
        if (base === 2) {
            // Verificar que solo tenga 0s y 1s
            const numStr = numero.toString();
            if (!/^[01]+$/.test(numStr)) {
                return "Error: Número binario solo debe contener 0 y 1";
            }
            return aDecimal(numero);
        } else if (base === 10) {
            return aBinario(numero);
        } else {
            return "Error: La base debe ser 2 o 10";
        }
    } catch (error) {
        return error.message;
    }
}

window.binarioADecimal = binarioADecimal;