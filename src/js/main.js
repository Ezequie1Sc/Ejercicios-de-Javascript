// ===============================
// CONFIGURACIÓN DE LOS EJERCICIOS
// ===============================

const ejerciciosConfig = {
    1: {
        nombre: "Ejercicio 1 - Contar caracteres",
        descripcion: "Función que cuenta la longitud de una cadena de texto",
        archivo: "ejercicio1.js",
        inputs: [
            { label: "Ingresa una cadena:", type: "text", default: "Hola Mundo" }
        ]
    },
    2: {
        nombre: "Ejercicio 2 - Recortar palabra",
        descripcion: "Función que recorta una cadena a una longitud específica",
        archivo: "ejercicio2.js",
        inputs: [
            { label: "Cadena:", type: "text", default: "Hola Mundo" },
            { label: "Longitud:", type: "number", default: 4 }
        ]
    },
    3: {
        nombre: "Ejercicio 3 - String a Arreglo",
        descripcion: "Convierte una cadena en un arreglo usando un separador",
        archivo: "ejercicio3.js",
        inputs: [
            { label: "Cadena:", type: "text", default: "Hola Mundo" },
            { label: "Separador:", type: "text", default: " " }
        ]
    },
    4: {
        nombre: "Ejercicio 4 - Repetir texto",
        descripcion: "Repite un texto n cantidad de veces",
        archivo: "ejercicio4.js",
        inputs: [
            { label: "Texto a repetir:", type: "text", default: "Hola Mundo" },
            { label: "Número de repeticiones:", type: "number", default: 3 }
        ]
    },
    5: {
        nombre: "Ejercicio 5 - Invertir cadena",
        descripcion: "Invierte el orden de los caracteres de una cadena",
        archivo: "ejercicio5.js",
        inputs: [
            { label: "Cadena a invertir:", type: "text", default: "Hola Mundo" }
        ]
    },
    6: {
        nombre: "Ejercicio 6 - Contar palabras",
        descripcion: "Cuenta cuántas veces aparece una palabra en un texto",
        archivo: "ejercicio6.js",
        inputs: [
            { label: "Texto:", type: "text", default: "Hola mundo adios mundo mundo" },
            { label: "Palabra a contar:", type: "text", default: "mundo" }
        ]
    },
    7: {
        nombre: "Ejercicio 7 - Es palíndromo",
        descripcion: "Verifica si una palabra o frase es palíndromo",
        archivo: "ejercicio7.js",
        inputs: [
            { label: "Ingresa palabra/frase:", type: "text", default: "Anita lava la tina" }
        ]
    },
    8: {
        nombre: "Ejercicio 8 - Eliminar patrón",
        descripcion: "Elimina todas las ocurrencias de un patrón en una cadena",
        archivo: "ejercicio8.js",
        inputs: [
            { label: "Cadena original:", type: "text", default: "xyz1, xyz2, xyz3, xyz4 y xyz5" },
            { label: "Patrón a eliminar:", type: "text", default: "xyz" }
        ]
    },
    9: {
        nombre: "Ejercicio 9 - Número aleatorio",
        descripcion: "Genera un número aleatorio entre 501 y 600",
        archivo: "ejercicio9.js",
        inputs: []
    },
    10: {
        nombre: "Ejercicio 10 - Invertir número",
        descripcion: "Invierte los dígitos de un número",
        archivo: "ejercicio10.js",
        inputs: [
            { label: "Ingresa un número:", type: "number", default: 12345 }
        ]
    },
    11: {
        nombre: "Ejercicio 11 - Factorial",
        descripcion: "Calcula el factorial de un número",
        archivo: "ejercicio11.js",
        inputs: [
            { label: "Ingresa un número:", type: "number", default: 7 }
        ]
    },
    12: {
        nombre: "Ejercicio 12 - Número primo",
        descripcion: "Verifica si un número es primo",
        archivo: "ejercicio12.js",
        inputs: [
            { label: "Ingresa un número:", type: "number", default: 97 }
        ]
    },
    13: {
        nombre: "Ejercicio 13 - Par o impar",
        descripcion: "Determina si un número es par o impar usando operadores de bits",
        archivo: "ejercicio13.js",
        inputs: [
            { label: "Ingresa un número:", type: "number", default: 71 }
        ]
    },
    14: {
        nombre: "Ejercicio 14 - Conversión temperatura",
        descripcion: "Convierte entre Celsius y Fahrenheit",
        archivo: "ejercicio14.js",
        inputs: [
            { label: "Valor:", type: "number", default: 100 },
            { 
                label: "Unidad (C/F):", 
                type: "select", 
                options: ["C", "F"],
                default: "C" 
            }
        ]
    },
    15: {
        nombre: "Ejercicio 15 - Binario/Decimal",
        descripcion: "Conversión entre números binarios y decimales",
        archivo: "ejercicio15.js",
        inputs: [
            { label: "Número:", type: "number", default: 101010 },
            { 
                label: "Base del número:", 
                type: "select", 
                options: ["2 (Binario)", "10 (Decimal)"],
                default: "2 (Binario)"
            }
        ]
    },
    16: {
        nombre: "Ejercicio 16 - Calcular descuento",
        descripcion: "Aplica un porcentaje de descuento a un precio",
        archivo: "ejercicio16.js",
        inputs: [
            { label: "Precio:", type: "number", default: 100 },
            { label: "Descuento (%):", type: "number", default: 20 }
        ]
    },
    17: {
        nombre: "Ejercicio 17 - Diferencia entre fechas",
        descripcion: "Calcula los días de diferencia entre dos fechas",
        archivo: "ejercicio17.js",
        inputs: [
            { label: "Fecha 1 (YYYY-MM-DD):", type: "date", default: "2024-01-01" },
            { label: "Fecha 2 (YYYY-MM-DD):", type: "date", default: "2024-12-31" }
        ]
    },
    18: {
        nombre: "Ejercicio 18 - Vocales y consonantes",
        descripcion: "Cuenta vocales y consonantes en un texto",
        archivo: "ejercicio18.js",
        inputs: [
            { label: "Ingresa un texto:", type: "text", default: "Hello World" }
        ]
    },
    19: {
        nombre: "Ejercicio 19 - Validar nombre",
        descripcion: "Valida si un nombre solo contiene letras y espacios",
        archivo: "ejercicio19.js",
        inputs: [
            { label: "Ingresa un nombre:", type: "text", default: "Ivan Arturo Chi Mut" }
        ]
    },
    20: {
        nombre: "Ejercicio 20 - Validar email",
        descripcion: "Valida si un email tiene formato correcto",
        archivo: "ejercicio20.js",
        inputs: [
            { label: "Ingresa un email:", type: "email", default: "iachimut101@gmail.com" }
        ]
    },
    21: {
        nombre: "Ejercicio 21 - Arreglo al cuadrado",
        descripcion: "Eleva al cuadrado todos los elementos de un arreglo",
        archivo: "ejercicio21.js",
        inputs: [
            { label: "Ingresa números separados por coma:", type: "text", default: "1, 2, 3, 4, 5" }
        ]
    },
    22: {
        nombre: "Ejercicio 22 - Mayor y menor",
        descripcion: "Encuentra el número mayor y menor en un arreglo",
        archivo: "ejercicio22.js",
        inputs: [
            { label: "Ingresa números separados por coma:", type: "text", default: "5, 2, 8, 1, 9, 3" }
        ]
    },
    23: {
        nombre: "Ejercicio 23 - Pares e impares",
        descripcion: "Separa números pares e impares en un arreglo",
        archivo: "ejercicio23.js",
        inputs: [
            { label: "Ingresa números separados por coma:", type: "text", default: "1,2,3,4,5,6,7,8,9,0" }
        ]
    },
    24: {
        nombre: "Ejercicio 24 - Ordenar ascendente/descendente",
        descripcion: "Ordena un arreglo de forma ascendente y descendente",
        archivo: "ejercicio24.js",
        inputs: [
            { label: "Ingresa números separados por coma:", type: "text", default: "5,2,8,1,9,3" }
        ]
    },
    25: {
        nombre: "Ejercicio 25 - Eliminar duplicados",
        descripcion: "Elimina elementos duplicados de un arreglo",
        archivo: "ejercicio25.js",
        inputs: [
            { label: "Ingresa elementos separados por coma:", type: "text", default: "x, 10, x, 2, 10, 10, true, true" }
        ]
    },
    26: {
        nombre: "Ejercicio 26 - Promedio de arreglo",
        descripcion: "Calcula el promedio de los números en un arreglo",
        archivo: "ejercicio26.js",
        inputs: [
            { label: "Ingresa números separados por coma:", type: "text", default: "0,1,2,3,4,5,6,7,8,10" }
        ]
    },
    27: {
        nombre: "Ejercicio 27 - Buscador de Películas",
        descripcion: "Clase Película con buscador por título. Ingresa el nombre de una película para buscarla en el catálogo.",
        archivo: "ejercicio27.js",
        inputs: [
            { 
                label: "🔍 Buscar película por título:", 
                type: "text", 
                default: "",
                placeholder: "Ej: Back, Future, Dark, Godfather..." 
            }
        ]
    }
};

