let todasLasReservas = [];
let todosLosPlatos = [];

document.addEventListener("DOMContentLoaded", async () => {
  const vistaLogin = document.getElementById("vistaLogin");
  const vistaPanel = document.getElementById("vistaPanel");
  const btnCerrarSesion = document.getElementById("btnCerrarSesion");

  // Cargar selectores de categorías
  const selectCat = document.getElementById("platoCategoria");
  const filtroCatAdmin = document.getElementById("filtroCategoriaAdmin");
  CATEGORIAS_CATALOGO.forEach(cat => {
    selectCat.innerHTML += `<option value="${cat.id}">${cat.titulo}</option>`;
    filtroCatAdmin.innerHTML += `<option value="${cat.id}">${cat.titulo}</option>`;
  });

  // Verificar si ya hay sesión activa
  const { data: { session } } = await sb.auth.getSession();
  if (session) {
    mostrarPanel();
  }

  // Login
  document.getElementById("formLogin").addEventListener("submit", async (e) => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value;
    const errorEl = document.getElementById("loginError");
    errorEl.hidden = true;

    const { error } = await sb.auth.signInWithPassword({ email, password });
    if (error) {
      errorEl.textContent = "Correo o contraseña incorrectos.";
      errorEl.hidden = false;
      return;
    }
    mostrarPanel();
  });

  // Logout
  btnCerrarSesion.addEventListener("click", async () => {
    await sb.auth.signOut();
    vistaPanel.hidden = true;
    btnCerrarSesion.hidden = true;
    vistaLogin.hidden = false;
  });

  // Cambio de pestañas
  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("activo"));
      btn.classList.add("activo");
      const tab = btn.dataset.tab;
      document.getElementById("tabReservas").hidden = tab !== "reservas";
      document.getElementById("tabCarta").hidden = tab !== "carta";
    });
  });

  // Filtros de reservas
  document.getElementById("filtroFechaReserva").addEventListener("change", renderizarReservasAdmin);
  document.getElementById("filtroEstadoReserva").addEventListener("change", renderizarReservasAdmin);
  document.getElementById("btnLimpiarFiltrosReserva").addEventListener("click", () => {
    document.getElementById("filtroFechaReserva").value = "";
    document.getElementById("filtroEstadoReserva").value = "todos";
    renderizarReservasAdmin();
  });

  // Filtros de platos
  document.getElementById("buscadorPlatosAdmin").addEventListener("input", renderizarPlatosAdmin);
  document.getElementById("filtroCategoriaAdmin").addEventListener("change", renderizarPlatosAdmin);

  // Importar carta inicial desde datos-carta.js
  document.getElementById("btnImportarCarta").addEventListener("click", importarCartaInicial);

  // Guardar plato (Crear o Editar)
  document.getElementById("formPlato").addEventListener("submit", guardarPlato);
  document.getElementById("btnCancelarEdicion").addEventListener("click", resetearFormPlato);

  async function mostrarPanel() {
    vistaLogin.hidden = true;
    vistaPanel.hidden = false;
    btnCerrarSesion.hidden = false;
    await Promise.all([cargarReservas(), cargarPlatos()]);
  }
});

/* =========================================
   GESTIÓN DE RESERVAS
   ========================================= */
async function cargarReservas() {
  const { data, error } = await sb
    .from("reservas")
    .select("*")
    .order("fecha", { ascending: true })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error cargando reservas:", error);
    return;
  }

  todasLasReservas = data || [];
  const pendientes = todasLasReservas.filter(r => r.estado === "Pendiente").length;
  document.getElementById("badgePendientes").textContent = pendientes;
  renderizarReservasAdmin();
}

function renderizarReservasAdmin() {
  const contenedor = document.getElementById("listaReservasAdmin");
  const filtroFecha = document.getElementById("filtroFechaReserva").value;
  const filtroEstado = document.getElementById("filtroEstadoReserva").value;

  const filtradas = todasLasReservas.filter(r => {
    const okFecha = !filtroFecha || r.fecha === filtroFecha;
    const okEstado = filtroEstado === "todos" || r.estado === filtroEstado;
    return okFecha && okEstado;
  });

  if (filtradas.length === 0) {
    contenedor.innerHTML = `<p>No hay reservas que coincidan con el filtro seleccionado.</p>`;
    return;
  }

  contenedor.innerHTML = filtradas.map(r => {
    const [anio, mes, dia] = r.fecha.split("-");
    const telLimpio = (r.telefono || "").replace(/\D/g, "");
    const msgWa = encodeURIComponent(`¡Hola ${r.nombre}! Te escribimos de *Falta Envido* para confirmar tu mesa del ${dia}/${mes} a las ${r.horario} (${r.comensales}).`);

    return `
      <article class="reserva-item-card">
        <div class="reserva-item-top">
          <h3>${r.nombre}</h3>
          <span class="estado-pill estado-${r.estado}">${r.estado}</span>
        </div>
        <div class="reserva-datos">
          <p><strong>Fecha:</strong> ${dia}/${mes}/${anio} — ${r.turno} (${r.horario})</p>
          <p><strong>Mesa:</strong> ${r.comensales} • ${r.ubicacion_mesa}</p>
          ${r.telefono ? `<p><strong>Tel:</strong> ${r.telefono}</p>` : ""}
          ${r.notas ? `<p><strong>Notas:</strong> ${r.notas}</p>` : ""}
        </div>
        <div class="reserva-acciones">
          ${r.estado !== "Confirmada" ? `<button class="btn-estado confirmar" onclick="cambiarEstadoReserva(${r.id}, 'Confirmada')">Confirmar</button>` : ""}
          ${r.estado !== "Cancelada" ? `<button class="btn-estado cancelar" onclick="cambiarEstadoReserva(${r.id}, 'Cancelada')">Cancelar</button>` : ""}
          ${telLimpio ? `<a href="https://wa.me/${telLimpio}?text=${msgWa}" target="_blank" class="btn-estado wa">WhatsApp</a>` : ""}
          <button class="btn-estado" onclick="eliminarReserva(${r.id})">Borrar</button>
        </div>
      </article>
    `;
  }).join("");
}

