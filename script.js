document.addEventListener("DOMContentLoaded", () => {

    // FECHA DEL EVENTO
    const fechaEvento = new Date("2027-01-23T21:00:00-03:00").getTime();

    // CONTADOR REGRESIVO
    const contador = document.getElementById("contador");
    const bienvenida = document.querySelector(".bienvenida");

    function actualizarContador() {
        const ahora = new Date().getTime();
        const diferencia = fechaEvento - ahora;

        if (diferencia <= 0) {
            ["dias", "horas", "minutos", "segundos"].forEach(id => {
                document.getElementById(id).textContent = "00";
            });
            return;
        }

        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
        const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
        const segundos = Math.floor((diferencia / 1000) % 60);

        document.getElementById("dias").textContent = String(dias).padStart(2, "0");
        document.getElementById("horas").textContent = String(horas).padStart(2, "0");
        document.getElementById("minutos").textContent = String(minutos).padStart(2, "0");
        document.getElementById("segundos").textContent = String(segundos).padStart(2, "0");
    }

    actualizarContador();
    setInterval(actualizarContador, 1000);

    // ELEMENTOS DE LOS BOTONES

    const botonMaps = document.querySelector(".boton-maps");
    const botonWhatsapp = document.querySelector(".boton-whatsapp");
    const botonAlbumSubir = document.querySelector(".boton-album-subir");
    const botonAlbumGaleria = document.querySelector(".boton-album-galeria");
    const botonAlias = document.querySelector(".boton-alias");
    const botonPinterest = document.querySelector(".boton-pinterest");

    const botones = {
        "Google Maps": botonMaps,
        "WhatsApp": botonWhatsapp,
        "Subí tus fotos de la fiesta": botonAlbumSubir,
        "Galería de recuerdos": botonAlbumGaleria,
        "Copiar alias": botonAlias,
        "Pinterest": botonPinterest
    };

    let botonSeleccionado = botonMaps;
    let modoEdicion = false;

    // GUARDAR Y RECUPERAR CONFIGURACIÓN

    function obtenerDatosBoton(boton) {
        return {
            left: boton.style.left,
            top: boton.style.top,
            width: boton.style.width,
            height: boton.style.height
        };
    }

    function guardarConfiguracion() {
        const datos = {
            contador: {
                left: contador.style.left,
                top: contador.style.top,
                transform: contador.style.transform,
                numeroSize: contador.style.getPropertyValue("--numero-size"),
                etiquetaSize: contador.style.getPropertyValue("--etiqueta-size")
            },

            maps: obtenerDatosBoton(botonMaps),
            whatsapp: obtenerDatosBoton(botonWhatsapp),
            albumSubir: obtenerDatosBoton(botonAlbumSubir),
            albumGaleria: obtenerDatosBoton(botonAlbumGaleria),
            alias: obtenerDatosBoton(botonAlias),
            pinterest: obtenerDatosBoton(botonPinterest)
        };

        localStorage.setItem("umaConfig", JSON.stringify(datos));
    }

    function recuperarConfiguracion() {
        const guardado = localStorage.getItem("umaConfig");

        if (!guardado) return;

        const datos = JSON.parse(guardado);

        if (datos.contador) {
            Object.assign(contador.style, {
                left: datos.contador.left || "",
                top: datos.contador.top || "",
                transform: datos.contador.transform || ""
            });

            if (datos.contador.numeroSize) {
                contador.style.setProperty(
                    "--numero-size",
                    datos.contador.numeroSize
                );
            }

            if (datos.contador.etiquetaSize) {
                contador.style.setProperty(
                    "--etiqueta-size",
                    datos.contador.etiquetaSize
                );
            }
        }

        if (datos.maps) {
            Object.assign(botonMaps.style, datos.maps);
        }

        if (datos.whatsapp) {
            Object.assign(botonWhatsapp.style, datos.whatsapp);
        }

        if (datos.albumSubir) {
            Object.assign(botonAlbumSubir.style, datos.albumSubir);
        }

        if (datos.albumGaleria) {
            Object.assign(botonAlbumGaleria.style, datos.albumGaleria);
        }

        if (datos.alias) {
            Object.assign(botonAlias.style, datos.alias);
        }

        if (datos.pinterest) {
            Object.assign(botonPinterest.style, datos.pinterest);
        }
    }

    recuperarConfiguracion();

    // BOTÓN DE MODO EDICIÓN

    const botonEdicion = document.createElement("button");

    botonEdicion.id = "modoEdicion";
    botonEdicion.textContent = "✎ Activar edición";
    botonEdicion.style.display = "none";

    const claveEdicion = "UMA2027";

    if (
        new URLSearchParams(window.location.search).get("editar")
        === claveEdicion
    ) {
        botonEdicion.style.display = "block";
    }

    document.body.appendChild(botonEdicion);

    // PANEL DE AJUSTES

    const panelTamanos = document.createElement("div");

    panelTamanos.id = "panelTamanos";

    panelTamanos.innerHTML = `
        <strong>✦ Ajustes de la invitación</strong>

        <hr>

        <strong>CONTADOR</strong>

        <label>
            Tamaño de los números:
            <span id="valorNumeros">65 px</span>
        </label>

        <input type="range" id="rangoNumeros"
            min="20" max="100" value="65" step="1">

        <label>
            Tamaño de las etiquetas:
            <span id="valorEtiquetas">13 px</span>
        </label>

        <input type="range" id="rangoEtiquetas"
            min="8" max="25" value="13" step="1">

        <hr>

        <strong>BOTONES</strong>

        <label>Seleccionar botón:</label>

        <select id="selectorBoton">
            <option value="Google Maps">Google Maps</option>
            <option value="WhatsApp">WhatsApp</option>
            <option value="Subí tus fotos de la fiesta">Subir fotos</option>
            <option value="Galería de recuerdos">Galería de recuerdos</option>
            <option value="Copiar alias">Copiar alias</option>
            <option value="Pinterest">Pinterest</option>
        </select>

        <label>
            Ancho:
            <span id="valorAncho">40 %</span>
        </label>

        <input type="range" id="rangoAncho"
            min="5" max="90" value="40" step="1">

        <label>
            Alto:
            <span id="valorAlto">6 %</span>
        </label>

        <input type="range" id="rangoAlto"
            min="2" max="20" value="6" step="0.5">

        <small>
            También podés arrastrar los botones directamente
            sobre las imágenes.
        </small>
    `;

    document.body.appendChild(panelTamanos);

    // CONTROLES DEL CONTADOR

    const rangoNumeros = document.getElementById("rangoNumeros");
    const rangoEtiquetas = document.getElementById("rangoEtiquetas");

    const numeroGuardado = parseFloat(
        getComputedStyle(contador).getPropertyValue("--numero-size")
    ) || 65;

    const etiquetaGuardada = parseFloat(
        getComputedStyle(contador).getPropertyValue("--etiqueta-size")
    ) || 13;

    rangoNumeros.value = numeroGuardado;
    rangoEtiquetas.value = etiquetaGuardada;

    document.getElementById("valorNumeros").textContent =
        numeroGuardado + " px";

    document.getElementById("valorEtiquetas").textContent =
        etiquetaGuardada + " px";

    rangoNumeros.addEventListener("input", () => {

        contador.style.setProperty(
            "--numero-size",
            rangoNumeros.value + "px"
        );

        document.getElementById("valorNumeros").textContent =
            rangoNumeros.value + " px";

        guardarConfiguracion();
    });

    rangoEtiquetas.addEventListener("input", () => {

        contador.style.setProperty(
            "--etiqueta-size",
            rangoEtiquetas.value + "px"
        );

        document.getElementById("valorEtiquetas").textContent =
            rangoEtiquetas.value + " px";

        guardarConfiguracion();
    });

    // SELECCIONAR BOTÓN PARA EDITAR

    const selectorBoton = document.getElementById("selectorBoton");
    const rangoAncho = document.getElementById("rangoAncho");
    const rangoAlto = document.getElementById("rangoAlto");

    function actualizarControlesBoton() {

        const padre = botonSeleccionado.parentElement;
        const rectPadre = padre.getBoundingClientRect();
        const rectBoton = botonSeleccionado.getBoundingClientRect();

        const ancho = (rectBoton.width / rectPadre.width) * 100;
        const alto = (rectBoton.height / rectPadre.height) * 100;

        rangoAncho.value = ancho;
        rangoAlto.value = alto;

        document.getElementById("valorAncho").textContent =
            ancho.toFixed(1) + " %";

        document.getElementById("valorAlto").textContent =
            alto.toFixed(1) + " %";
    }

    selectorBoton.addEventListener("change", () => {

        botonSeleccionado = botones[selectorBoton.value];

        actualizarControlesBoton();
    });

    // MODIFICAR ANCHO Y ALTO

    rangoAncho.addEventListener("input", () => {

        botonSeleccionado.style.width =
            rangoAncho.value + "%";

        document.getElementById("valorAncho").textContent =
            rangoAncho.value + " %";

        guardarConfiguracion();
    });

    rangoAlto.addEventListener("input", () => {

        botonSeleccionado.style.height =
            rangoAlto.value + "%";

        document.getElementById("valorAlto").textContent =
            rangoAlto.value + " %";

        guardarConfiguracion();
    });

    // ACTIVAR Y DESACTIVAR MODO EDICIÓN

    botonEdicion.addEventListener("click", () => {

        modoEdicion = !modoEdicion;

        document.body.classList.toggle(
            "editando",
            modoEdicion
        );

        panelTamanos.style.display =
            modoEdicion ? "block" : "none";

        botonEdicion.textContent = modoEdicion
            ? "✓ Finalizar edición"
            : "✎ Activar edición";

        if (modoEdicion) {
            actualizarControlesBoton();
        } else {
            guardarConfiguracion();

            console.log(
                "CONFIGURACIÓN DEFINITIVA - UMA:",
                JSON.stringify(
                    JSON.parse(localStorage.getItem("umaConfig")),
                    null,
                    2
                )
            );
        }
    });

    // ARRASTRAR EL CONTADOR

    let arrastrandoContador = false;
    let diferenciaX = 0;
    let diferenciaY = 0;

    contador.addEventListener("pointerdown", (evento) => {

        if (!modoEdicion) return;

        evento.preventDefault();

        arrastrandoContador = true;

        const rect = contador.getBoundingClientRect();

        diferenciaX = evento.clientX - rect.left;
        diferenciaY = evento.clientY - rect.top;

        contador.setPointerCapture(evento.pointerId);
    });

    contador.addEventListener("pointermove", (evento) => {

        if (!arrastrandoContador || !modoEdicion) return;

        const rectPadre = bienvenida.getBoundingClientRect();

        const nuevaX =
            evento.clientX - rectPadre.left - diferenciaX;

        const nuevaY =
            evento.clientY - rectPadre.top - diferenciaY;

        contador.style.left =
            (nuevaX / rectPadre.width) * 100 + "%";

        contador.style.top =
            (nuevaY / rectPadre.height) * 100 + "%";

        contador.style.transform = "none";

        guardarConfiguracion();
    });

    contador.addEventListener("pointerup", () => {
        arrastrandoContador = false;
    });

    contador.addEventListener("pointercancel", () => {
        arrastrandoContador = false;
    });

    // ARRASTRAR LOS BOTONES

    function habilitarMovimientoBoton(boton) {

        let arrastrando = false;
        let diferenciaX = 0;
        let diferenciaY = 0;

        boton.addEventListener("pointerdown", (evento) => {

            if (!modoEdicion) return;

            evento.preventDefault();

            arrastrando = true;
            botonSeleccionado = boton;

            selectorBoton.value = Object.keys(botones).find(
                nombre => botones[nombre] === boton
            );

            actualizarControlesBoton();

            const rect = boton.getBoundingClientRect();

            diferenciaX = evento.clientX - rect.left;
            diferenciaY = evento.clientY - rect.top;

            boton.setPointerCapture(evento.pointerId);
        });

        boton.addEventListener("pointermove", (evento) => {

            if (!arrastrando || !modoEdicion) return;

            const padre = boton.parentElement;
            const rectPadre = padre.getBoundingClientRect();

            const nuevaX =
                evento.clientX - rectPadre.left - diferenciaX;

            const nuevaY =
                evento.clientY - rectPadre.top - diferenciaY;

            boton.style.left =
                (nuevaX / rectPadre.width) * 100 + "%";

            boton.style.top =
                (nuevaY / rectPadre.height) * 100 + "%";

            guardarConfiguracion();
        });

        boton.addEventListener("pointerup", () => {
            arrastrando = false;
        });

        boton.addEventListener("pointercancel", () => {
            arrastrando = false;
        });

        boton.addEventListener("click", (evento) => {

            if (modoEdicion) {
                evento.preventDefault();
            }
        });
    }

    // HABILITAR MOVIMIENTO DE TODOS LOS BOTONES

    Object.values(botones).forEach(boton => {
        habilitarMovimientoBoton(boton);
    });

    // COPIAR ALIAS

    let avisoTimer;

    botonAlias.addEventListener("click", async () => {

        if (modoEdicion) return;

        const alias = botonAlias.dataset.alias || "umabrez.mp";
        const mensaje = document.getElementById("mensajeAlias");

        try {

            await navigator.clipboard.writeText(alias);

            mensaje.textContent = "¡Alias copiado!";

        } catch (error) {

            mensaje.textContent = "Alias: " + alias;
        }

        mensaje.classList.add("visible");

        clearTimeout(avisoTimer);

        avisoTimer = setTimeout(() => {
            mensaje.classList.remove("visible");
        }, 2500);
    });

    console.log("Invitación Uma cargada correctamente 🦋");

});