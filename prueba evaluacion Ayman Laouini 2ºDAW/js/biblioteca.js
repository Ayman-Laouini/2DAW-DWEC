
import { Libro } from "./libro.js";

//clase biblioteca donde se guardaran los libros
export class Biblioteca {
   //array de libros vacio
  #libros = [];

  //se devuele una copia del array asi el original se mantiene
  listar() {
   return [...this.#libros];
  }
   
  //empleo polimorfismo para comprobar que llega un libro
  //y con el push lo meto en el array
  agregar(libro) {
    if (!(libro instanceof Libro)) {
      return false;
         }
    this.#libros.push(libro);
    return true;
  }

  //
  cargarDesdeTexto(texto) {

    //utilizo split para separar las lineas de texto y quitar
    //los espacios sobrantes
    let cantidad = 0;
    const lineas = texto.split(/\r?\n/);

    for (const linea of lineas) {
      if (linea.trim() === "") {
        continue;
      }

      const campos = linea.split(";").map((campo) => campo.trim());
    //por obligacion para continuar tiene que tener 6 lineas sino la salta
      if (campos.length !== 6) {
        continue;
      }
      //ya tras esto cargo el libro
      const [titulo, autor, anio, paginas, genero, disponible] = campos;

      const libro = new Libro(
        titulo,
        autor,
        Number(anio),
        Number(paginas),
        genero,
        disponible.toLowerCase() === "si"
      );
       //lo añade el libro y le suma a la catidad añadida
      if (this.agregar(libro)) {
        cantidad++;
      }
    }
    return cantidad;
  }

  buscar(texto) {

    //primero le indicamos que lo haga todo minusculas
    //para falicitar todo,creando el array vacio
    const busqueda = texto.toLowerCase(); 
    const resultado = [];

    //realiza una comprobacion de los libros con includes
    //y si lo encuentra te lo devuelve
    for (const libro of this.#libros) {
      const enTitulo = libro.titulo.toLowerCase().includes(busqueda);
      const enAutor = libro.autor.toLowerCase().includes(busqueda);

      if (enTitulo || enAutor) {
        resultado.push(libro);
      }
    }

    return resultado;
    }
    
  filtrarPorGenero(genero) {

    //utilizo en formato flecha para devolver en minusculas
    //con el filter para encontrar el genero y asi mostrar
    //solo esos de mismo genero
    const generoEncontrado = genero.toLowerCase();
    return this.#libros.filter((libro) => libro.genero.toLowerCase() === generoEncontrado);

     }

  filtrarPorDisponibilidad(disponible) {

    //lo mismo que con genero pero con disponible
    return this.#libros.filter((libro) => libro.disponible === disponible);
       }
   
  ordenarPor(campo, ascendente) {

    //copio el array y con el local compare comparo cada una
    //si es titulo y el autor
    //en el caso de numeros utilizo la resta de estos
    //con el reverso en caso de que no sea ascendente
    const copia = [...this.#libros];

    if (campo === "titulo" || campo === "autor") {
      copia.sort((a, b) => a[campo].localeCompare(b[campo]));
    } else {
      copia.sort((a, b) => a[campo] - b[campo]);
    }
    if (!ascendente) {
      copia.reverse();
    }
    return copia;
    }
  //
  generos() {
    //utilizo map para sacar cada genero
    //y el new set para sacar los repetidos
    const generoCompleto = this.#libros.map((libro) => libro.genero);
    return [...new Set(generoCompleto)];
      }

  estadisticas() {
    
    //recorro el array de libros por genero con map
    const total = this.#libros.length;
    let disponibles = 0;
    let sumaPaginas = 0;
    let mediaDePaginas = 0;
    const porGenero = new Map();
      //suma los disponibles
      //y despues con esta hace la media
    for (const libro of this.#libros) {
      if (libro.disponible) {
        disponibles++;
      }

      sumaPaginas += libro.paginas;

      const actual = porGenero.get(libro.genero) || 0;
      porGenero.set(libro.genero, actual + 1);
    }

    if (total > 0) {
      mediaDePaginas = Math.round(sumaPaginas / total);
    }
    //uso el reduce para econtrar el año mas menor
    const masAntiguo = this.#libros.reduce(
      (antiguo, libro) => (antiguo === null || libro.anio < antiguo.anio ? libro : antiguo),
      null
    );

    return {
      total: total,
      disponibles: disponibles,
      prestados: total - disponibles,
      mediaDePaginas: mediaDePaginas,
      masAntiguo: masAntiguo,
      porGenero: porGenero,
    };
  }
}

  //creo el catalogo con los libros con los que comenzaremos
  //y con el metodo cargar desde texto añado unos mas
  export const catalogo = new Biblioteca();

catalogo.agregar(new Libro("La vida es sueño", "Pedro Calderon de la Barca", 1635, 160, "teatro", false));
catalogo.agregar(new Libro("Don Quijote de la Mancha", "Miguel de Cervantes", 1605, 1250, "novela"));
catalogo.agregar(new Libro("Rimas y leyendas", "Gustavo Adolfo Becquer", 1871, 220, "poesia"));
catalogo.agregar(new Libro("Niebla", "Miguel de Unamuno", 1914, 280, "novela"));
catalogo.agregar(new Libro("Platero y yo", "Juan Ramon Jimenez", 1914, 150, "poesia", false));
catalogo.agregar(new Libro("La casa de Bernarda Alba", "Federico Garcia Lorca", 1945, 120, "teatro"));
catalogo.agregar(new Libro("El Aleph", "Jorge Luis Borges", 1949, 180, "cuento"));
catalogo.agregar(new Libro("Cronica de una muerte anunciada", "Gabriel Garcia Marquez", 1981, 120, "novela", false));

catalogo.cargarDesdeTexto(
 `Campos de Castilla;Antonio Machado;1912;200;poesia;no
  La rebelion de las masas;Jose Ortega y Gasset;1930;300;ensayo;si
  Historias de cronopios y de famas;Julio Cortazar;1962;140;cuento;no
  La sombra del viento;Carlos Ruiz Zafon;2001;576;novela;si`
);