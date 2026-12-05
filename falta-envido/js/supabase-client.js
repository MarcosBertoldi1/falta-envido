const SUPABASE_URL = "https://cyehcksavlujqhkhxaeb.supabase.co";
const SUPABASE_KEY = "sb_publishable_gJcABUlv2FV7uQ7UD9gtoQ_hy6p-x-B";

// Cliente global de Supabase
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Catálogo maestro de categorías (mantiene títulos y guiños consistentes)
const CATEGORIAS_CATALOGO = [
  { id: "menu-4-copas", titulo: "Menú 4 de Copas", guino: "El más bajo del mazo, digo del barrio!!!", nota: "Válido de lunes a viernes (no feriados ni vísperas)." },
  { id: "achuras", titulo: "Achuras, Provoletas y más", guino: "Para arrancar la primera", nota: "" },
  { id: "brasas", titulo: "A las Brasas", guino: "Cartas bravas de la parrilla", nota: "" },
  { id: "tablas", titulo: "Tablas", guino: "Para jugar en equipo", nota: "" },
  { id: "guarniciones", titulo: "Guarniciones y Ensaladas", guino: "El acompañamiento que no falla", nota: "" },
  { id: "cocina", titulo: "Algo de Cocina", guino: "Clásicos de bodegón", nota: "" },
  { id: "milanga", titulo: "Doña Milanga", guino: "Nunca te deja a pie", nota: "" },
  { id: "pastas", titulo: "Pastas Caseras", guino: "Como las del domingo", nota: "" },
  { id: "sanguches", titulo: "Hamburguesas y Sándwiches", guino: "La mano ganadora entre panes", nota: "" },
  { id: "infantil", titulo: "Menú Infantil", guino: "Para los futuros campeones", nota: "" },
  { id: "bebidas", titulo: "Bebidas", guino: "Para brindar la partida", nota: "" }
];

// Comprime cualquier foto a máximo 800px antes de subirla a Storage
function comprimirImagen(archivo, maxLado = 800, calidad = 0.8) {
  return new Promise((resolve, reject) => {
    const lector = new FileReader();
    lector.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let ancho = img.width;
        let alto = img.height;

        if (ancho > maxLado || alto > maxLado) {
          if (ancho > alto) {
            alto = Math.round((alto * maxLado) / ancho);
            ancho = maxLado;
          } else {
            ancho = Math.round((ancho * maxLado) / alto);
            alto = maxLado;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = ancho;
        canvas.height = alto;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, ancho, alto);

        canvas.toBlob(
          (blob) => (blob ? resolve(blob) : reject(new Error("No se pudo comprimir la imagen"))),
          "image/jpeg",
          calidad
        );
      };
      img.onerror = reject;
      img.src = e.target.result;
    };
    lector.onerror = reject;
    lector.readAsDataURL(archivo);
  });
}
