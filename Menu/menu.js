/* EdU Harvest · Menú compartido
   Se carga desde cada pantalla con <script src="../Menu/menu.js" defer></script>.
   Se usa JavaScript pequeño para mantener la navegación en un único archivo
   incluso al abrir el sitio desde file:// (sin servidor ni fetch).
*/
(function () {
    'use strict';
    const contenedor = document.querySelector('[data-edu-menu]');
    if (!contenedor) return;

    const enlaces = [
        { seccion: 'panel',      texto: 'Inicio',            icono: '⌂', ruta: '../Index/Index.html' },
        { seccion: 'usuarios',   texto: 'Usuarios y roles',  icono: '○', ruta: '../Usuarios/ListaUsuarios.html' },
        { seccion: 'informativo',texto: 'Informativo',      icono: '◇', ruta: '../Informativo/Informativo.html' },
        { seccion: 'cultivos',   texto: 'Cultivos',          icono: '♧', ruta: '../Cultivos/ListaCultivos.html' },
        { seccion: 'actividades',texto: 'Actividades',      icono: '▤', ruta: '../Actividades/ListaActividades.html' },
        { seccion: 'inventario', texto: 'Inventario',       icono: '▦', ruta: '../Inventario/ListaInventario.html' },
        { seccion: 'produccion', texto: 'Producción',       icono: '◈', ruta: '../Produccion/ListaProduccion.html' },
        { seccion: 'ventas',     texto: 'Ventas y gastos',  icono: '◉', ruta: '../Ventas/ResumenFinanciero.html' },
        { seccion: 'reportes',   texto: 'Reportes',         icono: '▥', ruta: '../Reportes/Reportes.html' }
    ];

    const seccionActual = document.body.dataset.eduSeccion || '';
    const opciones = enlaces.map(function (enlace) {
        const activa = enlace.seccion === seccionActual;
        return '<a class="edu-menu-enlace' + (activa ? ' seleccionado' : '') + '" href="' + enlace.ruta + '"' +
            (activa ? ' aria-current="page"' : '') + '>' +
            '<span class="edu-menu-icono" aria-hidden="true">' + enlace.icono + '</span>' +
            '<span>' + enlace.texto + '</span></a>';
    }).join('');

    contenedor.innerHTML = `
        <div class="edu-menu-cabecera">
            <a class="edu-menu-marca" href="../Index/Index.html" aria-label="EdU Harvest, ir al inicio">
                <span class="edu-menu-logo" aria-hidden="true">✦</span>
                <span class="edu-menu-marca-texto"><strong>EdU<br>Harvest</strong><small>HUERTA ESCOLAR</small></span>
            </a>
            <div class="edu-menu-escuela">
                <span class="edu-menu-escuela-nombre">Liceo Rural Palmera</span>
                <a href="../Bienvenida/index.html" class="edu-menu-regresar">← Volver a la bienvenida</a>
            </div>
        </div>
        <div class="edu-menu-separador" aria-hidden="true"></div>
        <p class="edu-menu-titulo">MENÚ PRINCIPAL</p>
        <nav class="edu-menu-navegacion" aria-label="Menú principal">${opciones}</nav>
    `;

    // El nombre y el avatar de la persona conectada abren Mi perfil desde cualquier módulo.
    const perfil = document.querySelector(
        '.panel-perfil, .usuarios-perfil, .informativo-perfil, .cultivos-perfil, ' +
        '.actividades-perfil, .inventario-perfil, .produccion-perfil, ' +
        '.ventas-perfil, .reportes-perfil'
    );
    if (perfil && !perfil.querySelector('.edu-perfil-enlace')) {
        const acceso = document.createElement('a');
        acceso.href = '../Usuarios/MiPerfil.html';
        acceso.className = 'edu-perfil-enlace';
        acceso.setAttribute('aria-label', 'Abrir mi perfil');
        while (perfil.firstChild) acceso.appendChild(perfil.firstChild);
        perfil.appendChild(acceso);
    }
})();
