import { catalogo } from "./biblioteca.js";
//tras importar el catalogo creado en la biblioteca
//guardamos todo en las variables

//texot que utilizo para encontrar
const TEXTO_BUSQUEDA = "de";

const contenedor = document.getElementById("contenedor");
const indice = document.getElementById("indice");
const panelEstadisticas = document.getElementById("estadisticas");


let contadorSecciones = 0;

//creo la seccion y le pongo titulo saliendo un hijo de la seccion
//la funcion me lo pintara
function pintarSeccion(titulo, lista) {
  contadorSecciones++;

  const seccion = document.createElement("section");
  seccion.id = `seccion-${contadorSecciones}`;

  const h2 = document.createElement("h2");
  h2.textContent = titulo;
  seccion.appendChild(h2);

  //si no encunetra nada en la lista muestra su mensaje
  if (lista.length === 0) {
    const mensaje = document.createElement("p");
    mensaje.textContent = "No hay libros en esta sección";
    seccion.appendChild(mensaje);
    contenedor.appendChild(seccion);
    return seccion;
  }
 //por cada libro de la lista creo una tarjeta (article)
  //y segun este disponible o no le pongo una clase u otra
  //para que en el css cambie el color del borde
  
  for (const libro of lista) {
    const tarjeta = document.createElement("article");
    tarjeta.classList.add("tarjeta", libro.disponible ? "disponible" : "prestado");

    //con innerHTML y las comillas invertidas meto todos los datos del libro
    tarjeta.innerHTML = `
      <h3 class="tarjeta-titulo">${libro.titulo}</h3>
      <p class="tarjeta-autor">${libro.autor}</p>
      <p class="tarjeta-dato">Año: ${libro.anio}</p>
      <p class="tarjeta-dato">Páginas: ${libro.paginas}</p>
      <p class="tarjeta-dato">Género: ${libro.genero}</p>
      <p class="tarjeta-dato">Estado: ${libro.disponible ? "Disponible" : "Prestado"}</p>
    `;

//si el libro esta prestado le añado una etiqueta en la esquina
    if (!libro.disponible) {
      const etiqueta = document.createElement("span");
      etiqueta.classList.add("etiqueta");
      etiqueta.textContent = "Prestado";
      tarjeta.appendChild(etiqueta);
    }
   //meto la tarjeta
    seccion.appendChild(tarjeta);
  }
  //meto la seccion ya hecha
  contenedor.appendChild(seccion);
  return seccion;
}

//muestro los libros por su titulo
//muestro el primero que salga
function buscarLibro(titulo) {
  return catalogo.buscar(titulo)[0];
}

//muestro todo el catalogo con el css y html como tabla

console.table(catalogo.listar());
console.log("--- Simulacion de prestamos ---");


console.log("Prestar Don Quijote:", buscarLibro("Don Quijote").prestar());
console.log("Prestar Niebla:", buscarLibro("Niebla").prestar());
console.log("Prestar El Aleph:", buscarLibro("El Aleph").prestar());

console.log("Devolver Cronica de una muerte anunciada:", buscarLibro("Cronica de una muerte anunciada").devolver());

console.log("Prestar La vida es sueño (ya prestado):", buscarLibro("La vida es sueño").prestar());

pintarSeccion("Catalogo completo", catalogo.ordenarPor("titulo", true));

pintarSeccion("Libros disponibles", catalogo.filtrarPorDisponibilidad(true));
pintarSeccion("Libros prestados", catalogo.filtrarPorDisponibilidad(false));

   //saco los generos sin repetir
for (const genero of catalogo.generos()) {
  pintarSeccion(`Genero: ${genero}`, catalogo.filtrarPorGenero(genero));
}

pintarSeccion("Los 5 libros mas antiguos", catalogo.ordenarPor("anio", true).slice(0, 5));

//lo mismo por disponibilidad mostrando las paginas ordenadas
const novelasDisponibles = catalogo
  .filtrarPorGenero("novela") 
  .filter((libro) => libro.disponible) 
  .sort((a, b) => a.paginas - b.paginas);

pintarSeccion("Novelas disponibles ordenadas por paginas", novelasDisponibles);

pintarSeccion(`Resultados de la busqueda «${TEXTO_BUSQUEDA}»`, catalogo.buscar(TEXTO_BUSQUEDA));

//con el menu recorro las secciones  y creo un enlace con su id
//y con el h2
function pintarIndice() {
  const secciones = contenedor.querySelectorAll("section");

  for (const seccion of secciones) {
    const enlace = document.createElement("a");
    enlace.href = `#${seccion.id}`;
    enlace.textContent = seccion.querySelector("h2").textContent;
    enlace.classList.add("enlace-indice");
    indice.appendChild(enlace);
  }
}
//pinto el panel de estadisticas con los datos que devuelve el catalogo
function pintarEstadisticas() {
  const stats = catalogo.estadisticas();

  panelEstadisticas.classList.add("panel");

  const titulo = document.createElement("h2");
  titulo.textContent = "Estadisticas";
  panelEstadisticas.appendChild(titulo);

  const lista = document.createElement("ul");

  //un array con todo
  const datos = [
    ["Total de libros", stats.total],
    ["Disponibles", stats.disponibles],
    ["Prestados", stats.prestados],
    ["Media de páginas", stats.mediaPaginas],
    ["Libro más antiguo", stats.masAntiguo.resumen()],
  ];

  //por cada una creo una y la meto en la list
  for (const [texto, valor] of datos) {
    const li = document.createElement("li");
    li.textContent = `${texto}: ${valor}`;
    lista.appendChild(li);
  }
  //con el map saco los generos y los libros que hay en esos
  for (const [genero, cantidad] of stats.porGenero) {
    const li = document.createElement("li");
    li.textContent = `Libros de ${genero}: ${cantidad}`;
    lista.appendChild(li);
  }

  panelEstadisticas.appendChild(lista);
}
 //como necesito que las secciones ya esten las llamo al final
pintarIndice();
pintarEstadisticas();