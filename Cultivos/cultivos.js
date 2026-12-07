(function () {
const claveCultivos = "eduHarvestCultivos";

const cultivosIniciales = [
    {
        id: "CUL-001", especie: "Lechuga", ubicacion: "Cama 1",
        inicio: "2026-10-12", estimada: "2026-12-20", cantidad: 24,
        unidad: "plantas", responsable: "Beatriz Pinzón Solano", estado: "crecimiento",
        notas: "Siembra realizada con semillas de la biblioteca escolar.",
        foto: "assets/lechuga.jpg", fin: "", resultado: "", cosecha: 0, motivo: "",
        observaciones: [
            { texto: "Siembra registrada: 24 plantas en la Cama 1.", fecha: "2026-10-12" },
            { texto: "Revisión general: buen desarrollo, sin presencia de plagas.", fecha: "2026-10-28" },
            { texto: "Última actualización: continúa en crecimiento.", fecha: "2026-11-03" },
            { texto: "Uso de insecticida por plaga observada.", fecha: "2026-11-10" }
        ]
    },
    {
        id: "CUL-002", especie: "Tomate", ubicacion: "Cama 2",
        inicio: "2026-09-20", estimada: "2026-12-06", cantidad: 18,
        unidad: "plantas", responsable: "Marcela Valencia", estado: "cosecha",
        notas: "Se instaló soporte para el crecimiento de los tallos.",
        foto: "assets/tomate.jpg", fin: "", resultado: "", cosecha: 0, motivo: "",
        observaciones: [
            { texto: "Siembra registrada en la Cama 2.", fecha: "2026-09-20" },
            { texto: "Frutos desarrollados. El cultivo está listo para cosechar.", fecha: "2026-12-01" }
        ]
    },
    {
        id: "CUL-003", especie: "Albahaca", ubicacion: "Maceta 1",
        inicio: "2026-10-05", estimada: "2026-12-28", cantidad: 15,
        unidad: "plantas", responsable: "Nicolás Mora", estado: "crecimiento",
        notas: "Se mantiene en una zona con buena iluminación.",
        foto: "assets/albahaca.jpg", fin: "", resultado: "", cosecha: 0, motivo: "",
        observaciones: [
            { texto: "Siembra registrada en la Maceta 1.", fecha: "2026-10-05" },
            { texto: "Se realizó revisión de hojas y riego regular.", fecha: "2026-11-19" }
        ]
    },
    {
        id: "CUL-004", especie: "Fresa", ubicacion: "Cama 3",
        inicio: "2026-08-28", estimada: "2026-11-20", cantidad: 20,
        unidad: "plantas", responsable: "Patricia Fernández", estado: "finalizado",
        notas: "Se cuidaron los frutos durante todo el ciclo.",
        foto: "assets/fresa.jpg", fin: "2026-11-22", resultado: "cosecha", cosecha: 12, motivo: "",
        observaciones: [
            { texto: "Siembra registrada en la Cama 3.", fecha: "2026-08-28" },
            { texto: "Cosecha exitosa: 12 plantas registradas al finalizar el cultivo.", fecha: "2026-11-22" }
        ]
    }
];

function cargarCultivos() {
    try {
        const guardados = JSON.parse(localStorage.getItem(claveCultivos));
        if (Array.isArray(guardados)) return guardados;
    } catch (error) { }
    return structuredClone(cultivosIniciales);
}

function guardarCultivos(cultivos) {
    try {
        localStorage.setItem(claveCultivos, JSON.stringify(cultivos));
        return true;
    } catch (error) {
        alert("No se pudo guardar en el navegador. Revise el tamaño de la fotografía.");
        return false;
    }
}

function fechaTexto(fecha) {
    if (!fecha) return "Pendiente";
    const partes = fecha.split("-");
    return `${partes[2]}/${partes[1]}/${partes[0]}`;
}

function fechaHoy() {
    const ahora = new Date();
    return `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;
}

function estadoTexto(estado) {
    return { crecimiento: "En crecimiento", cosecha: "Para cosecha", finalizado: "Finalizado" }[estado] || "En crecimiento";
}

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caracter => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[caracter]);
}

function detalleUrl(cultivo) {
    return `DetalleCultivo.html?id=${encodeURIComponent(cultivo.id)}`;
}

function iniciarLista() {
    const cuerpo = document.getElementById("filas-cultivos");
    if (!cuerpo) return;
    const busqueda = document.getElementById("buscar-cultivo");
    const filtroEstado = document.getElementById("filtrar-estado");
    const ubicacion = document.getElementById("filtrar-ubicacion");

    function mostrar() {
        const cultivos = cargarCultivos();
        document.getElementById("total-cultivos").textContent = cultivos.length;
        document.getElementById("total-crecimiento").textContent = cultivos.filter(c => c.estado === "crecimiento").length;
        document.getElementById("total-cosecha").textContent = cultivos.filter(c => c.estado === "cosecha").length;
        document.getElementById("total-finalizados").textContent = cultivos.filter(c => c.estado === "finalizado").length;
        const encontrados = cultivos.filter(c => {
            const texto = `${c.especie} ${c.responsable}`.toLocaleLowerCase("es");
            return texto.includes(busqueda.value.toLocaleLowerCase("es")) &&
                (!filtroEstado.value || c.estado === filtroEstado.value) &&
                c.ubicacion.toLocaleLowerCase("es").includes(ubicacion.value.toLocaleLowerCase("es"));
        });
        cuerpo.innerHTML = encontrados.map(c => `
            <tr>
                <td><img class="cultivos-miniatura" src="${escapar(c.foto || "assets/sin-foto.svg")}" alt="Foto de ${escapar(c.especie)}"></td>
                <td><strong>${escapar(c.especie)}</strong><small>${escapar(c.responsable)}</small></td>
                <td>${fechaTexto(c.inicio)}</td>
                <td>${escapar(c.ubicacion)}</td>
                <td><span class="cultivos-estado ${c.estado}">${estadoTexto(c.estado)}</span></td>
                <td><span class="cultivos-observacion-corta" title="${escapar(c.observaciones.at(-1)?.texto || c.notas)}">${escapar(c.observaciones.at(-1)?.texto || c.notas)}</span></td>
                <td><details class="cultivos-mini-acciones"><summary title="Opciones de ${escapar(c.especie)}" aria-label="Opciones de ${escapar(c.especie)}">⋮</summary>
                    <div class="cultivos-menu-desplegable"><a href="${detalleUrl(c)}">Ver detalle</a><a href="FormCultivos.html?editar=${encodeURIComponent(c.id)}">Editar cultivo</a></div>
                </details></td>
            </tr>`).join("");
        document.getElementById("sin-cultivos").hidden = encontrados.length > 0;
    }
    busqueda.addEventListener("input", mostrar);
    filtroEstado.addEventListener("change", mostrar);
    ubicacion.addEventListener("input", mostrar);
    mostrar();
}

function iniciarFormulario() {
    const formulario = document.getElementById("form-cultivo");
    if (!formulario) return;
    const id = new URLSearchParams(location.search).get("editar");
    const cultivo = cargarCultivos().find(c => c.id === id);
    const fotoArchivo = document.getElementById("campo-foto");
    const preview = document.getElementById("cultivos-foto-preview");
    const imagen = document.getElementById("cultivos-foto-actual");

    if (cultivo) {
        document.getElementById("form-titulo").textContent = "Editar cultivo";
        document.getElementById("form-miga").textContent = "Editar cultivo";
        document.getElementById("campo-especie").value = cultivo.especie;
        document.getElementById("campo-ubicacion").value = cultivo.ubicacion;
        document.getElementById("campo-inicio").value = cultivo.inicio;
        document.getElementById("campo-estimada").value = cultivo.estimada;
        document.getElementById("campo-cantidad").value = cultivo.cantidad;
        document.getElementById("campo-unidad").value = cultivo.unidad;
        document.getElementById("campo-responsable").value = cultivo.responsable;
        document.getElementById("campo-notas").value = cultivo.notas;
        if (cultivo.foto) { imagen.src = cultivo.foto; preview.hidden = false; }
    } else {
        document.getElementById("campo-inicio").value = fechaHoy();
    }

    fotoArchivo.addEventListener("change", () => {
        const archivo = fotoArchivo.files[0];
        if (!archivo) return;
        if (archivo.size > 1048576) { alert("Seleccione una imagen de 1 MB o menos."); fotoArchivo.value = ""; return; }
        imagen.src = URL.createObjectURL(archivo);
        preview.hidden = false;
    });

    formulario.addEventListener("submit", async evento => {
        evento.preventDefault();
        const cultivos = cargarCultivos();
        const datos = cultivo || {
            id: `CUL-${String(Date.now())}`, estado: "crecimiento", foto: "assets/sin-foto.svg",
            fin: "", resultado: "", cosecha: 0, motivo: "", observaciones: []
        };
        datos.especie = document.getElementById("campo-especie").value.trim();
        datos.ubicacion = document.getElementById("campo-ubicacion").value.trim();
        datos.inicio = document.getElementById("campo-inicio").value;
        datos.estimada = document.getElementById("campo-estimada").value;
        datos.cantidad = Number(document.getElementById("campo-cantidad").value);
        datos.unidad = document.getElementById("campo-unidad").value;
        datos.responsable = document.getElementById("campo-responsable").value.trim();
        datos.notas = document.getElementById("campo-notas").value.trim();
        if (!cultivo) datos.observaciones.push({ texto: `Siembra registrada: ${datos.cantidad} ${datos.unidad}.`, fecha: datos.inicio });
        const archivo = fotoArchivo.files[0];
        if (archivo) {
            datos.foto = await new Promise((resolver, rechazar) => {
                const lector = new FileReader();
                lector.onload = () => resolver(lector.result);
                lector.onerror = rechazar;
                lector.readAsDataURL(archivo);
            });
        }
        if (!cultivo) cultivos.push(datos);
        if (guardarCultivos(cultivos)) location.href = detalleUrl(datos);
    });
}

function iniciarDetalle() {
    const lista = document.getElementById("lista-observaciones");
    if (!lista) return;
    const id = new URLSearchParams(location.search).get("id") || "CUL-001";
    const cultivos = cargarCultivos();
    const cultivo = cultivos.find(c => c.id === id);
    if (!cultivo) {
        document.querySelector(".cultivos-detalle-cabecera").innerHTML = "<h2>No se encontró el cultivo.</h2>";
        document.querySelector(".cultivos-detalle-columnas").hidden = true;
        return;
    }
    document.getElementById("detalle-imagen").src = cultivo.foto || "assets/sin-foto.svg";
    document.getElementById("detalle-imagen").alt = `Fotografía de ${cultivo.especie}`;
    document.getElementById("detalle-especie").textContent = cultivo.especie;
    document.getElementById("detalle-codigo").textContent = cultivo.id;
    document.getElementById("detalle-estado").textContent = estadoTexto(cultivo.estado);
    document.getElementById("detalle-estado").className = `cultivos-estado ${cultivo.estado}`;
    document.getElementById("detalle-editar").href = `FormCultivos.html?editar=${encodeURIComponent(cultivo.id)}`;
    document.getElementById("detalle-inicio").textContent = fechaTexto(cultivo.inicio);
    document.getElementById("detalle-estimada").textContent = fechaTexto(cultivo.estimada);
    document.getElementById("detalle-fin").textContent = fechaTexto(cultivo.fin);
    document.getElementById("detalle-cantidad").textContent = cultivo.cantidad;
    document.getElementById("detalle-unidad").textContent = cultivo.unidad;
    document.getElementById("detalle-ubicacion").textContent = cultivo.ubicacion;
    document.getElementById("detalle-responsable").textContent = cultivo.responsable;
    document.getElementById("detalle-notas").textContent = cultivo.notas || "Sin observaciones iniciales.";
    document.getElementById("detalle-resultado").textContent = cultivo.resultado === "cosecha" ? `Cosecha exitosa (${cultivo.cosecha} ${cultivo.unidad})` : cultivo.resultado === "perdida" ? `Pérdida: ${cultivo.motivo}` : "Pendiente";
    document.getElementById("unidad-cosechada").textContent = `Unidad de medida: ${cultivo.unidad}`;
    if (cultivo.estado === "finalizado") document.getElementById("detalle-finalizar").hidden = true;

    function mostrarObservaciones() {
        lista.innerHTML = "";
        cultivo.observaciones.forEach(obs => {
            const fila = document.createElement("li");
            const cabecera = document.createElement("div");
            cabecera.className = "cultivos-registro-titulo";
            const titulo = document.createElement("strong");
            titulo.textContent = obs.texto;
            const fecha = document.createElement("time");
            fecha.dateTime = obs.fecha;
            fecha.textContent = fechaTexto(obs.fecha);
            cabecera.append(titulo, fecha);
            fila.append(cabecera);
            lista.append(fila);
        });
    }
    mostrarObservaciones();
    document.getElementById("form-observacion").addEventListener("submit", evento => {
        evento.preventDefault();
        const campo = document.getElementById("nueva-observacion");
        const texto = campo.value.trim();
        if (!texto) return;
        cultivo.observaciones.push({ texto, fecha: fechaHoy() });
        if (guardarCultivos(cultivos)) { campo.value = ""; mostrarObservaciones(); }
    });

    document.getElementById("form-finalizar").addEventListener("submit", evento => {
        evento.preventDefault();
        const resultado = document.querySelector('input[name="resultado"]:checked').value;
        const cantidad = Number(document.getElementById("cantidad-cosechada").value);
        const motivo = document.getElementById("motivo-perdida").value.trim();
        if (resultado === "cosecha" && !(cantidad > 0)) { document.getElementById("cantidad-cosechada").focus(); return; }
        if (resultado === "perdida" && !motivo) { document.getElementById("motivo-perdida").focus(); return; }
        cultivo.estado = "finalizado";
        cultivo.fin = fechaHoy();
        cultivo.resultado = resultado;
        cultivo.cosecha = resultado === "cosecha" ? cantidad : 0;
        cultivo.motivo = resultado === "perdida" ? motivo : "";
        cultivo.observaciones.push({
            fecha: cultivo.fin,
            texto: resultado === "cosecha" ? `Cosecha exitosa: ${cantidad} ${cultivo.unidad}.` : `Pérdida del cultivo: ${motivo}`
        });
        if (guardarCultivos(cultivos)) {
            document.getElementById("modal-finalizar").hidePopover();
            location.reload();
        }
    });
}

function iniciarHistorial() {
    const cuerpo = document.getElementById("filas-historial");
    if (!cuerpo) return;
    const finalizados = cargarCultivos().filter(c => c.estado === "finalizado");
    cuerpo.innerHTML = finalizados.map(c => `
        <tr><td><strong>${escapar(c.especie)}</strong><small>${escapar(c.responsable)}</small></td>
        <td>${escapar(c.ubicacion)}</td><td>${fechaTexto(c.inicio)}</td><td>${fechaTexto(c.fin)}</td>
        <td>${c.resultado === "cosecha" ? `Cosecha: ${c.cosecha} ${escapar(c.unidad)}` : c.resultado === "perdida" ? "Pérdida del cultivo" : "Finalizado"}</td>
        <td><a class="cultivos-tabla-link" href="${detalleUrl(c)}">Ver detalle →</a></td></tr>`).join("");
    document.getElementById("historial-vacio").hidden = finalizados.length > 0;
}

iniciarLista();
iniciarFormulario();
iniciarDetalle();
iniciarHistorial();

})();
