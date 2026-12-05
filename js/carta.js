async function obtenerMenu() {
  try {
    const { data, error } = await sb
      .from("platos")
      .select("*")
      .eq("disponible", true)
      .order("orden", { ascending: true })
      .order("id", { ascending: true });

    if (error) throw error;
    if (!data || data.length === 0) {
      return typeof cartaData !== "undefined" ? cartaData : [];
    }

    const mapaCategorias = new Map();

    // Inicializar categorías en el orden oficial del catálogo
    if (typeof CATEGORIAS_CATALOGO !== "undefined") {
      CATEGORIAS_CATALOGO.forEach(cat => {
        mapaCategorias.set(cat.id, {
          id: cat.id,
          titulo: cat.titulo,
          guino: cat.guino,
          nota: cat.nota,
          subseccionesMap: new Map()
        });
      });
    }

    data.forEach(fila => {
      if (!mapaCategorias.has(fila.categoria_id)) {
        mapaCategorias.set(fila.categoria_id, {
          id: fila.categoria_id,
          titulo: fila.categoria_titulo,
          guino: fila.categoria_guino,
          nota: fila.categoria_nota,
          subseccionesMap: new Map()
        });
      }

      const cat = mapaCategorias.get(fila.categoria_id);
      if (fila.categoria_nota && !cat.nota) cat.nota = fila.categoria_nota;

      const claveSub = fila.subtitulo || "__principal__";
      if (!cat.subseccionesMap.has(claveSub)) {
        cat.subseccionesMap.set(claveSub, {
          subtitulo: fila.subtitulo || undefined,
          nota: fila.subnota || undefined,
          platos: []
        });
      }

      cat.subseccionesMap.get(claveSub).platos.push({
        nombre: fila.nombre,
        desc: fila.descripcion,
        precio: fila.precio,
        img: fila.img_url || "img/mesa-hero.jfif",
        destacado: fila.destacado || undefined
      });
    });

    return Array.from(mapaCategorias.values())
      .filter(cat => cat.subseccionesMap.size > 0)
      .map(cat => ({
        id: cat.id,
        titulo: cat.titulo,
        guino: cat.guino,
        nota: cat.nota,
        subsecciones: Array.from(cat.subseccionesMap.values())
      }));
  } catch (err) {
    console.warn("Usando carta local de respaldo:", err.message);
    return typeof cartaData !== "undefined" ? cartaData : [];
  }
}

async function renderizarCarta() {
  const contenedor = document.getElementById("contenedor-carta");
  if (!contenedor) return;

  contenedor.innerHTML = `<p style="text-align:center; padding: 30px;">Cargando carta del bodegón...</p>`;
  const menu = await obtenerMenu();

  contenedor.innerHTML = menu.map(cat => `
    <section class="categoria-bloque" data-bloque="${cat.id}">
      <div class="categoria-header">
        <h2 class="categoria-titulo">${cat.titulo}</h2>
        ${cat.guino ? `<span class="categoria-guino">${cat.guino}</span>` : ""}
      </div>
      ${cat.nota ? `<p class="categoria-nota">${cat.nota}</p>` : ""}

      ${cat.subsecciones.map(sub => `
        ${sub.subtitulo ? `<h3 class="subcategoria-titulo">${sub.subtitulo}</h3>` : ""}
        ${sub.nota ? `<p class="categoria-nota">${sub.nota}</p>` : ""}
        <div class="platos-grilla">
          ${sub.platos.map(plato => `
            <article class="plato-card ${plato.destacado ? "destacado" : ""}">
              <div class="plato-img">
                <img src="${plato.img}" alt="${plato.nombre}" onerror="this.onerror=null; this.src='img/mesa-hero.jfif'">
              </div>
              <div class="plato-info">
                <div class="plato-top">
                  <h3>${plato.nombre}</h3>
                  <span class="plato-precio">${plato.precio}</span>
                </div>
                <p>${plato.desc}</p>
                ${plato.destacado ? `<span class="badge-truco">${plato.destacado}</span>` : ""}
              </div>
            </article>
          `).join("")}
        </div>
      `).join("")}
    </section>
  `).join("");

<<<<<<< HEAD
  const filtroActivo = document.querySelector(".filtro-btn.activo")?.dataset.categoria || "todos";
  aplicarFiltroCategoria(filtroActivo);
}

=======

  const filtroActivo = document.querySelector(".filtro-btn.activo")?.dataset.categoria || "todos";
  aplicarFiltroCategoria(filtroActivo);

  requestAnimationFrame(() => {
    document.querySelector(".pagina-carta")?.classList.add("bordes-activos");
  });
}


>>>>>>> 1d9032f (aCTUALIZACION PAGINA Y VISTA)
function aplicarFiltroCategoria(categoria) {
  document.querySelectorAll(".categoria-bloque").forEach(bloque => {
    bloque.style.display = (categoria === "todos" || bloque.dataset.bloque === categoria) ? "block" : "none";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderizarCarta();

  const botones = document.querySelectorAll(".filtro-btn");
  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("activo"));
      btn.classList.add("activo");
      aplicarFiltroCategoria(btn.dataset.categoria);
    });
  });
});
