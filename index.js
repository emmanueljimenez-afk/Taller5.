var titulo = crearElementoTexto("h1", "Menú Principal");

adicionarElementoABody(titulo);

var menu = crearElemento("div");

menu.className = "menu";

var link1 = crearElemento("a");

link1.href = "ejercicio1.html";
link1.textContent = "Página 1";

var link2 = crearElemento("a");

link2.href = "ejercicio2.html";
link2.textContent = "Página 2";

var link3 = crearElemento("a");

link3.href = "ejercicio3.html";
link3.textContent = "Página 3";

adicionarElementoAContenedor(link1, menu);

adicionarElementoAContenedor(link2, menu);

adicionarElementoAContenedor(link3, menu);

adicionarElementoABody(menu);