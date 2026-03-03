// Ejercicio #9 - Número aleatorio
function numeroAleatorio() {
    let num;
    do {
        num = Math.floor(Math.random() * 1000);
    } while (num < 501 || num > 600);
    
    return `Número aleatorio entre 501 y 600: ${num}`;
}

window.numeroAleatorio = numeroAleatorio;