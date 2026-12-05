// ===== TEXTOS DE LA PÁGINA EN CADA IDIOMA =====
// Cada clave coincide con un atributo data-i18n (o data-i18n-aria) del HTML.
// El ESPAÑOL se escribe solo en el HTML. Acá se escribe el INGLÉS.
// Para cambiar un texto en inglés: Ctrl+Shift+F, buscá la clave y editá su línea.
// Para sumar otro idioma: copiá el bloque "en" y traducilo.

const TRADUCCIONES = {
    // Español: los textos se toman directamente del HTML (main.js los lee al cargar).
    // Acá van SOLO los que no están escritos en el HTML porque los crea JavaScript.
    es: {
        'tema.aOscuro': 'Cambiar a modo oscuro',
        'tema.aClaro': 'Cambiar a modo claro'
    },

    // Inglés: una línea por cada data-i18n / data-i18n-aria del HTML.
    en: {
        'meta.titulo': 'Santiago Rinaldi | Portfolio',
        'meta.descripcion': "Santiago Rinaldi's portfolio: about me, projects and contact.",

        'nav.inicio': 'Home',
        'nav.sobreMi': 'About me',
        'nav.proyectos': 'Projects',
        'nav.contacto': 'Contact',
        'aria.menu': 'Open menu',
        'tema.aOscuro': 'Switch to dark mode',
        'tema.aClaro': 'Switch to light mode',
        'idioma.boton': 'ES',
        'idioma.aria': 'ES: switch language to Spanish',

        'inicio.rol': 'Web developer',
        'inicio.frase': 'I build simple, fast and accessible websites.',
        'inicio.boton': 'See projects',

        'sobreMi.titulo': 'About me',
        'sobreMi.texto1': "I'm Santiago, a web development student in Argentina. I enjoy building clear, fast and easy-to-use websites.",
        'sobreMi.texto2': "I'm currently learning HTML, CSS, JavaScript and Git by building my own projects.",
        'sobreMi.estudiosTitulo': 'Education',
        'sobreMi.estudio1': 'Degree or course name, institution (year)',
        'sobreMi.habilidadesTitulo': 'Skills',

        'proyectos.titulo': 'Projects',
        'proyectos.ventas.desc': 'Sales system with login, product management and a database.',
        'proyectos.taller.desc': 'Auto repair shop management designed for older adults: a simple, clear interface.',
        'proyectos.menu.desc': 'Digital menu where customers build their shopping cart and the restaurant receives and records the orders.',
        'proyectos.codigo': 'Code',
        'proyectos.privado': 'Private repository',

        'contacto.titulo': 'Contact',
        'contacto.texto': "Have a project or an offer? Send me a message. If you'd like to see the code of a private project, just ask.",
        'footer.arriba': 'Back to top'
    }
};