// Muestra en consola el JSON de una API de JSONPlaceholder
const URL_API = 'https://jsonplaceholder.typicode.com/users';

// ------------------------------------------------------------
// Caso 1: método fetch (con promesas .then / .catch)
// ------------------------------------------------------------
function obtenerConFetch() {
    fetch(URL_API)
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error('Error HTTP: ' + respuesta.status);
            }
            return respuesta.json();
        })
        .then(datos => {
            console.log('=== Caso 1: fetch ===');
            console.log(datos);
        })
        .catch(error => console.error('Caso 1 (fetch) - error:', error));
}

// ------------------------------------------------------------
// Caso 2: async / await
// ------------------------------------------------------------
async function obtenerConAsyncAwait() {
    try {
        const respuesta = await fetch(URL_API);
        if (!respuesta.ok) {
            throw new Error('Error HTTP: ' + respuesta.status);
        }
        const datos = await respuesta.json();
        console.log('=== Caso 2: async / await ===');
        console.log(datos);
    } catch (error) {
        console.error('Caso 2 (async/await) - error:', error);
    }
}

// ------------------------------------------------------------
// Caso 3: callback clásico (XMLHttpRequest)
// ------------------------------------------------------------
function obtenerConCallback(url, callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.onload = function () {
        if (xhr.status >= 200 && xhr.status < 300) {
            callback(null, JSON.parse(xhr.responseText));
        } else {
            callback(new Error('Error HTTP: ' + xhr.status), null);
        }
    };
    xhr.onerror = function () {
        callback(new Error('Error de red'), null);
    };
    xhr.send();
}

function mostrarResultado(error, datos) {
    if (error) {
        console.error('Caso 3 (callback) - error:', error);
        return;
    }
    console.log('=== Caso 3: callback clásico ===');
    console.log(datos);
}

// ------------------------------------------------------------
// Ejecución
// Se puede ejecutar un solo caso con ?caso=1, ?caso=2 o ?caso=3
// (útil para hacer la captura de cada caso por separado).
// Sin parámetro se ejecutan los tres, uno detrás de otro.
// ------------------------------------------------------------
const caso = new URLSearchParams(window.location.search).get('caso');

if (caso === '1') {
    obtenerConFetch();
} else if (caso === '2') {
    obtenerConAsyncAwait();
} else if (caso === '3') {
    obtenerConCallback(URL_API, mostrarResultado);
} else {
    obtenerConFetch();
    obtenerConAsyncAwait();
    obtenerConCallback(URL_API, mostrarResultado);
}
