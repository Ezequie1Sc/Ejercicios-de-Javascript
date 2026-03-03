// Ejercicio #6 - Contar palabras
function contar(cadena = "", comodin = "") {
    if (typeof cadena != "string" || typeof comodin != "string") {
        return "Error: El valor debe ser de tipo STRING";
    }
    if (!cadena) return "Error: La cadena está vacía";
    if (!comodin) return "Error: No se especificó la palabra a contar";
    
    let array = cadena.toLowerCase().split(" ");
    let cont = 0;
    
    array.forEach(element => {
        if (element == comodin.toLowerCase()) {
            cont++;
        }
    });
    
    return `La palabra "${comodin}" aparece ${cont} veces`;
}

window.contar = contar;