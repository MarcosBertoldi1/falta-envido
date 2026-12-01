async function obtenerMenu() {
  // En el futuro, acá podés reemplazar esta línea por:
  // const res = await fetch("https://tu-api.com/platos");
  // return await res.json();
  return cartaData;
}

function renderizarCarta(categorias) {
  const contenedor = document.getElementById("contenedor-carta");
  if (!contenedor) return;

  contenedor.innerHTML = categorias.map(cat => `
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
                <img src="${plato.img}" alt="${plato.nombre}" onerror="this.src='img/mesa-hero.jfif'">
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
}

function activarFiltros() {
  const botones = document.querySelectorAll(".filtro-btn");
  botones.forEach(btn => {
    btn.addEventListener("click", () => {
      botones.forEach(b => b.classList.remove("activo"));
      btn.classList.add("activo");

      const categoria = btn.dataset.categoria;
      document.querySelectorAll(".categoria-bloque").forEach(bloque => {
        bloque.style.display = (categoria === "todos" || bloque.dataset.bloque === categoria) ? "block" : "none";
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  const datos = await obtenerMenu();
  renderizarCarta(datos);
  activarFiltros();
});