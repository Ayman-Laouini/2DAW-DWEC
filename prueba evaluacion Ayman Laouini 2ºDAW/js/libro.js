
//clase libro que representa los que hay en la biblioteca
export class Libro {
//constructos con cada atributo,indicando que empieza en true el libro
 constructor(titulo, autor, anio, paginas, genero, disponible = true) {
    this.titulo = titulo;
    this.autor = autor;
    this.anio = anio;
    this.paginas = paginas;
    this.genero = genero;
    this.disponible = disponible;
  }
   //realiza el prestamo con dos condicionales para devolver true o false
   prestar() {
   
    if (!this.disponible) {
      return false;
    }

    this.disponible = false;
    return true;
  }

  //cambia el estado del libro a false devolivendo el libro
    devolver() {
    if (this.disponible) {
      return false;
    }

    this.disponible = true;
    return true;
  }
  //utilizamos lo pedido en el enunciado para devolver la antiguedad
   antiguedad() {
    const anioActual = new Date().getFullYear();
    return anioActual - this.anio;
  }
  //devuelve en formato de texto el titulo,el autor y el año
   resumen() {
    return `${this.titulo} — ${this.autor} (${this.anio})`;
  }


}