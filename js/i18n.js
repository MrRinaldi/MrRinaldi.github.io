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
        // Datos de la pestaña y de Google
        'meta.titulo': 'Santiago Rinaldi | Portfolio',
        'meta.descripcion': "Santiago Rinaldi's portfolio: about me, projects and contact.",

        // Navbar
        'nav.inicio': 'Home',
        'nav.sobreMi': 'About me',
        'nav.proyectos': 'Projects',
        'nav.contacto': 'Contact',
        'aria.menu': 'Open menu',
        'tema.aOscuro': 'Switch to dark mode',
        'tema.aClaro': 'Switch to light mode',
        'idioma.boton': 'ES',
        'idioma.aria': 'ES: switch language to Spanish',

        // Inicio
        'inicio.rol': 'Systems analyst and web developer',
        'inicio.frase': 'I solve incidents in business-critical systems and build simple, reliable web applications.',
        'inicio.boton': 'See projects',

        // Sobre mí: presentación
        'sobreMi.titulo': 'About me',
        'sobreMi.texto1': "I'm Santiago, an advanced junior IT developer from Argentina, focused on building modern, fast and intuitive websites, with an emphasis on clarity, performance and user experience.",
        'sobreMi.texto2': 'Before that, I spent two and a half years as a computer repair technician. I also build web applications with React, Node.js and MySQL, like the projects below. I use AI tools in my workflow to plan, review code and learn faster, always validating every result.',

        // Sobre mí: experiencia
        'sobreMi.experienciaTitulo': 'Experience',
        'exp.ey.puesto': 'IT Support Specialist',
        'exp.ey.fecha': 'Aug 2024 – present',
        'exp.ey.desc': 'Incident management for the Manhattan SCALE warehouse management system on the afternoon-night shift: ticket analysis, diagnosis, root cause, resolution and documentation, plus preventive measures to keep issues from recurring.',
        'exp.microhard.puesto': 'Computer Repair Technician',
        'exp.microhard.fecha': 'Mar 2022 – Aug 2024',
        'exp.microhard.desc': 'Repair and maintenance of computer equipment.',

        // Sobre mí: estudios
        'sobreMi.estudiosTitulo': 'Education',
        'sobreMi.estudio1': 'Higher Technician in Systems Analysis — INTECH 132 (2020–2022)',
        'sobreMi.estudio2': 'Computer Technician — Technical Secondary School No. 1',

        // Sobre mí: habilidades
        'sobreMi.habilidadesTitulo': 'Skills',
        'habilidad.redes': 'Network management',
        'habilidad.soporte': 'Technical and remote support',
        'habilidad.reparacion': 'Computer repair',
        'habilidad.ia': 'AI-assisted development',

        // Proyectos
        'proyectos.titulo': 'Projects',
        'proyectos.ventas.desc': 'Sales system with login, product management and a database.',
        'proyectos.taller.desc': 'Auto repair shop management designed for older adults: a simple, clear interface.',
        'proyectos.menu.desc': 'Digital menu where customers build their shopping cart and the restaurant receives and records the orders.',
        'proyectos.codigo': 'Code',
        'proyectos.privado': 'Private repository',

        // Contacto y footer
        'contacto.titulo': 'Contact',
        'contacto.texto': "Have a project or an offer? Send me a message. If you'd like to see the code of a private project, just ask.",
        'footer.arriba': 'Back to top'
    }
};