// ===============================
// VARIABLES GLOBALES
// ===============================

let ejercicioActual = 1;

// ===============================
// INICIALIZACIÓN
// ===============================

document.addEventListener('DOMContentLoaded', function() {
    crearMenuEjercicios();
    cargarScriptsEjercicios();
    
    // Esperar un poco a que carguen los scripts
    setTimeout(() => {
        cargarEjercicio(1);
    }, 1000);
    
    configurarBuscador();
    
    const btnEjecutar = document.getElementById('btnEjecutar');
    if (btnEjecutar) {
        btnEjecutar.addEventListener('click', ejecutarEjercicio);
    }
    
    const btnCopiar = document.getElementById('btnCopiar');
    if (btnCopiar) {
        btnCopiar.addEventListener('click', copiarCodigo);
    }
});

// ===============================
// CARGA DE SCRIPTS
// ===============================

function cargarScriptsEjercicios() {
    for (let i = 1; i <= 27; i++) {
        const script = document.createElement('script');
        script.src = `js/ejercicios/ejercicio${i}.js`;
        script.onload = () => {
            console.log(`✅ Ejercicio ${i} cargado`);
        };
        script.onerror = () => {
            console.error(`❌ Error al cargar ejercicio ${i}`);
        };
        document.head.appendChild(script);
    }
}

