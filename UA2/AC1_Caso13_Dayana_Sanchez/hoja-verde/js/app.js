// app.js - Vivero Hoja Verde (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");

// ---------- Datos
const CLAVE_REGISTROS = "hoja-verde.registros";
const CLAVE_UBICACION = "hoja-verde.ubicacion";
let catalogo = []; // se llena con el JSON
let registros = []; // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

//R3-MUESTRA CATALOGO
// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "planta": return "Plantas"; … default: … }
  switch (categoria) {
    case "planta":
      return "Plantas";
    case "maceta":
      return "Macetas";
    case "abono":
      return "Abonos";
    default:
      return categoria; // Esto por si llega una categoría distinta ala que esta
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  // b) destacado = catalogo.find(…) con x.destacado
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  //    crear un <li> con: nombre · categoría · precio
  //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
  //    si es el destacado: classList.add("destacado") y prepend;
  //    si no, append
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  // e) resumen: "N disponibles · promedio ₡X"
  const elegidos =
    filtro.value === "todos"
      ? catalogo
      : catalogo.filter((x) => x.categoria === filtro.value); // Aqui filtra solo la categoría elegida por el usuario

  const destacado = catalogo.find((x) => x.destacado); // busca el producto más recomendado

  listaCatalogo.innerHTML = ""; // limpia antes de volver a dibujar

  for (const x of elegidos) {
    const li = document.createElement("li");
    let texto = `${x.nombre} · ${nombreCategoria(x.categoria)} · ${colones(x.precio)}`;

    if (!x.disponible) {
      li.classList.add("agotado"); // ayuda a tachar el elemento agotado
      texto += " (agotado)";
    }

    li.textContent = texto;

    if (x === destacado) {
      li.classList.add("destacado");
      listaCatalogo.prepend(li); // pone el destacado al inicio siendo primero
    } else {
      listaCatalogo.append(li); // acomoda los demas al final
    }
  }
  // Muestra resumen
  const disponibles = elegidos.filter((x) => x.disponible);
  const suma = disponibles.reduce((s, x) => s + x.precio, 0); // acumula los precios disponibles

  const promedio =
    disponibles.length > 0 ? Math.round(suma / disponibles.length) : 0; //esto  evita dividir entre 0

  resumenCatalogo.textContent = `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)
  selItem.innerHTML = "";
  const disponibles = catalogo.filter((x) => x.disponible); // unicamente pueden pedir lo disponible del momento

  for (const x of disponibles) {
    const op = document.createElement("option");
    op.value = x.codigo;
    op.textContent = `${x.nombre} (${colones(x.precio)})`;
    selItem.append(op);
  }
}

// ---------- 2. Formulario para registrar un pedido
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)
  const item = catalogo.find((x) => x.codigo === selItem.value); // recupera el objeto completo del producto

  return new Registro(
    cliente.value.trim(),
    item,
    cantidad.value,
    extra.checked,
  ); // el trim() sirve para quitar espacios sobrantes
}

//valida y muestra el total
function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()
  const nombreLimpio = cliente.value.trim();
  const nombreOk = nombreLimpio.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;

  cliente.classList.toggle("error", nombreLimpio.length > 0 && !nombreOk); // marca en rojo solo si ya empezó a escribir
  enviar.disabled = !(nombreOk && cantidadOk && selItem.value); // bloquea de inmediato el botón si falta algo válido

  const pedido = registroDelFormulario();
  const monto = pedido.item && cantidadOk ? pedido.total() : 0;
  estimado.textContent = `Total estimado: ${colones(monto)}`;
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro
cliente.addEventListener("input", revisarFormulario); // valida mientras escribe el nombre
cantidad.addEventListener("input", revisarFormulario); // actualiza el total al cambiar cantidad
selItem.addEventListener("change", revisarFormulario);
extra.addEventListener("change", revisarFormulario);
filtro.addEventListener("change", mostrarCatalogo);

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()
  listaRegistros.innerHTML = "";

  for (const r of registros) {
    const li = document.createElement("li");
    li.textContent = r.resumen(); // se usa el método de resumen()de la clase Registro
    listaRegistros.append(li);
  }
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros)); //Esto convierte el arreglo a texto JSON
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)
  const datosTexto = localStorage.getItem(CLAVE_REGISTROS);
  if (datosTexto === null) return; // sino hay nada guardado, no hace nada

  const guardados = JSON.parse(datosTexto);
  registros = guardados.map(
    (r) => new Registro(r.cliente, r.item, r.cantidad, r.extra, r.fecha), // restaura los metodos del registro
  );
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault(); // evita que la página se recargue al tratar de enviar
  const nuevo = registroDelFormulario();
  registros.push(nuevo);
  guardarRegistros();
  mostrarRegistros();
  formulario.reset(); //permite  limpiar los campos del formulario
  revisarFormulario(); // deja el botón deshabilitado de nuevo recalcula
});

// ---------- 4. Geolocalización
function mostrarUbicacion(u) {
  // "Ubicación guardada: lat, lng · fecha"
  textoUbicacion.textContent = `Ubicación guardada: ${u.lat}, ${u.lng} · ${u.fecha}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.
document.getElementById("ubicar").addEventListener("click", () => {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent = "Este navegador no soporta geolocalización.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const u = {
        lat: Number(pos.coords.latitude.toFixed(4)), // se integra 4 decimales
        lng: Number(pos.coords.longitude.toFixed(4)),
        fecha: new Date().toLocaleString("es-CR"), // su fecha y hora con formato de CR
      };

      localStorage.setItem(CLAVE_UBICACION, JSON.stringify(u));
      mostrarUbicacion(u);
    },
    (err) => {
      textoUbicacion.textContent = `No se pudo ubicar: ${err.message}`;
    },
  );
});

// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/plantas.json") → respuesta.json() →
//    catalogo = datos.plantas;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();
const ubicacionGuardada = localStorage.getItem(CLAVE_UBICACION);
if (ubicacionGuardada !== null) {
  mostrarUbicacion(JSON.parse(ubicacionGuardada)); // permite mostrar la ubicacion guardada al abrir
}

cargarRegistros();
mostrarRegistros();

fetch("data/plantas.json")
  .then((respuesta) => respuesta.json())
  .then((datos) => {
    catalogo = datos.plantas; // permite guardar el vector del JSON en catalogo
    mostrarCatalogo();
    llenarSelect();
    revisarFormulario();
  });
