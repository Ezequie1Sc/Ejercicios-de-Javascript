
class Pelicula {
    static movie_genres = [
        "Action", "Adult", "Adventure", "Animation", "Biography",
        "Comedy", "Crime", "Documentary", "Drama", "Family",
        "Fantasy", "Film Noir", "Game-Show", "History", "Horror",
        "Musical", "Music", "Mystery", "News", "Reality-TV",
        "Romance", "Sci-Fi", "Short", "Sport", "Talk-Show",
        "Thriller", "War", "Western"
    ];

    // Base de datos de películas (simulada)
    static catalogoPeliculas = [
        {
            id: "tt3027834",
            title: "Frankenstein",
            director: "Guillermo del Toro",
            year: 2025,
            countries: ["EEUU", "UK"],
            genres: ["Drama", "Fantasy", "Horror"],
            rating: 7.5
        },
        {
            id: "te5312678",
            title: "Back to the Future",
            director: "Robert Zemeckis",
            year: 1985,
            countries: ["EEUU"],
            genres: ["Adventure", "Comedy", "Sci-Fi"],
            rating: 8.5
        },
        {
            id: "tt0468569",
            title: "The Dark Knight",
            director: "Christopher Nolan",
            year: 2008,
            countries: ["EEUU", "UK"],
            genres: ["Action", "Crime", "Drama"],
            rating: 9.0
        },
        {
            id: "tt0137523",
            title: "Fight Club",
            director: "David Fincher",
            year: 1999,
            countries: ["EEUU", "Alemania"],
            genres: ["Drama", "Thriller"],
            rating: 8.8
        },
        {
            id: "tt0111161",
            title: "The Shawshank Redemption",
            director: "Frank Darabont",
            year: 1994,
            countries: ["EEUU"],
            genres: ["Drama"],
            rating: 9.3
        },
        {
            id: "tt0068646",
            title: "The Godfather",
            director: "Francis Ford Coppola",
            year: 1972,
            countries: ["EEUU"],
            genres: ["Crime", "Drama"],
            rating: 9.2
        },
        {
            id: "tt1375666",
            title: "Inception",
            director: "Christopher Nolan",
            year: 2010,
            countries: ["EEUU", "UK"],
            genres: ["Action", "Adventure", "Sci-Fi"],
            rating: 8.8
        }
    ];

    constructor({
        id,
        title,
        director,
        year,
        countries,
        genres,
        rating
    } = {}) {
        if (typeof arguments[0] !== "object" || Array.isArray(arguments[0])) {
            throw new Error("La entrada debe ser un objeto válido");
        }

        this.id = id;
        this.title = title;
        this.director = director;
        this.year = year;
        this.countries = countries;
        this.genres = genres;
        this.rating = rating;
    }

    // =====================
    // GETTERS Y SETTERS
    // =====================
    
    get id() { return this._id; }
    set id(value) {
        if (typeof value !== "string")
            throw new Error("El id debe ser string");
        if (!/^[a-z]{2}\d{7}$/i.test(value))
            console.warn("El id debe tener formato: 2 letras + 7 dígitos");
        this._id = value;
    }

    get title() { return this._title; }
    set title(value) {
        if (typeof value !== "string")
            throw new Error("El título debe ser string");
        if (value.length > 100)
            console.warn("El título no debe superar 100 caracteres");
        this._title = value;
    }

    get director() { return this._director; }
    set director(value) {
        if (typeof value !== "string")
            throw new Error("El director debe ser string");
        if (value.length > 50)
            console.warn("El director no debe superar 50 caracteres");
        this._director = value;
    }

    get year() { return this._year; }
    set year(value) {
        if (typeof value !== "number" || isNaN(value))
            throw new Error("El año debe ser numérico");
        if (!/^\d{4}$/.test(value.toString()))
            console.warn("El año debe tener 4 dígitos");
        this._year = value;
    }