// ===============================
// MENÚ DE EJERCICIOS
// ===============================

function crearMenuEjercicios() {
    const menu = document.getElementById('menuEjercicios');
    if (!menu) return;
    
    menu.innerHTML = '';
    
    for (let i = 1; i <= 27; i++) {
        const boton = document.createElement('button');
        boton.className = 'btn-ejercicio';
        boton.textContent = i;
        boton.onclick = () => cargarEjercicio(i);
        boton.setAttribute('data-ejercicio', i);
        boton.setAttribute('title', ejerciciosConfig[i]?.nombre || `Ejercicio ${i}`);
        menu.appendChild(boton);
    }
}

// ===============================
// BUSCADOR DE EJERCICIOS
// ===============================

function configurarBuscador() {
    const buscador = document.getElementById('buscarEjercicio');
    if (!buscador) return;
    
    buscador.addEventListener('input', function(e) {
        const busqueda = e.target.value.toLowerCase();
        const botones = document.querySelectorAll('.btn-ejercicio');
        
        botones.forEach(boton => {
            const numEjercicio = boton.textContent;
            const ejercicio = ejerciciosConfig[numEjercicio];
            const coincide = ejercicio?.nombre.toLowerCase().includes(busqueda) || 
                            numEjercicio.includes(busqueda);
            
            boton.style.display = coincide || busqueda === '' ? 'block' : 'none';
        });
    });
}

