var titulo = crearElementoTexto("h1", "Productos y Especificaciones");

adicionarElementoABody(titulo);

var table = crearElemento("table");

table.border = "1";
table.cellPadding = "10";
table.cellSpacing = "0";
table.width = "100%";

table.innerHTML = `
<tr>
<th>Producto</th>
<th>Imagen</th>
<th>Descripción</th>
<th>Características</th>
<th>Especificaciones</th>
</tr>

<tr>
<td><b>Smartphone X</b></td>

<td>
<img src="img/descarga (1).jpg">
</td>

<td>
El Smartphone X es un dispositivo de alta gama.
<ul>
<li>Procesador última generación</li>
<li>Pantalla OLED</li>
<li>Batería larga duración</li>
</ul>
</td>

<td>
<ol>
<li>Cámara 108 MP</li>
<li>Reconocimiento facial</li>
<li>Resistencia al agua</li>
</ol>
</td>

<td>
RAM 8 GB<br>
256 GB<br>
Android 11
</td>
</tr>

<tr>
<td><b>Laptop Pro</b></td>

<td>
<img src="img/descarga (2).jpg">
</td>

<td>
Laptop para profesionales.
<ul>
<li>Intel Core i7</li>
<li>16 GB RAM</li>
<li>SSD 512 GB</li>
</ul>
</td>

<td>
<ol>
<li>Pantalla 4K</li>
<li>Teclado iluminado</li>
<li>10 horas batería</li>
</ol>
</td>

<td>
SSD 512 GB<br>
1.5 Kg<br>
10 horas
</td>
</tr>

<tr>
<td><b>Tablet Z</b></td>

<td>
<img src="img/descarga.jpg">
</td>

<td>
Tablet ideal para entretenimiento.
<ul>
<li>10 pulgadas</li>
<li>4 GB RAM</li>
<li>64 GB memoria</li>
</ul>
</td>

<td>
<ol>
<li>Compatible stylus</li>
<li>12 horas batería</li>
<li>LTE</li>
</ol>
</td>

<td>
RAM 4 GB<br>
500 g<br>
LTE y WiFi
</td>
</tr>
`;

adicionarElementoABody(table);