    get countries() { return this._countries; }
    set countries(value) {
        if (!Array.isArray(value))
            throw new Error("Countries debe ser un arreglo");
        if (!value.every(p => typeof p === "string"))
            throw new Error("Todos los países deben ser string");
        this._countries = [...value];
    }

    get genres() { return this._genres; }
    set genres(value) {
        if (!Array.isArray(value))
            throw new Error("Genres debe ser un arreglo");
        if (!value.every(g => Pelicula.movie_genres.includes(g)))
            console.warn("Algún género no está en la lista aceptada");
        this._genres = [...value];
    }

    get rating() { return this._rating; }
    set rating(value) {
        if (typeof value !== "number" || isNaN(value))
            throw new Error("El rating debe ser numérico");
        if (value < 0 || value > 10)
            console.warn("El rating debe estar entre 0 y 10");
        this._rating = parseFloat(value.toFixed(1));
    }

    // =====================
    // MÉTODOS DE INSTANCIA
    // =====================
    
    getFichaTecnica() {
        return `
┌─────────────────────────────────
│ ID: ${this._id}
│ Título: ${this._title}
│ Director: ${this._director}
│ Año: ${this._year}
│ Países: ${this._countries.join(", ")}
│ Géneros: ${this._genres.join(", ")}
│ Calificación: ${this._rating}/10
└─────────────────────────────────`;
    }

    // =====================
    // MÉTODOS ESTÁTICOS
    // =====================
    
    static generosAceptados() {
        return [...this.movie_genres];
    }

    static sonGenerosValidos(lista) {
        return Array.isArray(lista) &&
               lista.every(g => this.movie_genres.includes(g));
    }

    // Buscar películas por título (búsqueda parcial, case insensitive)
    static buscarPorTitulo(textoBusqueda) {
        if (!textoBusqueda || textoBusqueda.trim() === "") {
            return this.catalogoPeliculas.map(data => new Pelicula(data));
        }
        
        const busqueda = textoBusqueda.toLowerCase().trim();
        return this.catalogoPeliculas
            .filter(pelicula => 
                pelicula.title.toLowerCase().includes(busqueda)
            )
            .map(data => new Pelicula(data));
    }

    // Obtener todas las películas
    static obtenerTodas() {
        return this.catalogoPeliculas.map(data => new Pelicula(data));
    }

    // Obtener película por ID
    static obtenerPorId(id) {
        const pelicula = this.catalogoPeliculas.find(p => p.id === id);
        return pelicula ? new Pelicula(pelicula) : null;
    }
}

// Función principal para ejecutar el ejercicio con buscador
function ejecutarEjercicio27Real(busqueda = "") {
    try {
        let output = " === EJERCICIO 27: BUSCADOR DE PELÍCULAS === \n\n";
        
        // Realizar búsqueda
        const resultados = Pelicula.buscarPorTitulo(busqueda);
        
        if (busqueda && busqueda.trim() !== "") {
            output += ` Buscando: "${busqueda}"\n`;
            output += ` Resultados encontrados: ${resultados.length}\n\n`;
        } else {
            output += " Mostrando todas las películas disponibles\n\n";
        }
        
        if (resultados.length === 0) {
            output += " No se encontraron películas con ese título.\n";
            output += "\n Sugerencias:\n";
            output += "• Prueba con: 'Back', 'Future', 'Dark', 'Godfather'\n";
            output += "• O deja el campo vacío para ver todas las películas\n";
        } else {
            resultados.forEach((pelicula, index) => {
                output += ` Película ${index + 1}\n`;
                output += pelicula.getFichaTecnica();
                output += "\n";
            });
        }
        
        output += "\n═══════════════════════════════════════\n";
        output += `Total de películas en catálogo: ${Pelicula.catalogoPeliculas.length}`;
        
        return output;
    } catch (error) {
        return " Error al ejecutar ejercicio 27: " + error.message;
    }
}

// Exponer globalmente
window.Pelicula = Pelicula;
window.ejecutarEjercicio27Real = ejecutarEjercicio27Real;

console.log(` Catálogo con ${Pelicula.catalogoPeliculas.length} películas`);