// ===============================
// CARGA DE EJERCICIO ESPECÍFICO
// ===============================
// Actualizar el icono de la ventana Mac según el ejercicio
function actualizarIconoMacEjercicio(numero) {
    const macFileInfo = document.querySelector('.mac-file-info');
    if (!macFileInfo) return;
    
    // Establecer el atributo data-ejercicio
    macFileInfo.setAttribute('data-ejercicio', numero);
    
    // Cambiar el icono y texto según el ejercicio
    const icono = macFileInfo.querySelector('i');
    const texto = macFileInfo.querySelector('span');
    
    if (!icono || !texto) return;
    
    // Configuración de iconos por tipo de ejercicio
    const iconosEjercicio = {
        1: { icon: 'fa-code', text: 'contar.js' },
        2: { icon: 'fa-scissors', text: 'recortar.js' },
        3: { icon: 'fa-arrow-right-arrow-left', text: 'split.js' },
        4: { icon: 'fa-repeat', text: 'repetir.js' },
        5: { icon: 'fa-arrow-left-arrow-right', text: 'invertir.js' },
        6: { icon: 'fa-magnifying-glass', text: 'contar.js' },
        7: { icon: 'fa-clipboard', text: 'palindromo.js' },
        8: { icon: 'fa-eraser', text: 'eliminar.js' },
        9: { icon: 'fa-dice', text: 'aleatorio.js' },
        10: { icon: 'fa-rotate-left', text: 'invertir.js' },
        11: { icon: 'fa-calculator', text: 'factorial.js' },
        12: { icon: 'fa-crown', text: 'primo.js' },
        13: { icon: 'fa-divide', text: 'par.js' },
        14: { icon: 'fa-temperature-high', text: 'temperatura.js' },
        15: { icon: 'fa-computer', text: 'binario.js' },
        16: { icon: 'fa-tag', text: 'descuento.js' },
        17: { icon: 'fa-calendar', text: 'fechas.js' },
        18: { icon: 'fa-font', text: 'vocales.js' },
        19: { icon: 'fa-signature', text: 'nombre.js' },
        20: { icon: 'fa-envelope', text: 'email.js' },
        21: { icon: 'fa-square-root-variable', text: 'cuadrado.js' },
        22: { icon: 'fa-arrow-up-wide-short', text: 'mayor-menor.js' },
        23: { icon: 'fa-chart-pie', text: 'pares.js' },
        24: { icon: 'fa-arrow-down-wide-short', text: 'ordenar.js' },
        25: { icon: 'fa-clone', text: 'duplicados.js' },
        26: { icon: 'fa-chart-line', text: 'promedio.js' },
        27: { icon: 'fa-film', text: 'peliculas.js' }
    };
    
    const config = iconosEjercicio[numero] || { icon: 'fa-js', text: 'ejercicio.js' };
    
    // Cambiar la clase del icono
    icono.className = `fas ${config.icon}`;
    
    // Efecto especial para ejercicio 27
    if (numero === 27) {
        icono.style.color = '#f72585';
        icono.style.animation = 'subtle-glow 2s ease-in-out infinite';
    } else {
        icono.style.color = '#f7df1e';
        icono.style.animation = '';
    }
    
    texto.textContent = config.text;
}

// Modificar la función cargarEjercicio para incluir la actualización del icono
function cargarEjercicio(numero) {
    ejercicioActual = numero;
    const ejercicio = ejerciciosConfig[numero];
    
    if (!ejercicio) return;
    
    // Actualizar clases activas
    document.querySelectorAll('.btn-ejercicio').forEach(btn => {
        btn.classList.remove('activo');
        if (btn.textContent == numero) {
            btn.classList.add('activo');
        }
    });
    
    // Actualizar información
    const tituloEjercicio = document.getElementById('tituloEjercicio');
    const descripcionEjercicio = document.getElementById('descripcionEjercicio');
    const ejercicioTag = document.getElementById('ejercicioTag');
    
    if (tituloEjercicio) tituloEjercicio.textContent = ejercicio.nombre;
    if (descripcionEjercicio) descripcionEjercicio.textContent = ejercicio.descripcion;
    if (ejercicioTag) ejercicioTag.textContent = `Ejercicio #${numero}`;
    
    // ACTUALIZAR ICONO DE LA VENTANA MAC
    actualizarIconoMacEjercicio(numero);
    
    // Mostrar el código del ejercicio
    mostrarCodigoEjercicio(numero);
    
    // Crear inputs dinámicos
    crearInputs(ejercicio.inputs || []);
    
    // Limpiar resultado
    const resultadoTexto = document.getElementById('resultadoTexto');
    if (resultadoTexto) {
        resultadoTexto.textContent = 'Esperando ejecución...';
    }
}