async function cambiarEstadoReserva(id, nuevoEstado) {
  const { error } = await sb.from("reservas").update({ estado: nuevoEstado }).eq("id", id);
  if (!error) await cargarReservas();
}

async function eliminarReserva(id) {
  if (!confirm("¿Seguro que querés borrar esta reserva?")) return;
  const { error } = await sb.from("reservas").delete().eq("id", id);
  if (!error) await cargarReservas();
}

/* =========================================
   GESTIÓN DE PLATOS DE LA CARTA
   ========================================= */
async function cargarPlatos() {
  const { data, error } = await sb
    .from("platos")
    .select("*")
    .order("orden", { ascending: true })
    .order("id", { ascending: true });

  if (error) {
    console.error("Error cargando platos:", error);
    return;
  }

  todosLosPlatos = data || [];
  document.getElementById("totalPlatosCount").textContent = todosLosPlatos.length;
  document.getElementById("bannerMigracion").hidden = todosLosPlatos.length > 0;
  renderizarPlatosAdmin();
}

function renderizarPlatosAdmin() {
  const contenedor = document.getElementById("listaPlatosAdmin");
  const texto = document.getElementById("buscadorPlatosAdmin").value.toLowerCase().trim();
  const catFiltro = document.getElementById("filtroCategoriaAdmin").value;

  const filtrados = todosLosPlatos.filter(p => {
    const okTexto = !texto || p.nombre.toLowerCase().includes(texto) || p.descripcion.toLowerCase().includes(texto);
    const okCat = catFiltro === "todos" || p.categoria_id === catFiltro;
    return okTexto && okCat;
  });

  if (filtrados.length === 0) {
    contenedor.innerHTML = `<p>No se encontraron platos.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados.map(p => `
    <div class="plato-admin-row ${p.disponible ? "" : "pausado"}">
      <div class="plato-admin-info">
        <img src="${p.img_url || "img/mesa-hero.jfif"}" alt="${p.nombre}" class="plato-admin-thumb" onerror="this.onerror=null; this.src='img/mesa-hero.jfif'">
        <div>
          <h4>${p.nombre} — <strong>${p.precio}</strong></h4>
          <span class="plato-admin-meta">${p.categoria_titulo}${p.subtitulo ? ` (${p.subtitulo})` : ""} • ${p.disponible ? "Visible" : "Oculto"}</span>
        </div>
      </div>
      <div class="plato-admin-acciones">
        <button class="btn-estado" onclick="alternarDisponibilidad(${p.id}, ${p.disponible})">${p.disponible ? "Ocultar" : "Mostrar"}</button>
        <button class="btn-estado confirmar" onclick="editarPlato(${p.id})">Editar</button>
        <button class="btn-estado cancelar" onclick="eliminarPlato(${p.id})">Borrar</button>
      </div>
    </div>
  `).join("");
}

async function guardarPlato(e) {
  e.preventDefault();
  const btn = document.getElementById("btnGuardarPlato");
  btn.disabled = true;
  btn.textContent = "Guardando...";

  try {
    const idEdicion = document.getElementById("platoId").value;
    const catId = document.getElementById("platoCategoria").value;
    const catInfo = CATEGORIAS_CATALOGO.find(c => c.id === catId);
    const archivoFoto = document.getElementById("platoFoto").files[0];

    let imgUrl = document.getElementById("platoImgActual").value || "";

    // Si eligió una foto nueva, comprimir y subir a Supabase Storage
    if (archivoFoto) {
      const blobComprimido = await comprimirImagen(archivoFoto);
      const nombreArchivo = `${Date.now()}-${archivoFoto.name.replace(/[^a-zA-Z0-9.-]/g, "_")}.jpg`;
      const { error: uploadError } = await sb.storage
        .from("fotos-platos")
        .upload(nombreArchivo, blobComprimido, { contentType: "image/jpeg" });

      if (uploadError) throw uploadError;

      const { data: publicUrlData } = sb.storage.from("fotos-platos").getPublicUrl(nombreArchivo);
      imgUrl = publicUrlData.publicUrl;
    }

    const payload = {
      categoria_id: catInfo.id,
      categoria_titulo: catInfo.titulo,
      categoria_guino: catInfo.guino || null,
      categoria_nota: catInfo.nota || null,
      subtitulo: document.getElementById("platoSubtitulo").value.trim() || null,
      nombre: document.getElementById("platoNombre").value.trim(),
      precio: document.getElementById("platoPrecio").value.trim(),
      descripcion: document.getElementById("platoDescripcion").value.trim(),
      destacado: document.getElementById("platoDestacado").value.trim() || null,
      img_url: imgUrl || null,
      disponible: document.getElementById("platoDisponible").checked
    };

    if (idEdicion) {
      const { error } = await sb.from("platos").update(payload).eq("id", idEdicion);
      if (error) throw error;
    } else {
      payload.orden = todosLosPlatos.length + 1;
      const { error } = await sb.from("platos").insert([payload]);
      if (error) throw error;
    }

    resetearFormPlato();
    await cargarPlatos();
  } catch (err) {
    alert("Error al guardar el plato: " + err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = "Guardar Plato";
  }
}

function editarPlato(id) {
  const plato = todosLosPlatos.find(p => p.id === id);
  if (!plato) return;

  document.getElementById("tituloFormPlato").textContent = "Editar Plato";
  document.getElementById("platoId").value = plato.id;
  document.getElementById("platoImgActual").value = plato.img_url || "";
  document.getElementById("platoCategoria").value = plato.categoria_id;
  document.getElementById("platoSubtitulo").value = plato.subtitulo || "";
  document.getElementById("platoNombre").value = plato.nombre;
  document.getElementById("platoPrecio").value = plato.precio;
  document.getElementById("platoDescripcion").value = plato.descripcion;
  document.getElementById("platoDestacado").value = plato.destacado || "";
  document.getElementById("platoDisponible").checked = plato.disponible;
  document.getElementById("btnCancelarEdicion").hidden = false;

  document.getElementById("formPlato").scrollIntoView({ behavior: "smooth" });
}

function resetearFormPlato() {
  document.getElementById("formPlato").reset();
  document.getElementById("tituloFormPlato").textContent = "Agregar Nuevo Plato";
  document.getElementById("platoId").value = "";
  document.getElementById("platoImgActual").value = "";
  document.getElementById("platoDisponible").checked = true;
  document.getElementById("btnCancelarEdicion").hidden = true;
}

async function alternarDisponibilidad(id, estadoActual) {
  const { error } = await sb.from("platos").update({ disponible: !estadoActual }).eq("id", id);
  if (!error) await cargarPlatos();
}

async function eliminarPlato(id) {
  if (!confirm("¿Eliminar este plato definitivamente de la carta?")) return;
  const { error } = await sb.from("platos").delete().eq("id", id);
  if (!error) await cargarPlatos();
}

async function importarCartaInicial() {
  if (typeof cartaData === "undefined") {
    alert("No se encontró datos-carta.js");
    return;
  }

  const btn = document.getElementById("btnImportarCarta");
  btn.disabled = true;
  btn.textContent = "Importando platos...";

  const filas = [];
  let orden = 1;

  cartaData.forEach(cat => {
    cat.subsecciones.forEach(sub => {
      sub.platos.forEach(plato => {
        filas.push({
          categoria_id: cat.id,
          categoria_titulo: cat.titulo,
          categoria_guino: cat.guino || null,
          categoria_nota: cat.nota || null,
          subtitulo: sub.subtitulo || null,
          subnota: sub.nota || null,
          nombre: plato.nombre,
          descripcion: plato.desc,
          precio: plato.precio,
          img_url: plato.img || null,
          destacado: plato.destacado || null,
          disponible: true,
          orden: orden++
        });
      });
    });
  });

  const { error } = await sb.from("platos").insert(filas);
  if (error) {
    alert("Error al importar: " + error.message);
    btn.disabled = false;
    btn.textContent = "Importar Carta Inicial";
    return;
  }

  await cargarPlatos();
}
const btnTogglePassword = document.getElementById("togglePassword");
if (btnTogglePassword) {
  btnTogglePassword.addEventListener("click", () => {
    const inputPass = btnTogglePassword.parentElement.querySelector("input");
    const ojoAbierto = document.getElementById("iconoOjoAbierto");
    const ojoCerrado = document.getElementById("iconoOjoCerrado");

    const esPassword = inputPass.type === "password";
    inputPass.type = esPassword ? "text" : "password";
    ojoAbierto.style.display = esPassword ? "none" : "block";
    ojoCerrado.style.display = esPassword ? "block" : "none";
  });
}