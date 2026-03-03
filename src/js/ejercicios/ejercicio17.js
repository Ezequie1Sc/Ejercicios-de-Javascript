// Ejercicio #17 - Diferencia entre fechas
function diferenciaFechas(fecha1 = undefined, fecha2 = undefined) {
    try {
        if (fecha1 === undefined || fecha2 === undefined) {
            return "Error: Se requieren dos fechas";
        }
        
        let date1 = new Date(fecha1);
        let date2 = new Date(fecha2);
        
        if (isNaN(date1.getTime()) || isNaN(date2.getTime())) {
            return "Error: Formato de fecha inválido (use YYYY-MM-DD)";
        }
        
        let diferenciaMs = Math.abs(date2 - date1);
        let diferenciaDias = Math.floor(diferenciaMs / (1000 * 60 * 60 * 24));
        let diferenciaAnios = Math.floor(diferenciaDias / 365);
        let meses = Math.floor((diferenciaDias % 365) / 30);
        let dias = diferenciaDias % 30;
        
        return `Entre ${fecha1} y ${fecha2}:\n` +
               `Días totales: ${diferenciaDias}\n` +
               `Aproximadamente: ${diferenciaAnios} años, ${meses} meses, ${dias} días`;
    } catch (error) {
        return error.message;
    }
}

window.diferenciaFechas = diferenciaFechas;