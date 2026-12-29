# Paseo de Año Nuevo 2027

Página interactiva y folleto del paseo a Cabañas Rayen, Pitril, del 31 de diciembre de 2026 al 2 de enero de 2027.

- `index.html`: la página completa en un solo archivo. Se abre con doble clic y funciona sin internet; solo los enlaces a Google Maps necesitan conexión.
- En línea: https://roqp0000-prog.github.io/paseo-ano-nuevo-2027/
- `Paseo Año Nuevo.pdf`: el folleto para mandar por mensaje.

## Cambiar algo

Los textos, los lugares y la lista están en `fuente/datos.js`. Después de editarlo:

```
python3 construir.py   # rehace index.html
python3 folleto.py     # rehace el PDF (necesita Playwright y Chrome)
```

En la página, las flechas del teclado cambian de lámina, `O` abre el índice y `N` cambia entre día y noche. 

## Las marcas

- «Para cada uno» se guarda en cada teléfono.
- «De la casa» muestra quién lleva cada cosa. Los nombres viven en una base de Firebase (Realtime Database); su dirección va en `BASE`, dentro de `fuente/datos.js`. Las reglas de la base están en `reglas-firebase.json`: solo aceptan un nombre corto por cosa y nadie puede pisar lo que otro ya tomó.

Mapa: costa y frontera de Natural Earth; caminos de OpenStreetMap.
