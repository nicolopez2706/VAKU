/*
  CONFIGURACIÓN DE LA TIENDA VAKU
  ---------------------------------
  Casi todo se maneja desde la planilla de Google (productos, precios,
  códigos, WhatsApp, promos). Acá solo va el ID de esa planilla.

  El ID es la parte larga del link de la planilla:
  https://docs.google.com/spreadsheets/d/  ESTE-ES-EL-ID  /edit
*/
window.VAKU_CONFIG = {
  sheetId: "1qhi6UqH1EpyF0bSYNKZ1K0ninEc5SedbVV6WtYGiUlI",

  // Nombres de las pestañas de la planilla (no cambiar salvo que las renombres)
  tabs: {
    productos: "Productos",
    codigos: "Codigos",
    ajustes: "Ajustes",
    galeria: "Galeria",
  },

  // EDICIÓN NAVIDAD 🎄
  // Decoración navideña (nieve, moño, sección de regalo). Se apaga sola
  // después de la fecha "hasta". Para apagarla antes, poné activa: false.
  // "codigo" es el código de la planilla que se promociona en la página.
  navidad: {
    activa: true,
    hasta: "2027-01-06",
    codigo: "NAVIVAKU",
  },
};
