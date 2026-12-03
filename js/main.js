// ===== CAMBIO DE IDIOMA =====
// Usa TRADUCCIONES, que está definido en i18n.js (se carga justo antes).
// El español NO está en el diccionario: se lee del HTML al cargar la página.

// Nombre con el que guardamos el idioma en el navegador
const CLAVE_IDIOMA = 'idioma';

// Lee el idioma guardado (try/catch: en modo privado localStorage puede fallar)
function leerIdiomaGuardado() {
    try {
        return localStorage.getItem(CLAVE_IDIOMA);
    } catch {
        return null;
    }
}

// Guarda el idioma elegido
function guardarIdioma(idioma) {
    try {
        localStorage.setItem(CLAVE_IDIOMA, idioma);
    } catch {
        // Si no se puede guardar, funciona igual hasta recargar
    }
}

// Lee los textos en español tal como están escritos en el HTML.
// Se ejecuta UNA vez al cargar, antes de traducir nada, así guarda los originales.
function leerTextosDelHtml() {
    const textos = {};

    // Título de la pestaña y descripción para Google
    textos['meta.titulo'] = document.title;
    const descripcion = document.querySelector('meta[name="description"]');
    if (descripcion) {
        textos['meta.descripcion'] = descripcion.getAttribute('content');
    }

    // Textos visibles. replace(/\s+/g, ' '): junta espacios y saltos de línea
    // del código en un solo espacio. trim(): quita espacios al principio y al final.
    document.querySelectorAll('[data-i18n]').forEach((elemento) => {
        textos[elemento.dataset.i18n] = elemento.textContent.replace(/\s+/g, ' ').trim();
    });

    // Textos para lectores de pantalla (aria-label)
    document.querySelectorAll('[data-i18n-aria]').forEach((elemento) => {
        textos[elemento.dataset.i18nAria] = elemento.getAttribute('aria-label');
    });

    return textos;
}

// Decide con qué idioma arrancar:
// 1) el que eligió el visitante antes (si existe en TRADUCCIONES)
// 2) si no, el del navegador: navigator.language da algo como "es-AR" o "en-US"
function idiomaInicial() {
    const guardado = leerIdiomaGuardado();
    if (guardado && TRADUCCIONES[guardado]) {
        return guardado;
    }
    return navigator.language.startsWith('en') ? 'en' : 'es';
}

// Reemplaza todos los textos de la página por los del idioma elegido
function aplicarIdioma(idioma) {
    const textos = TRADUCCIONES[idioma];

    // lang en <html>: lo usan Google y los lectores de pantalla
    document.documentElement.lang = idioma;

    // Título de la pestaña y descripción para Google
    document.title = textos['meta.titulo'];
    const descripcion = document.querySelector('meta[name="description"]');
    if (descripcion) {
        descripcion.setAttribute('content', textos['meta.descripcion']);
    }

    // Textos visibles: cada elemento con data-i18n="clave"
    // querySelectorAll devuelve todos; forEach recorre uno por uno.
    document.querySelectorAll('[data-i18n]').forEach((elemento) => {
        const texto = textos[elemento.dataset.i18n];
        if (texto) {
            // textContent (y NUNCA innerHTML): inserta el texto como texto,
            // así nada de lo que haya en el diccionario se ejecuta como código.
            elemento.textContent = texto;
        } else {
            // Ayuda para vos: avisa en la consola si falta una clave
            console.warn('Falta traducción:', elemento.dataset.i18n);
        }
    });

    // Textos para lectores de pantalla: elementos con data-i18n-aria="clave"
    document.querySelectorAll('[data-i18n-aria]').forEach((elemento) => {
        const texto = textos[elemento.dataset.i18nAria];
        if (texto) {
            elemento.setAttribute('aria-label', texto);
        }
    });
}

// ----- Arranque -----
// Este archivo está al final del <body>: el HTML ya existe cuando corre.

// 1) Completa el español con lo que está escrito en el HTML.
//    ...TRADUCCIONES.es: copia lo que ya había (los textos del botón de tema).
//    ...leerTextosDelHtml(): agrega todos los textos del HTML.
TRADUCCIONES.es = { ...TRADUCCIONES.es, ...leerTextosDelHtml() };

// 2) Aplica el idioma inicial
let idiomaActual = idiomaInicial();
aplicarIdioma(idiomaActual);

const botonIdioma = document.getElementById('btn-idioma');
if (botonIdioma) {
    botonIdioma.addEventListener('click', () => {
        // Alterna entre los dos idiomas
        idiomaActual = idiomaActual === 'es' ? 'en' : 'es';
        aplicarIdioma(idiomaActual);
        guardarIdioma(idiomaActual);
    });
}