// ===============================
// MOSTRAR CÓDIGO DEL EJERCICIO
// ===============================

function mostrarCodigoEjercicio(numero) {
    const codigoMostrado = document.getElementById('codigoMostrado');
    if (!codigoMostrado) return;
    
    let codigo = `// Cargando código del ejercicio ${numero}...`;
    
    // Intentar obtener el código de la función
    const funciones = {
        1: 'conteo',
        2: 'recortarPalabra',
        3: 'stringAArreglo',
        4: 'repetirTexto',
        5: 'invertir',
        6: 'contar',
        7: 'esPalindromo',
        8: 'eliminarPatron',
        9: 'numeroAleatorio',
        10: 'invertirNumero',
        11: 'factorial',
        12: 'esPrimo',
        13: 'esPar',
        14: 'convertirTemperatura',
        15: 'binarioADecimal',
        16: 'descuento',
        17: 'diferenciaFechas',
        18: 'contarVocalesConsonantes',
        19: 'nombreValido',
        20: 'emailValido',
        21: 'arregloAlCuadrado',
        22: 'mayorMenorArreglo',
        23: 'arregloParesImpares',
        24: 'arregloAscDesc',
        25: 'eliminarDuplicados',
        26: 'promedioArreglo',
        27: 'Pelicula'
    };
    
    const nombreFuncion = funciones[numero];
    
    if (numero === 27) {
        if (typeof Pelicula === 'function') {
            codigo = Pelicula.toString();
            // También mostrar métodos de la clase
            if (Pelicula.prototype.getFichaTecnica) {
                codigo += '\n\n// Métodos de la clase:\n';
                codigo += 'Pelicula.prototype.getFichaTecnica = ' + Pelicula.prototype.getFichaTecnica.toString();
            }
            if (Pelicula.buscarPorTitulo) {
                codigo += '\n\n// Métodos estáticos:\n';
                codigo += 'Pelicula.buscarPorTitulo = ' + Pelicula.buscarPorTitulo.toString();
            }
        } else {
            codigo = `// Clase Pelicula\n// El código se cargará automáticamente desde ejercicio27.js`;
        }
    } else if (window[nombreFuncion]) {
        codigo = window[nombreFuncion].toString();
    }
    
    codigoMostrado.textContent = codigo;
}

// ===============================
// CREAR INPUTS DINÁMICOS
// ===============================

function crearInputs(inputs) {
    const inputArea = document.getElementById('inputArea');
    if (!inputArea) return;
    
    inputArea.innerHTML = '';
    
    if (inputs.length === 0) {
        inputArea.innerHTML = '<p class="sin-inputs">Este ejercicio no requiere parámetros</p>';
        return;
    }
    
    inputs.forEach((input, index) => {
        const div = document.createElement('div');
        div.className = 'input-grupo';
        
        const label = document.createElement('label');
        label.htmlFor = `input_${index}`;
        label.textContent = input.label;
        
        let campo;
        if (input.type === 'select') {
            campo = document.createElement('select');
            campo.id = `input_${index}`;
            campo.className = 'input-select';
            
            input.options.forEach(opt => {
                const option = document.createElement('option');
                option.value = opt;
                option.textContent = opt;
                if (opt === input.default) {
                    option.selected = true;
                }
                campo.appendChild(option);
            });
        } else {
            campo = document.createElement('input');
            campo.type = input.type || 'text';
            campo.id = `input_${index}`;
            campo.className = 'input-texto';
            campo.value = input.default || '';
            campo.placeholder = input.placeholder || '';
            
            if (input.type === 'number') {
                campo.step = 'any';
            }
        }
        
        div.appendChild(label);
        div.appendChild(campo);
        inputArea.appendChild(div);
        
        // Ejecutar con Enter
        campo.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                ejecutarEjercicio();
            }
        });
    });
}

