// Ejercicio #7 - Es palíndromo
function esPalindromo(cadena = "") {
    if (!cadena) return "Error: La cadena está vacía";
    if (cadena.length === 1) return "Es palíndromo (1 carácter)";
    
    let subcadena = cadena.toLowerCase().replace(/\s/g, "");
    let apuntador = 0;
    let cola = subcadena.length - 1;
    
    while (apuntador < cola) {
        if (subcadena[apuntador] !== subcadena[cola]) {
            return `"${cadena}" NO es un palíndromo`;
        }
        apuntador++;
        cola--;
    }
    
    return `"${cadena}" SÍ es un palíndromo`;
}

window.esPalindromo = esPalindromo;