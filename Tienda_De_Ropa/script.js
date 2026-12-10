let product_id = 0;
let array_productos = [];
const form_manual = document.querySelector('#formulario_productos');
const form_import_json = document.querySelector('#form_importar');

class Product {
    constructor(nombre, precio, ruta_imagen="static/img/products/no_image.jpg") {
        this.id = ++product_id;
        this.nombre = nombre;
        this.precio = precio.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' });
        this.ruta_imagen = ruta_imagen;
    }
}

function crear_tarjeta(producto) {
	//crear columna tarjeta
	const card_col = document.createElement('div');
	card_col.classList.add("col-12", "col-md-6", "col-lg-4");

	//crear tarjeta
	const card = document.createElement('div');
	card.classList.add("card");

	//crear imagen
	const imagen = document.createElement('img');
	imagen.classList.add("card-img-top");
	imagen.src = producto.ruta_imagen;

	//crear body card
	const card_body = document.createElement('div');
	card_body.classList.add("card-body");

	//crear h5
	const name_card = document.createElement('h5');
    name_card.classList.add("card-title");
	name_card.textContent = producto.nombre;

	//crear precio
	const precio = document.createElement('p');
	precio.classList.add("card-text");
	precio.textContent = producto.precio;

	//crear boton
	const boton = document.createElement('a');
	boton.classList.add("btn", "btn-primary");
	boton.textContent = "Comprar";
    boton.href = "#";

	card_body.append(name_card, precio, boton);
	card.append(imagen, card_body);
	card_col.append(card)

	return(card_col);
}

//las rutas con las imagenes
const abrigo = "static/img/products/abrigo mujer.jpg";
const cazadora = "static/img/products/abrigo mujer 2.avif";
const camiseta = "static/img/products/camiseta.jpg";
const pantalon = "static/img/products/pantalones baggie.webp";
const zapatillas = "static/img/products/zapatillas de correr.jpg";

//los 15 productos
array_productos = [
    new Product("Abrigo rojo", 39.99, abrigo),
    new Product("Abrigo largo", 49.99, abrigo),
    new Product("Abrigo invierno", 59.99, abrigo),
    new Product("Cazadora acolchada", 45.99, cazadora),
    new Product("Cazadora corta", 35.99, cazadora),
    new Product("Cazadora mujer", 42.99, cazadora),
    new Product("Camiseta estampada", 15.99, camiseta),
    new Product("Camiseta básica", 9.99, camiseta),
    new Product("Camiseta algodón", 12.99, camiseta),
    new Product("Pantalón baggy", 29.99, pantalon),
    new Product("Pantalón ancho", 32.99, pantalon),
    new Product("Pantalón negro", 25.99, pantalon),
    new Product("Zapatillas running", 59.99, zapatillas),
    new Product("Zapatillas deporte", 49.99, zapatillas),
    new Product("Zapatillas blancas", 55.99, zapatillas)
];


const row_products = document.querySelector("#lista_productos .row");

for (product of array_productos) {
    //lo he añadido para que todas las imagenes sean igual y no utilize las anteriores
    product.ruta_imagen = "static/img/products/pantalones baggie escalado.webp";
    const new_card = crear_tarjeta(product);
    row_products.append(new_card);
}

function anadir_producto(nombre, precio, imagen) {
	let product;
	//si la imagen esta vacia, llamo al constructor sin ella
	if (imagen === "") {
		product = new Product(nombre, precio);
	}
	else {
		product = new Product(nombre, precio, imagen);
	}

	//añado producto al array (obviable)
	array_productos.push(product);

	//creo el HTML de la tarjeta
	const new_tarjeta = crear_tarjeta(product);
	//obtengo el row de cols de tarjetas
	const row_products = document.querySelector("#row_productos");
	//añado el HTML de la tarjeta que he creado al row de tarjetas
	row_products.append(new_tarjeta);
}

form_manual.addEventListener('submit', (event) => {
	event.preventDefault(); // evitar refrescar la web

	//oobtengo los valores del form 
	const nombre = form_manual.querySelector('#input_nombre').value.trim();
	const precio = Number(form_manual.querySelector('#input_precio').value.trim());
	const imagen = form_manual.querySelector('#input_imagen').value.trim();
	
	anadir_producto(nombre, precio, imagen);
	form_manual.reset();
})

form_import_json.addEventListener('submit', async (event) => {
	event.preventDefault(); // evitar refrescar la web
	const input_file = form_import_json.querySelector('#input_importar').files[0];
	const content = await input_file.text(); //el contenido en string del json
	const content_json = JSON.parse(content)
	console.log(content_json);
	content_json.forEach(producto => { //aqui se han perdido
		anadir_producto(producto.nombre, producto.precio, producto.imagen);
	})
	form_import_json.reset();
})