const TELEFONO_BODEGON = "5491112345678";

const HORARIOS_POR_TURNO = {
  Mediodía: ["12:00 hs", "12:30 hs", "13:00 hs", "13:30 hs", "14:00 hs", "14:30 hs", "15:00 hs"],
  Noche: ["20:00 hs", "20:30 hs", "21:00 hs", "21:30 hs", "22:00 hs", "22:30 hs", "23:00 hs"]
};

async function procesarReserva(datosReserva) {
  const { error } = await sb.from("reservas").insert([{
    nombre: datosReserva.nombre,
    telefono: datosReserva.telefono || null,
    fecha: datosReserva.fechaISO,
    turno: datosReserva.turno,
    horario: datosReserva.horario,
    comensales: datosReserva.comensales,
    ubicacion_mesa: datosReserva.ubicacionMesa,
    notas: datosReserva.notas || null,
    estado: "Pendiente"
  }]);

  if (error) {
    console.error("Error al guardar la reserva en Supabase:", error);
  }

  const textoMensaje = [
    "¡Hola *Falta Envido*! Quiero cantar mesa:",
    "",
    `• *Nombre:* ${datosReserva.nombre}`,
    datosReserva.telefono ? `• *Teléfono:* ${datosReserva.telefono}` : "",
    `• *Fecha:* ${datosReserva.fechaFormateada}`,
    `• *Turno:* ${datosReserva.turno} (${datosReserva.horario})`,
    `• *Comensales:* ${datosReserva.comensales}`,
    `• *Sector:* ${datosReserva.ubicacionMesa}`,
    datosReserva.notas ? `• *Notas:* ${datosReserva.notas}` : ""
  ]
    .filter(Boolean)
    .join("\n");

  const urlWhatsApp = `https://wa.me/${TELEFONO_BODEGON}?text=${encodeURIComponent(textoMensaje)}`;
  return { urlWhatsApp };
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formReserva");
  const inputFecha = document.getElementById("fecha");
  const selectTurno = document.getElementById("turno");
  const selectHorario = document.getElementById("horario");
  const avisoDia = document.getElementById("avisoDia");
  const btnEnviar = form.querySelector(".btn-enviar-reserva");
  const resumenBox = document.getElementById("resumenReserva");
  const detalleResumen = document.getElementById("detalleResumen");
  const linkDirectoWa = document.getElementById("linkDirectoWa");

  const hoy = new Date();
  const yyyy = hoy.getFullYear();
  const mm = String(hoy.getMonth() + 1).padStart(2, "0");
  const dd = String(hoy.getDate()).padStart(2, "0");
  const fechaMinima = `${yyyy}-${mm}-${dd}`;
  inputFecha.min = fechaMinima;
  inputFecha.value = fechaMinima;

  function cargarHorarios() {
    const turnoActual = selectTurno.value;
    const lista = HORARIOS_POR_TURNO[turnoActual] || [];
    selectHorario.innerHTML = lista
      .map(hora => `<option value="${hora}">${hora}</option>`)
      .join("");
  }

  function validarDiaSeleccionado() {
    if (!inputFecha.value) return;
    const fechaObj = new Date(`${inputFecha.value}T00:00:00`);
    const diaSemana = fechaObj.getDay();

    avisoDia.hidden = true;
    avisoDia.classList.remove("info");
    btnEnviar.disabled = false;
    selectTurno.querySelector('option[value="Noche"]').disabled = false;

    if (diaSemana === 1) {
      avisoDia.textContent = "Los lunes el bodegón permanece cerrado por descanso. Elegí otro día de martes a domingo.";
      avisoDia.hidden = false;
      btnEnviar.disabled = true;
    } else if (diaSemana === 0) {
      selectTurno.value = "Mediodía";
      selectTurno.querySelector('option[value="Noche"]').disabled = true;
      cargarHorarios();
      avisoDia.textContent = "Los domingos abrimos únicamente al mediodía (de 12:00 a 17:00 hs).";
      avisoDia.classList.add("info");
      avisoDia.hidden = false;
    }
  }

  selectTurno.addEventListener("change", cargarHorarios);
  inputFecha.addEventListener("change", validarDiaSeleccionado);

  cargarHorarios();
  validarDiaSeleccionado();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    if (!nombre) {
      alert("Por favor, escribí tu nombre para anotar la reserva.");
      document.getElementById("nombre").focus();
      return;
    }

    const [anio, mes, dia] = inputFecha.value.split("-");
    const datosReserva = {
      nombre,
      telefono: document.getElementById("telefono").value.trim(),
      fechaISO: inputFecha.value,
      fechaFormateada: `${dia}/${mes}/${anio}`,
      turno: selectTurno.value,
      horario: selectHorario.value,
      comensales: document.getElementById("comensales").value,
      ubicacionMesa: document.getElementById("ubicacionMesa").value,
      notas: document.getElementById("notas").value.trim()
    };

    const { urlWhatsApp } = await procesarReserva(datosReserva);

    detalleResumen.innerHTML = `
      <strong>A nombre de:</strong> ${datosReserva.nombre}<br>
      <strong>Fecha y hora:</strong> ${datosReserva.fechaFormateada} — ${datosReserva.turno} (${datosReserva.horario})<br>
      <strong>Mesa:</strong> ${datosReserva.comensales} (${datosReserva.ubicacionMesa})
    `;
    linkDirectoWa.href = urlWhatsApp;
    resumenBox.hidden = false;

    window.open(urlWhatsApp, "_blank");
  });
});