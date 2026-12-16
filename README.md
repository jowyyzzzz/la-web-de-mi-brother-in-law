# La web de mi cuñado

Web de **Persianas Paco**: instalación y reparación de persianas, toldos y mosquiteras.

## Páginas

- `index.html`: portada, servicios, cómo trabajamos y formulario de presupuesto.
- `catalogo.html`: catálogo de productos, con filtro por tipo.
- `consejos.html`: consejos y artículos.

Las tres comparten `styles.css` y `script.js`.

## Antes de publicar

1. Cambia el número de teléfono en la primera línea de `script.js` (`TELEFONO`); de momento tiene un número de ejemplo (611 22 23 33). Se actualiza solo en toda la web.
2. Revisa con Paco el catálogo y confirma si cada producto está en stock o bajo pedido (`catalogo.html`).

## Cómo funciona el formulario

Al enviarlo se abre WhatsApp con el mensaje ya escrito (nombre, servicio y descripción).
Si falta el nombre o el mensaje, se muestra un aviso debajo del campo correspondiente.
