// Ejercicio #16 - Calcular descuento
function descuento(precio = undefined, descuentoPorc = undefined) {
    try {
        if (precio === undefined || descuentoPorc === undefined) {
            return "Error: Parámetros requeridos";
        }
        if (typeof precio !== "number" || isNaN(precio)) {
            return "Error: El precio debe ser un número";
        }
        if (typeof descuentoPorc !== "number" || isNaN(descuentoPorc)) {
            return "Error: El descuento debe ser un número";
        }
        if (precio <= 0) return "Error: El precio debe ser mayor a 0";
        if (descuentoPorc < 0) return "Error: El descuento no puede ser negativo";
        
        let menos = (precio * descuentoPorc) / 100;
        let resultado = precio - menos;
        
        return `Precio original: $${precio.toFixed(2)}\nDescuento: ${descuentoPorc}%\nAhorras: $${menos.toFixed(2)}\nPrecio final: $${resultado.toFixed(2)}`;
    } catch (error) {
        return error.message;
    }
}

window.descuento = descuento;