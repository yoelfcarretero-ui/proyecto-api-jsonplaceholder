# Proyecto API JSONPlaceholder

Página HTML que carga `js/app.js`, que muestra en consola el JSON de https://jsonplaceholder.typicode.com/users de tres formas:

1. `fetch` con `.then()` — `index.html?caso=1`
2. `async / await` — `index.html?caso=2`
3. Callback clásico (`XMLHttpRequest`) — `index.html?caso=3`

Sin parámetro se ejecutan los tres. Abrir con Live Server en VS Code y mirar la consola (F12).
