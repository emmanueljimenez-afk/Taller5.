var menu = crearElemento("div");
menu.className = "menu";

var opcion1 = crearElemento("a");
opcion1.href = "#";
opcion1.textContent = "Opción 1";

var opcion2 = crearElemento("a");
opcion2.href = "#";
opcion2.textContent = "Opción 2";

var opcion3 = crearElemento("a");
opcion3.href = "#";
opcion3.textContent = "Opción 3";

var opcion4 = crearElemento("a");
opcion4.href = "#";
opcion4.textContent = "Opción 4";

adicionarElementoAContenedor(opcion1, menu);
adicionarElementoAContenedor(opcion2, menu);
adicionarElementoAContenedor(opcion3, menu);
adicionarElementoAContenedor(opcion4, menu);

adicionarElementoABody(menu);

var contenedor = crearElemento("div");
contenedor.className = "cards";

var card1 = crearElemento("div");
card1.className = "card";

var img1 = crearElementoImagen("img/descarga11.png", "imagen 1");

var texto1 = crearElementoTexto(
  "p",
  "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
);

adicionarElementoAContenedor(img1, card1);
adicionarElementoAContenedor(texto1, card1);

var card2 = crearElemento("div");
card2.className = "card";

var img2 = crearElementoImagen("img/descarga (3)44.jpg", "imagen 2");

var texto2 = crearElementoTexto(
  "p",
  "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
);

adicionarElementoAContenedor(img2, card2);
adicionarElementoAContenedor(texto2, card2);

var card3 = crearElemento("div");
card3.className = "card";

var img3 = crearElementoImagen("img/descarga (3)3.jpg", "imagen 3");

var texto3 = crearElementoTexto(
  "p",
  "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
);

adicionarElementoAContenedor(img3, card3);
adicionarElementoAContenedor(texto3, card3);
adicionarElementoAContenedor(card1, contenedor);
adicionarElementoAContenedor(card2, contenedor);
adicionarElementoAContenedor(card3, contenedor);

adicionarElementoABody(contenedor);