# Proyecto Biblioteca (DEC + DIW) Ayman Laouini 2ºDAW

Pagina que muestra el catalogo de una biblioteca dividido en varias secciones: catalogo completo, libros disponibles, libros prestados, una seccion por cada genero, los 5 libros mas antiguos, una vista combinada de novelas disponibles ordenadas por paginas y los resultados de una busqueda. Arriba tiene un indice con enlaces a cada seccion y un panel de estadisticas. Todo el contenido lo genera JavaScript al cargar la pagina y utilizo solo HTML, CSS y JS sin librerias externas.

## Capturas

![Aplicacion](capturas/aplicacion.png)

![Consola con console.table y simulacion de prestamos](capturas/consola.png)

![Validador del W3C sin errores](capturas/W3.png)

## Arquitectura

Todo se ejecuta en el cliente, directamente en el navegador: las clases `Libro` y `Biblioteca`, los filtros, la simulacion de prestamos y la creacion del DOM. Los datos no se guardan en ningun sitio, asi que al recargar la pagina se vuelve a crear el catalogo desde el codigo y se repite la simulacion de prestamos. Para que los prestamos se guardaran haria falta conectar la aplicacion a un servidor con una base de datos mediante peticiones HTTP.

Utilizo JavaScript porque es el lenguaje que interpretan los navegadores sin instalar nada y me permite manejar el DOM para crear las secciones, las tarjetas, el indice y las estadisticas. Como alternativas en el cliente existen TypeScript (que se convierte a JavaScript), WebAssembly o frameworks como React, Angular o Vue.

Al trabajar con modulos (`import` y `export`) cada archivo tiene su propio ambito y solo se puede usar lo que se exporta. Por eso no puedo usar `catalogo` desde la consola del navegador, salvo que lo asigne a `window`. Ademas los modulos tienen que cargarse por HTTP por seguridad (CORS), asi que si abro el HTML con doble clic (`file://`) no cargan los scripts y tengo que utilizar un servidor local como Live Server.

Que JavaScript sea interpretado me ayuda porque no hay que compilar: guardo, recargo el navegador y pruebo. Como inconvenientes, los errores de tipos o de variables no se ven hasta que se ejecuta el codigo, va mas lento que un lenguaje compilado y el codigo se puede ver desde el navegador.

Para programar he utilizado Visual Studio Code con la extension Live Server, y para probar y depurar Google Chrome con la consola y la pestaña Sources de las DevTools. El proyecto lo he subido a GitHub y el HTML lo he comprobado con el validador del W3C.

## Decisiones

Para la vista **"Novelas disponibles ordenadas por paginas"** empleo que los metodos de `Biblioteca` devuelven arrays normales, asi que puedo encadenar metodos sobre el resultado. Primero utilizo `filtrarPorGenero("novela")`, despues `.filter((libro) => libro.disponible)` para quedarme solo con las que no estan prestadas (como *La sombra del viento*, porque en la simulacion se prestan *Don Quijote* y *Niebla*) y por ultimo `.sort((a, b) => a.paginas - b.paginas)` para ordenarlas por paginas.

En `ordenarPor(campo, ascendente)` hago primero una copia con `[...this.#libros]`, porque `sort()` modifica el array con el que trabaja y asi el original se mantiene. Si el campo es `titulo` o `autor` comparo con `localeCompare()` y si es `anio` o `paginas` utilizo la resta de los dos valores. Cuando `ascendente` es `false` le doy la vuelta al resultado con `.reverse()`. El array `#libros` es privado para que nadie lo pueda modificar desde fuera.

En `cargarDesdeTexto(texto)` el texto llega todo junto, asi que lo separo por lineas con `split(/\r?\n/)` para que funcione en Windows y en Unix, y salto las lineas vacias. Cada linea la separo por `;` con `split(";")` y limpio los espacios con `.trim()`; si no tiene 6 campos, la salto. Despues paso `anio` y `paginas` a numero con `Number()` y convierto la disponibilidad a booleano con `disponible.toLowerCase() === "si"`, de modo que cualquier otro valor se queda en `false`.