// ===============================
// OBTENER VALORES DE INPUTS
// ===============================

function obtenerValoresInputs() {
    const inputs = document.querySelectorAll('#inputArea .input-grupo input, #inputArea .input-grupo select');
    const valores = [];
    
    inputs.forEach(input => {
        if (input.type === 'number') {
            valores.push(parseFloat(input.value));
        } else if (input.type === 'checkbox') {
            valores.push(input.checked);
        } else {
            valores.push(input.value);
        }
    });
    
    return valores;
}

// ===============================
// EJECUTAR EJERCICIO ACTUAL
// ===============================

function ejecutarEjercicio() {
    const numero = ejercicioActual;
    const valores = obtenerValoresInputs();
    
    try {
        let resultado;
        
        switch(numero) {
            case 1:
                resultado = conteo(valores[0]);
                break;
            case 2:
                resultado = recortarPalabra(valores[0], valores[1]);
                break;
            case 3:
                resultado = stringAArreglo(valores[0], valores[1]);
                break;
            case 4:
                resultado = repetirTexto(valores[0], valores[1]);
                break;
            case 5:
                resultado = invertir(valores[0]);
                break;
            case 6:
                resultado = contar(valores[0], valores[1]);
                break;
            case 7:
                resultado = esPalindromo(valores[0]);
                break;
            case 8:
                resultado = eliminarPatron(valores[0], valores[1]);
                break;
            case 9:
                resultado = numeroAleatorio();
                break;
            case 10:
                resultado = invertirNumero(valores[0]);
                break;
            case 11:
                resultado = factorial(valores[0]);
                break;
            case 12:
                resultado = esPrimo(valores[0]);
                break;
            case 13:
                resultado = esPar(valores[0]);
                break;
            case 14:
                resultado = convertirTemperatura(valores[0], valores[1]);
                break;
            case 15: {
                const baseSeleccion = valores[1];
                const base = baseSeleccion.includes('2') ? 2 : 10;
                resultado = binarioADecimal(valores[0], base);
                break;
            }
            case 16:
                resultado = descuento(valores[0], valores[1]);
                break;
            case 17:
                resultado = diferenciaFechas(valores[0], valores[1]);
                break;
            case 18:
                resultado = contarVocalesConsonantes(valores[0]);
                break;
            case 19:
                resultado = nombreValido(valores[0]);
                break;
            case 20:
                resultado = emailValido(valores[0]);
                break;
            case 21: {
                const arreglo = valores[0].split(',').map(n => parseFloat(n.trim()));
                resultado = arregloAlCuadrado(arreglo);
                break;
            }
            case 22: {
                const arreglo = valores[0].split(',').map(n => parseFloat(n.trim()));
                resultado = mayorMenorArreglo(arreglo);
                break;
            }
            case 23: {
                const arreglo = valores[0].split(',').map(n => parseFloat(n.trim()));
                resultado = arregloParesImpares(arreglo);
                break;
            }
            case 24: {
                const arreglo = valores[0].split(',').map(n => parseFloat(n.trim()));
                resultado = arregloAscDesc(arreglo);
                break;
            }
            case 25: {
                const arreglo = valores[0].split(',').map(item => {
                    item = item.trim();
                    if (item === 'true') return true;
                    if (item === 'false') return false;
                    if (!isNaN(item) && item !== '') return Number(item);
                    return item;
                });
                resultado = eliminarDuplicados(arreglo);
                break;
            }
            case 26: {
                const arreglo = valores[0].split(',').map(n => parseFloat(n.trim()));
                resultado = promedioArreglo(arreglo);
                break;
            }
            case 27:
                // Pasar el texto de búsqueda al ejercicio 27
                const busqueda = valores[0] || "";
                resultado = ejecutarEjercicio27Real(busqueda);
                break;
            default:
                resultado = 'Ejercicio no implementado';
        }
        
        // Formatear resultado
        if (typeof resultado === 'object') {
            resultado = JSON.stringify(resultado, null, 2);
        } else if (resultado === undefined || resultado === null) {
            resultado = 'La función no retornó un resultado válido';
        }
        
        const resultadoTexto = document.getElementById('resultadoTexto');
        if (resultadoTexto) {
            resultadoTexto.textContent = resultado;
        }
    } catch (error) {
        console.error('Error:', error);
        const resultadoTexto = document.getElementById('resultadoTexto');
        if (resultadoTexto) {
            resultadoTexto.textContent = 'Error: ' + error.message;
        }
    }
}

