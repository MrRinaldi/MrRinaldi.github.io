// ===== MODO OSCURO / CLARO =====
// Este archivo se carga en el <head>, ANTES de que se dibuje la página,
// para aplicar el tema sin que se vea un destello blanco.

// Nombre con el que guardamos la preferencia en el navegador
const CLAVE_TEMA = 'tema';

// Lee el tema guardado en localStorage (memoria del navegador que
// persiste aunque cierres la pestaña).
// try/catch: en algunos modos privados localStorage da error;
// si falla, seguimos sin tema guardado en vez de romper la página.
function leerTemaGuardado() {
    try {
        return localStorage.getItem(CLAVE_TEMA);
    } catch {
        return null;
    }
}

// Guarda el tema elegido. Mismo try/catch por la misma razón.
function guardarTema(tema) {
    try {
        localStorage.setItem(CLAVE_TEMA, tema);
    } catch {
        // Si no se puede guardar, el tema funciona igual hasta recargar
    }
}

// Decide con qué tema arrancar:
// 1) el que eligió el visitante antes (si existe y es válido)
// 2) si no, el del sistema operativo (prefers-color-scheme)
function temaInicial() {
    const guardado = leerTemaGuardado();
    if (guardado === 'light' || guardado === 'dark') {
        return guardado;
    }
    // matchMedia pregunta al navegador si el sistema está en modo oscuro
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Aplica el tema: pone data-bs-theme="light" o "dark" en <html>.
// Bootstrap 5.3 cambia todos sus colores con este atributo.
function aplicarTema(tema) {
    document.documentElement.setAttribute('data-bs-theme', tema);
}

// ----- 1) Se ejecuta YA, antes de dibujar la página -----
aplicarTema(temaInicial());

// ----- 2) Cuando el HTML terminó de cargar, conectamos el botón -----
// DOMContentLoaded: evento que avisa que todo el HTML ya está leído.
// Hace falta porque este script corre en el <head>, cuando el botón
// todavía no existe.
document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('btn-tema');
    // Regla de la arquitectura: no dar por hecho que el elemento existe
    if (!boton) return;

    const icono = boton.querySelector('i');

    // Cambia el ícono y el aria-label según el tema actual.
    // En modo oscuro muestra un sol ("pasar a claro") y viceversa.
    function actualizarBoton(tema) {
        const oscuro = tema === 'dark';
        icono.className = oscuro ? 'bi bi-sun' : 'bi bi-moon-stars';

        // Clave del texto para lectores de pantalla según el tema.
        // La guardamos en data-i18n-aria: así main.js la traduce
        // también cuando se cambia el idioma.
        const clave = oscuro ? 'tema.aClaro' : 'tema.aOscuro';
        boton.dataset.i18nAria = clave;

        // Pone el texto en el idioma actual de la página.
        // typeof ... !== 'undefined': comprueba que i18n.js se cargó.
        const idioma = document.documentElement.lang;
        if (typeof TRADUCCIONES !== 'undefined' && TRADUCCIONES[idioma]) {
            boton.setAttribute('aria-label', TRADUCCIONES[idioma][clave]);
        }
    }

    // Al cargar, el botón tiene que coincidir con el tema aplicado
    actualizarBoton(document.documentElement.getAttribute('data-bs-theme'));

    // ----- 3) Al hacer clic: invertir, aplicar, guardar, actualizar -----
    boton.addEventListener('click', () => {
        const actual = document.documentElement.getAttribute('data-bs-theme');
        const nuevo = actual === 'dark' ? 'light' : 'dark';
        aplicarTema(nuevo);
        guardarTema(nuevo);
        actualizarBoton(nuevo);
    });
});