var titulo = crearElementoTexto("h1", "Horario del Evento (3 Días)");

adicionarElementoABody(titulo);

var table = crearElemento("table");

table.border = "1";
table.cellPadding = "10";
table.cellSpacing = "0";
table.width = "100%";

var encabezado = `
<tr>
<th>Día</th>
<th>8:00 - 9:00</th>
<th>9:00 - 10:00</th>
<th>10:00 - 11:00</th>
<th>11:00 - 12:00</th>
<th>12:00 - 13:00</th>
<th>13:00 - 14:00</th>
<th>14:00 - 15:00</th>
</tr>
`;

var contenido = `
<tr>
<td><b>Lunes</b></td>
<td>Sesión de Apertura</td>
<td>Descanso</td>
<td>Charla Técnica A</td>
<td>Almuerzo</td>
<td>Taller Práctico</td>
<td>Networking</td>
<td>Mesa Redonda</td>
</tr>

<tr>
<td><b>Martes</b></td>
<td>Registro</td>
<td>Keynote</td>
<td>Networking</td>
<td>Charla Técnica D</td>
<td>Exhibición</td>
<td>Charla Técnica E</td>
<td>Conferencia</td>
</tr>

<tr>
<td><b>Miércoles</b></td>
<td>Desayuno de Negocios</td>
<td>Panel de Discusión</td>
<td>Charla Técnica F</td>
<td>Taller Final</td>
<td>Almuerzo</td>
<td>Networking</td>
<td>Entrega de Premios</td>
</tr>
`;

table.innerHTML = encabezado + contenido;

adicionarElementoABody(table);