// ===============================
// COPIAR CÓDIGO AL PORTAPAPELES
// ===============================

function copiarCodigo() {
    const codigoMostrado = document.getElementById('codigoMostrado');
    if (!codigoMostrado) return;
    
    const codigo = codigoMostrado.textContent;
    
    navigator.clipboard.writeText(codigo).then(() => {
        const btn = document.getElementById('btnCopiar');
        if (!btn) return;
        
        const textoOriginal = btn.textContent;
        btn.textContent = ' ¡Copiado!';
        setTimeout(() => {
            btn.textContent = textoOriginal;
        }, 2000);
    }).catch(err => {
        alert('Error al copiar: ' + err);
    });
}



// Esta función se usa como respaldo si la del archivo ejercicio27.js no carga
if (typeof window.ejecutarEjercicio27Real !== 'function') {
    window.ejecutarEjercicio27Real = function(busqueda = "") {
        return " El ejercicio 27 aún no ha cargado completamente. Por favor, espera unos segundos y vuelve a intentar.";
    };
}

function diagnosticarEjercicio27() {
    console.log('=== DIAGNÓSTICO EJERCICIO 27 ===');
    console.log('typeof Pelicula:', typeof Pelicula);
    console.log('Pelicula disponible en window:', 'Pelicula' in window);
    console.log('typeof ejecutarEjercicio27Real:', typeof window.ejecutarEjercicio27Real);
    
    if (typeof Pelicula === 'function') {
        console.log('Métodos estáticos:', Object.getOwnPropertyNames(Pelicula));
        console.log('Prototype:', Object.getOwnPropertyNames(Pelicula.prototype));
        console.log('movie_genres:', Pelicula.movie_genres ? '✅' : '❌');
        console.log('catalogoPeliculas:', Pelicula.catalogoPeliculas ? `✅ (${Pelicula.catalogoPeliculas.length} películas)` : '❌');
        
        try {
            const test = new Pelicula({
                id: "te1234567",
                title: "Test",
                director: "Test",
                year: 2024,
                countries: ["Test"],
                genres: ["Action"],
                rating: 5
            });
            console.log('Instancia creada:', test ? '✅' : '❌');
        } catch (e) {
            console.log('Error al crear instancia:', e.message);
        }
    }
}

// Llamar al diagnóstico después de un tiempo
setTimeout(diagnosticarEjercicio27, 2000);

// ===============================
// EXPORTAR FUNCIONES NECESARIAS
// ===============================

// Las funciones ya están en el ámbito global, pero aseguramos que showTab esté disponible
window.showTab = function(tabName) {
    const tabs = document.querySelectorAll('.tab-btn');
    const panels = document.querySelectorAll('.tab-panel');
    
    tabs.forEach(tab => tab.classList.remove('active'));
    panels.forEach(panel => panel.classList.remove('active'));
    
    if (tabName === 'codigo') {
        tabs[0]?.classList.add('active');
        document.getElementById('tabCodigo')?.classList.add('active');
    } else {
        tabs[1]?.classList.add('active');
        document.getElementById('tabEjecucion')?.classList.add('active');
    }
};
console.log(" Ejercicios disponibles: 27");