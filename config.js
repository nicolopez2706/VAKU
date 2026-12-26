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
    pausa: "Pausar web",
  },

  // EDICIÓN AÑO NUEVO
  // Fuegos artificiales, cuenta regresiva, cupón y "energía para el 2027".
  // Se apaga sola después de la fecha "hasta". Para apagarla antes, poné
  // activa: false. "codigo" es el código de la planilla que se promociona:
  // si en la planilla está inactivo o vencido, la página deja de mostrarlo.
  anioNuevo: {
    activa: true,
    hasta: "2027-01-10",
    codigo: "VAKU2027",
  },
};
