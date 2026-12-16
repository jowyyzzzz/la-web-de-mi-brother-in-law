// =========================================================
// Persianas Paco — JavaScript compartido por las 3 páginas
// =========================================================

// CAMBIA ESTO: número real con prefijo de país, sin espacios ni "+"
// (de momento es un número de ejemplo, pendiente de confirmar con Paco)
const TELEFONO = "34611222333";

// Rellena el teléfono en todos los enlaces que lo necesitan,
// así solo hay que cambiarlo en un sitio (la línea de arriba).
document.querySelectorAll("[data-tel]").forEach(enlace => {
  enlace.href = "tel:+" + TELEFONO;
});
document.querySelectorAll("[data-whatsapp]").forEach(enlace => {
  enlace.href = "https://wa.me/" + TELEFONO;
});
document.querySelectorAll("[data-tel-texto]").forEach(span => {
  // 34611222333 -> 611 22 23 33
  const numero = TELEFONO.replace(/^34/, "");
  span.textContent = numero.replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
});

// Año del pie de página
document.querySelectorAll(".anio").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// ---------- Portada: panel con la persiana regulable ----------
const panelSombra = document.getElementById("panel-sombra");
const controlSombra = document.getElementById("control-sombra");
if (panelSombra && controlSombra) {
  controlSombra.addEventListener("input", () => {
    panelSombra.style.height = controlSombra.value + "%";
  });
}

// ---------- Toldo que se despliega en la terraza ----------
const botonDesplegar = document.getElementById("boton-desplegar");
const vistaTerraza = document.getElementById("vista-terraza");
if (botonDesplegar && vistaTerraza) {
  botonDesplegar.addEventListener("click", () => {
    const desplegado = vistaTerraza.classList.toggle("desplegado");
    botonDesplegar.setAttribute("aria-pressed", desplegado);
    botonDesplegar.textContent = desplegado ? "Recoger el toldo" : "Desplegar el toldo";
  });
}

// ---------- Formulario de presupuesto ----------
const formulario = document.getElementById("form-presupuesto");
if (formulario) {
  const nombre = document.getElementById("nombre-cliente");
  const servicio = document.getElementById("tipo-servicio");
  const mensaje = document.getElementById("detalle-mensaje");

  // Si venimos de catalogo.html?servicio=Toldos, dejamos el servicio ya elegido
  const parametros = new URLSearchParams(location.search);
  const servicioElegido = parametros.get("servicio");
  if (servicioElegido) {
    const opcion = [...servicio.options].find(o => o.value === servicioElegido);
    if (opcion) servicio.value = servicioElegido;
  }
  const productoElegido = parametros.get("producto");
  if (productoElegido && !mensaje.value) {
    mensaje.value = "Me interesa: " + productoElegido + ". ";
  }

  // Muestra (o borra) el aviso de error debajo de un campo
  function marcarError(campo, texto) {
    const aviso = document.getElementById(campo.id + "-error");
    aviso.textContent = texto;
    campo.setAttribute("aria-invalid", texto ? "true" : "false");
  }

  formulario.addEventListener("submit", evento => {
    evento.preventDefault();

    const textoNombre = nombre.value.trim();
    const textoMensaje = mensaje.value.trim();

    marcarError(nombre, textoNombre ? "" : "Escribe tu nombre para que Paco sepa quién eres.");
    marcarError(mensaje, textoMensaje ? "" : "Cuéntanos qué necesitas: qué ventana, qué medida o qué se ha roto.");

    if (!textoNombre) { nombre.focus(); return; }
    if (!textoMensaje) { mensaje.focus(); return; }

    const texto =
      "Hola Paco, soy " + textoNombre + ".\n" +
      "Me interesa: " + servicio.value + ".\n" +
      textoMensaje;

    const url = "https://wa.me/" + TELEFONO + "?text=" + encodeURIComponent(texto);

    // Si el navegador bloquea la pestaña nueva, abrimos WhatsApp en la misma
    const ventana = window.open(url, "_blank");
    if (!ventana) location.href = url;
  });
}

// ---------- Catálogo: filtro por categoría ----------
const botonesFiltro = document.querySelectorAll(".filtro-categorias button");
botonesFiltro.forEach(boton => {
  boton.addEventListener("click", () => {
    const categoria = boton.dataset.categoria;

    botonesFiltro.forEach(b => b.setAttribute("aria-pressed", b === boton));

    document.querySelectorAll(".categoria-catalogo").forEach(seccion => {
      seccion.hidden = categoria !== "todos" && seccion.id !== categoria;
    });
  });
});
